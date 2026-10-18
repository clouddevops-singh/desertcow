import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createHmac } from 'node:crypto';
import { handleStore } from '../backend/store.mjs';
import { db } from '../backend/db.mjs';
const base='http://127.0.0.1:4173',email=`test-${randomUUID()}@example.invalid`;
let user,stockChanged=false;
async function call(path,method='GET',body,cookie='',headers={}){
 const response=await handleStore(new Request(base+path,{method,headers:{Origin:base,'Content-Type':'application/json',Cookie:cookie,...headers},...(body?{body:JSON.stringify(body)}:{})}),path);
 return {response,data:await response.json()};
}
try{
 const signup=await call('/api/auth/sign-up/email','POST',{email,password:randomUUID()+'aA1!',name:'Synthetic integration test'});
 assert.equal(signup.response.status,200,JSON.stringify(signup.data));user=signup.data.user;
 const cookie=signup.response.headers.getSetCookie().map(s=>s.split(';')[0]).join('; ');assert.ok(cookie);
 assert.equal((await call('/api/store/me','GET',null,cookie)).data.user.id,user.id);
 assert.equal((await call('/api/store/cart','PUT',{items:[{productId:'ghee-500',quantity:2}]},cookie)).response.status,200);
 assert.equal((await call('/api/store/cart','GET',null,cookie)).data.items[0].quantity,2);
 const quote=await call('/api/store/quote','POST',{items:[{productId:'ghee-500',quantity:2,pricePaise:1}],city:'Jaipur'},cookie);
 assert.equal(quote.data.totalPaise,229700);
 assert.equal((await call('/api/store/admin/orders','GET',null,cookie)).response.status,403);
 assert.equal((await call('/api/store/orders','POST',{},cookie)).response.status,503);
 assert.equal((await call('/api/store/cart')).response.status,401);
 assert.equal((await call('/api/store/orders','GET',null,cookie)).data.orders.length,0);
 // Only this isolated development test process enables ordering; no deployment settings change.
 process.env.STORE_LIVE='true';process.env.STORE_TAX_APPROVED='true';process.env.STORE_PINCODES='302001';
 const before=(await db().query("SELECT stock FROM store_products WHERE id='ghee-250'")).rows[0].stock;
 assert.equal(before,0,'This disposable test requires the unopened, zero-stock development store.');
 await db().query("UPDATE store_products SET stock=1 WHERE id='ghee-250'");
 stockChanged=true;
 const body={items:[{productId:'ghee-250',quantity:1,pricePaise:1}],address:{name:'Synthetic buyer',phone:'9876543210',line1:'Synthetic address only',line2:'',city:'Jaipur',pincode:'302001'},paymentMethod:'cod'},key=randomUUID();
 const [first,duplicate]=await Promise.all([call('/api/store/orders','POST',body,cookie,{'Idempotency-Key':key}),call('/api/store/orders','POST',body,cookie,{'Idempotency-Key':key})]);
 assert.equal(first.response.status,201,JSON.stringify(first.data));assert.equal(duplicate.data.order.id,first.data.order.id);assert.equal(first.data.order.total_paise,69800);
 assert.equal((await call('/api/store/orders','POST',body,cookie,{'Idempotency-Key':randomUUID()})).response.status,409);
 assert.equal((await call('/api/store/orders','POST',{...body,items:[{productId:'ghee-250',quantity:2}]},cookie,{'Idempotency-Key':key})).response.status,409);
 const anonymous=await call('/api/store/orders');assert.equal(anonymous.response.status,401);
 const other=await call('/api/auth/sign-up/email','POST',{email:`other-${email}`,password:randomUUID()+'aA1!',name:'Other synthetic buyer'});
 const otherCookie=other.response.headers.getSetCookie().map(s=>s.split(';')[0]).join('; ');
 assert.equal((await call('/api/store/orders','GET',null,otherCookie)).data.orders.length,0);
 await db().query('DELETE FROM "user" WHERE id=$1',[other.data.user.id]);
 const orderId=first.data.order.id,paymentId=randomUUID(),gatewayOrderId=randomUUID();
 // Turn the synthetic order into a pending UPI order to exercise webhook boundaries.
 await db().query("UPDATE store_orders SET payment_method='prepaid',status='pending' WHERE id=$1",[orderId]);
 await db().query("INSERT INTO store_payment_attempts(id,order_id,gateway_payment_id,gateway_order_id,status) VALUES($1,$2,$3,$4,'pending')",[randomUUID(),orderId,paymentId,gatewayOrderId]);
 process.env.UPI_WEBHOOK_SECRET=randomUUID();
 const event={event:'SUCCESS',paymentId,orderId:gatewayOrderId,amountPaise:69800,currency:'INR',method:'UPI'};
 const signature=body=>`sha256=${createHmac('sha256',process.env.UPI_WEBHOOK_SECRET).update(JSON.stringify(body)).digest('hex')}`;
 assert.equal((await call('/api/store/payment-webhook','POST',event,'',{'X-Gateway-Signature':'sha256=bad'})).response.status,401);
 const wrong={...event,amountPaise:1};assert.equal((await call('/api/store/payment-webhook','POST',wrong,'',{'X-Gateway-Signature':signature(wrong)})).response.status,409);
 assert.equal((await call('/api/store/payment-webhook','POST',event,'',{'X-Gateway-Signature':signature(event)})).data.applied,true);
 assert.equal((await call('/api/store/payment-webhook','POST',event,'',{'X-Gateway-Signature':signature(event)})).data.applied,false);
 console.log('Real database verified: account/session, saved cart, authoritative pricing, access controls, live gate, concurrent idempotency, oversell prevention, signed payment matching and duplicate settlement.');
}finally{
 if(user){
  await db().query('DELETE FROM store_payment_events WHERE payment_id IN (SELECT a.gateway_payment_id FROM store_payment_attempts a JOIN store_orders o ON a.order_id=o.id WHERE o.user_id=$1)',[user.id]);
  await db().query('DELETE FROM store_payment_attempts WHERE order_id IN (SELECT id FROM store_orders WHERE user_id=$1)',[user.id]);
  await db().query('DELETE FROM store_orders WHERE user_id=$1',[user.id]);
  if(stockChanged)await db().query("UPDATE store_products SET stock=0 WHERE id='ghee-250'");
  await db().query('DELETE FROM "user" WHERE id=$1',[user.id]);
 }
 await db().end();
}
