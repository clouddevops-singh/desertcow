import {randomUUID,randomBytes} from 'node:crypto';
import {db,transaction} from './db.mjs';
import {digest,verifyDevice,sealDeviceKey,openDeviceKey,observationSummary} from './gateway-security.mjs';
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
const fail=(message,status=400)=>{throw Object.assign(new Error(message),{status});};
async function rawBody(request){
 if(!request.headers.get('content-type')?.startsWith('application/json'))fail('Use application/json.',415);
 const reader=request.body?.getReader(),chunks=[];let size=0;
 if(reader)while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>16384){await reader.cancel();fail('Payload too large.',413);}chunks.push(value);}
 const raw=Buffer.concat(chunks).toString('utf8');let body;try{body=JSON.parse(raw);}catch{fail('Invalid JSON.');}return{raw,body};
}
export async function gateway(request,path){
 try{
  if(path==='/api/v1/health'&&request.method==='GET')return json({service:'DesertCow observer intake',paymentsEnabled:false,settlementVerification:'not-configured'});
  if(request.method!=='POST')return json({error:'Method not allowed.'},405);
  if(request.headers.get('origin')&&request.headers.get('origin')!==new URL(request.url).origin)fail('Cross-origin request denied.',403);
  if(['/api/v1/pollers/android/pair','/api/v1/observers/sms/pair'].includes(path)){
   const {body}=await rawBody(request);
   if(typeof body.enrollmentToken!=='string'||!/^[a-f0-9]{64}$/.test(body.enrollmentToken))fail('Invalid enrollment token.',401);
   const deviceId=randomUUID(),signingKey=randomBytes(32).toString('hex');
   await transaction(async client=>{
    const token=await client.query('UPDATE gateway_pair_tokens SET used_at=now() WHERE token_hash=$1 AND used_at IS NULL AND expires_at>now() RETURNING token_hash',[digest(body.enrollmentToken)]);
    if(!token.rowCount)fail('Enrollment token is expired or already used.',401);
    await client.query('INSERT INTO gateway_devices(id,name,model,encrypted_key) VALUES($1,$2,$3,$4)',[deviceId,String(body.deviceName||'Android observer').slice(0,100),String(body.deviceModel||'Android').slice(0,100),sealDeviceKey(signingKey)]);
   });
   return json({paired:true,deviceId,signingKey,merchantId:'desertcow'});
  }
  if(['/api/v1/pollers/android/events','/api/v1/observers/sms','/api/v1/pollers/android/heartbeat'].includes(path)){
   const {raw,body}=await rawBody(request),deviceId=request.headers.get('x-device-id');
   if(!/^[a-f0-9-]{36}$/.test(deviceId||''))fail('Registered device required.',401);
   const device=(await db().query('SELECT encrypted_key FROM gateway_devices WHERE id=$1 AND active=true',[deviceId])).rows[0];
   if(!device||!verifyDevice(raw,request.headers,openDeviceKey(device.encrypted_key)))fail('Valid device signature and current timestamp required.',401);
   if(body.deviceId&&body.deviceId!==deviceId)fail('Device identity mismatch.',401);
   if(path.endsWith('/heartbeat')){await db().query('UPDATE gateway_devices SET last_seen_at=now() WHERE id=$1',[deviceId]);return json({accepted:true});}
   const summary=observationSummary(body);
   const result=await transaction(async client=>{
    const inserted=await client.query('INSERT INTO gateway_observations(id,device_id,body_hash,amount_paise,bank_reference,source) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(device_id,body_hash) DO NOTHING RETURNING id',[randomUUID(),deviceId,digest(raw),summary.amountPaise,summary.bankReference,summary.source]);
    await client.query('UPDATE gateway_devices SET last_seen_at=now() WHERE id=$1',[deviceId]);return inserted.rows[0];
   });
   return json({accepted:true,duplicate:!result,observationId:result?.id||null,status:'REVIEW_REQUIRED',paymentConfirmed:false});
  }
  return json({error:'Payment collection is not enabled on this service.'},503);
 }catch(e){if(!e.status)console.error('Observer intake failed',e.code||e.name);return json({error:e.status?e.message:'Observer intake unavailable.'},e.status||503);}
}
