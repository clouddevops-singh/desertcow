import {createHmac,timingSafeEqual,createHash,randomBytes,createCipheriv,createDecipheriv,hkdfSync} from 'node:crypto';
export const digest=value=>createHash('sha256').update(value).digest('hex');
export function deviceSignature(raw,timestamp,key){return createHmac('sha256',key).update(`${raw}:${timestamp}`).digest('hex');}
export function verifyDevice(raw,headers,key,now=Date.now()){
 const timestamp=headers.get('x-timestamp'),signature=headers.get('x-signature');
 if(!/^\d{13}$/.test(timestamp||'')||Math.abs(now-Number(timestamp))>60000||!/^\w{64}$/.test(signature||'')||!/^[a-f0-9]+$/i.test(signature))return false;
 return timingSafeEqual(Buffer.from(signature,'hex'),Buffer.from(deviceSignature(raw,timestamp,key),'hex'));
}
function encryptionKey(){if(!process.env.BETTER_AUTH_SECRET)throw new Error('Device encryption is not configured.');return hkdfSync('sha256',process.env.BETTER_AUTH_SECRET,'desertcow','observer-device-secrets-v1',32);}
export function sealDeviceKey(value){const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',encryptionKey(),iv);const encrypted=Buffer.concat([cipher.update(value,'utf8'),cipher.final()]);return Buffer.concat([iv,cipher.getAuthTag(),encrypted]).toString('base64');}
export function openDeviceKey(value){const data=Buffer.from(value,'base64');const decipher=createDecipheriv('aes-256-gcm',encryptionKey(),data.subarray(0,12));decipher.setAuthTag(data.subarray(12,28));return Buffer.concat([decipher.update(data.subarray(28)),decipher.final()]).toString('utf8');}
// An observer alert is evidence for reconciliation, never by itself proof of bank settlement.
export function observationSummary(body){
 const amount=body.amountPaise;
 const amountPaise=typeof amount==='string'&&/^\d{1,10}$/.test(amount)?Number(amount):Number.isSafeInteger(amount)?amount:null;
 const reference=body.bankReferenceNumber||body.utr;
 const bankReference=typeof reference==='string'&&/^[a-zA-Z0-9]{8,40}$/.test(reference)?reference:null;
 const source=typeof body.rawNotification?.package==='string'?body.rawNotification.package.slice(0,120):typeof body.sender==='string'?body.sender.slice(0,40):null;
 return {amountPaise:amountPaise>0&&amountPaise<=1000000000?amountPaise:null,bankReference,source};
}
