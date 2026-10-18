import test from 'node:test';
import assert from 'node:assert/strict';
import {deviceSignature,verifyDevice,observationSummary} from '../backend/gateway-security.mjs';
test('Android signature is mandatory and covers exact raw body plus current timestamp',()=>{
 const raw='{"amountPaise":59900}',timestamp=String(Date.now()),key='synthetic-test-device-key';
 const headers=new Headers({'X-Timestamp':timestamp,'X-Signature':deviceSignature(raw,timestamp,key)});
 assert.equal(verifyDevice(raw,headers,key),true);assert.equal(verifyDevice(raw+' ',headers,key),false);
 assert.equal(verifyDevice(raw,new Headers(),key),false);assert.equal(verifyDevice(raw,headers,key,Number(timestamp)+61000),false);
});
test('alert summary does not preserve raw messages or accept malformed amount/reference',()=>{
 assert.deepEqual(observationSummary({amountPaise:'59900',bankReferenceNumber:'123456789012',rawNotification:{package:'com.phonepe.app',text:'private message'}}),{amountPaise:59900,bankReference:'123456789012',source:'com.phonepe.app'});
 assert.equal(observationSummary({amountPaise:-1,utr:'<script>'}).amountPaise,null);
 assert.equal(observationSummary({amountPaise:-1,utr:'<script>'}).bankReference,null);
});
