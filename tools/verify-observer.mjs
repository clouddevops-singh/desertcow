import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {gateway} from '../backend/gateway.mjs';
import {digest,deviceSignature} from '../backend/gateway-security.mjs';
import {db} from '../backend/db.mjs';
const token=randomBytes(32).toString('hex');let deviceId;
async function call(path,body,headers={}){const response=await gateway(new Request(`https://observer.example${path}`,{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)}),path);return {status:response.status,data:await response.json()};}
try{
 await db().query("INSERT INTO gateway_pair_tokens(token_hash,expires_at) VALUES($1,now()+interval '5 minutes')",[digest(token)]);
 const pair=await call('/api/v1/pollers/android/pair',{enrollmentToken:token,deviceName:'Synthetic observer test'});assert.equal(pair.status,200);deviceId=pair.data.deviceId;
 assert.equal((await call('/api/v1/pollers/android/pair',{enrollmentToken:token})).status,401);
 const body={deviceId,amountPaise:59900,bankReferenceNumber:'SYNTHETIC123456',rawNotification:{package:'synthetic.test'}};
 assert.equal((await call('/api/v1/pollers/android/events',body,{'X-Device-Id':deviceId})).status,401);
 const timestamp=String(Date.now()),headers={'X-Device-Id':deviceId,'X-Timestamp':timestamp,'X-Signature':deviceSignature(JSON.stringify(body),timestamp,pair.data.signingKey)};
 const accepted=await call('/api/v1/pollers/android/events',body,headers);assert.equal(accepted.status,200);assert.equal(accepted.data.paymentConfirmed,false);
 assert.equal((await call('/api/v1/pollers/android/events',body,headers)).data.duplicate,true);
 assert.equal((await call('/api/v1/pollers/android/events',{...body,amountPaise:1},headers)).status,401);
 await db().query('UPDATE gateway_devices SET active=false WHERE id=$1',[deviceId]);assert.equal((await call('/api/v1/pollers/android/events',body,headers)).status,401);
 console.log('Real DB observer checks passed: one-time pairing; unsigned/tampered/revoked rejection; durable deduplication; no automatic settlement.');
}finally{if(deviceId){await db().query('DELETE FROM gateway_observations WHERE device_id=$1',[deviceId]);await db().query('DELETE FROM gateway_devices WHERE id=$1',[deviceId]);}await db().query('DELETE FROM gateway_pair_tokens WHERE token_hash=$1',[digest(token)]);await db().end();}
