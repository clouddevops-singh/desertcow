import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { cartItems,addressInput,validSignature,handleStore } from '../backend/store.mjs';
test('cart rejects injected prices, duplicate sizes and invalid quantities',()=>{
 assert.deepEqual(cartItems([{productId:'ghee-250',quantity:2,pricePaise:1}]),[{productId:'ghee-250',quantity:2}]);
 assert.throws(()=>cartItems([{productId:'ghee-250',quantity:0}]));
 assert.throws(()=>cartItems([{productId:'ghee-250',quantity:1},{productId:'ghee-250',quantity:1}]));
});
test('address validation rejects unsupported cities and invalid PINs',()=>{
 const input={name:'Test Buyer',phone:'9876543210',line1:'Synthetic test street',line2:'',city:'Jaipur',pincode:'302001'};
 assert.equal(addressInput(input).city,'Jaipur');assert.throws(()=>addressInput({...input,city:'Delhi'}));assert.throws(()=>addressInput({...input,pincode:'000000'}));
});
test('gateway HMAC covers exact bytes and rejects tampering',()=>{
 const raw='{"event":"SUCCESS","amountPaise":119800}',secret='synthetic-test-secret',sig=`sha256=${createHmac('sha256',secret).update(raw).digest('hex')}`;
 assert.equal(validSignature(raw,sig,secret),true);assert.equal(validSignature(`${raw} `,sig,secret),false);assert.equal(validSignature(raw,'sha256=bad',secret),false);
});
test('store config keeps live orders gated',async()=>{
 const result=await handleStore(new Request('https://example.test/api/store/config'),'/api/store/config');assert.equal((await result.json()).liveOrders,false);
});
