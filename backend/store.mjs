import { randomUUID, createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { db, transaction } from './db.mjs';
import { auth, customer } from './auth.mjs';
import { catalog, deliveryCity } from './catalog.mjs';
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (message, status = 400) => { throw Object.assign(new Error(message), { status }); };
export function cartItems(items) {
  if (!Array.isArray(items) || items.length > 3) fail('Choose up to three sizes.');
  const seen = new Set();
  return items.map(item => {
    if (!catalog.some(p => p.id === item?.productId) || seen.has(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) fail('Invalid product or quantity.');
    seen.add(item.productId); return { productId: item.productId, quantity: item.quantity };
  }).sort((a,b) => a.productId.localeCompare(b.productId));
}
export function addressInput(input) {
  const fields = { name: 100, phone: 20, line1: 200, line2: 200, city: 30, pincode: 6 };
  const address = {};
  for (const [key, max] of Object.entries(fields)) {
    if (typeof input?.[key] !== 'string' || input[key].length > max) fail('Please enter a valid delivery address.');
    address[key] = input[key].trim();
  }
  address.city = deliveryCity(address.city);
  if (!address.city || !address.name || address.line1.length < 5 || !/^[6-9]\d{9}$/.test(address.phone.replace(/^\+91/, '')) || !/^[1-9]\d{5}$/.test(address.pincode)) fail('Check your name, mobile number, address and PIN code.');
  return address;
}
export function launchReady() { return process.env.STORE_LIVE === 'true' && process.env.STORE_TAX_APPROVED === 'true' && Boolean(process.env.STORE_PINCODES); }
async function rawBody(request) {
  const reader = request.body?.getReader(); let size = 0; const chunks = [];
  if (reader) while (true) { const {done,value} = await reader.read(); if(done) break; size += value.length; if(size>16384) { await reader.cancel(); fail('Request too large.',413); } chunks.push(value); }
  return Buffer.concat(chunks).toString();
}
async function input(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) fail('Use application/json.',415);
  try { return JSON.parse(await rawBody(request)); } catch(e) { if(e.status)throw e; fail('Invalid JSON.'); }
}
async function priced(client, items, lock = false) {
  const {rows} = await client.query(`SELECT * FROM store_products ORDER BY id${lock ? ' FOR UPDATE' : ''}`);
  return items.map(item => {
    const product = rows.find(p => p.id === item.productId && p.active);
    if (!product) fail('This size is unavailable.');
    return {...item,size: product.size,unitPricePaise: product.price_paise,lineTotalPaise: product.price_paise*item.quantity,available:product.stock};
  });
}
async function administrator(user) {
  if (!(await db().query('SELECT 1 FROM store_admins WHERE user_id=$1',[user.id])).rowCount) fail('Administrator access required.',403);
}
export function validSignature(raw, signature, secret) {
  if (!secret || !/^sha256=[a-f0-9]{64}$/i.test(signature || '')) return false;
  return timingSafeEqual(Buffer.from(signature.slice(7),'hex'),createHmac('sha256',secret).update(raw).digest());
}
async function webhook(request) {
  if (!process.env.UPI_WEBHOOK_SECRET) fail('Payment notifications are not configured.',503);
  const raw = await rawBody(request);
  if (!validSignature(raw,request.headers.get('x-gateway-signature'),process.env.UPI_WEBHOOK_SECRET)) fail('Invalid signature.',401);
  let event; try { event=JSON.parse(raw); } catch { fail('Invalid notification.'); }
  // Only a signed SUCCESS event for an existing server-created UPI attempt can settle an order.
  if (event.event !== 'SUCCESS') return reply({received:true,applied:false});
  const applied = await transaction(async client => {
    const {rows:[attempt]}=await client.query('SELECT a.*, o.total_paise, o.payment_status, o.status AS order_status FROM store_payment_attempts a JOIN store_orders o ON o.id=a.order_id WHERE a.gateway_payment_id=$1 FOR UPDATE OF a,o',[event.paymentId]);
    if (!attempt || event.orderId!==attempt.gateway_order_id || event.currency!=='INR' || event.method!=='UPI' || Number(event.amountPaise)!==attempt.total_paise) fail('Payment does not match the stored order.',409);
    if (attempt.order_status==='cancelled') fail('Cancelled order requires payment reconciliation.',409);
    const recorded=await client.query('INSERT INTO store_payment_events(event_key,payment_id,outcome) VALUES($1,$2,$3) ON CONFLICT DO NOTHING RETURNING event_key',[`${event.paymentId}:SUCCESS`,event.paymentId,'SUCCESS']);
    if (!recorded.rowCount) return false;
    await client.query("UPDATE store_orders SET payment_status='paid', status='confirmed' WHERE id=$1",[attempt.order_id]);
    await client.query("UPDATE store_payment_attempts SET status='paid' WHERE id=$1",[attempt.id]); return true;
  });
  return reply({received:true,applied});
}
export async function handleStore(request, path) {
  try {
    if (path.startsWith('/api/auth/')) return await auth().handler(request);
    if (path==='/api/store/config') return reply({liveOrders:launchReady(),deliveryPaise:9900,taxTreatment:process.env.STORE_TAX_APPROVED==='true'?'included':'pending',supportEmail:'sisodiyasubscription@gmail.com',whatsapp:'918296908984',paymentConfigured:Boolean(process.env.UPI_API_URL&&process.env.UPI_CHECKOUT_URL&&process.env.UPI_MERCHANT_ID&&process.env.UPI_WEBHOOK_SECRET)});
    if (path==='/api/store/products') return reply({products:(await db().query('SELECT id,size,price_paise AS "pricePaise",stock,active FROM store_products ORDER BY price_paise')).rows});
    if (path==='/api/store/payment-webhook' && request.method==='POST') return await webhook(request);
    if (!['GET','HEAD'].includes(request.method)) {
      if (request.headers.get('origin')!==new URL(request.url).origin) fail('Cross-origin requests are not allowed.',403);
    }
    const user=await customer(request);
    if (path==='/api/store/me') { const admin=Boolean((await db().query('SELECT 1 FROM store_admins WHERE user_id=$1',[user.id])).rowCount); return reply({user:{id:user.id,name:user.name,email:user.email,emailVerified:user.emailVerified},admin}); }
    if (path==='/api/store/cart') {
      if(request.method==='GET') return reply({items:(await db().query('SELECT items FROM store_carts WHERE user_id=$1',[user.id])).rows[0]?.items||[]});
      if(request.method==='PUT') { const {items}=await input(request); const clean=cartItems(items); await db().query('INSERT INTO store_carts(user_id,items) VALUES($1,$2) ON CONFLICT(user_id) DO UPDATE SET items=$2,updated_at=now()',[user.id,JSON.stringify(clean)]); return reply({items:clean}); }
    }
    if(path==='/api/store/quote' && request.method==='POST') {
      const body=await input(request), items=cartItems(body.items); if(!items.length) fail('Your bag is empty.');
      if(!deliveryCity(body.city)) fail('Choose a launch city.');
      const lines=await priced(db(),items); const subtotalPaise=lines.reduce((n,i)=>n+i.lineTotalPaise,0);
      return reply({items:lines,subtotalPaise,deliveryPaise:9900,totalPaise:subtotalPaise+9900,liveOrders:launchReady(),taxTreatment:process.env.STORE_TAX_APPROVED==='true'?'included':'pending'});
    }
    if(path==='/api/store/orders' && request.method==='GET') return reply({orders:(await db().query('SELECT id,items,total_paise,status,payment_status,payment_method,tracking,created_at FROM store_orders WHERE user_id=$1 ORDER BY created_at DESC LIMIT 100',[user.id])).rows});
    if(path==='/api/store/orders' && request.method==='POST') {
      if(!launchReady()) fail('Orders are not open yet. Your bag can be saved; no payment is collected.',503);
      const body=await input(request),items=cartItems(body.items),address=addressInput(body.address);
      if(!items.length) fail('Your bag is empty.');
      if(!process.env.STORE_PINCODES.split(',').map(p=>p.trim()).includes(address.pincode)) fail('Delivery is not available for this PIN code.');
      if(!['cod','prepaid'].includes(body.paymentMethod)) fail('Choose COD or UPI.');
      if(body.paymentMethod==='prepaid'&&!process.env.UPI_API_URL) fail('UPI checkout is not configured.',503);
      const key=request.headers.get('idempotency-key'); if(!/^[a-zA-Z0-9-]{16,80}$/.test(key||'')) fail('A checkout request key is required.');
      const fingerprint=createHash('sha256').update(JSON.stringify({items,address,method:body.paymentMethod})).digest('hex');
      const order=await transaction(async client=>{
        await client.query('SELECT pg_advisory_xact_lock(hashtextextended($1,0))',[`${user.id}:${key}`]);
        const old=(await client.query('SELECT * FROM store_orders WHERE user_id=$1 AND request_key=$2',[user.id,key])).rows[0];
        if(old) {if(old.fingerprint!==fingerprint) fail('Checkout request was already used for different details.',409); return old;}
        const lines=await priced(client,items,true);
        if(lines.some(i=>i.available<i.quantity)) fail('Some jars are out of stock. Please update your bag.',409);
        const subtotal=lines.reduce((n,i)=>n+i.lineTotalPaise,0);
        for(const line of lines) await client.query('UPDATE store_products SET stock=stock-$1 WHERE id=$2',[line.quantity,line.productId]);
        const {rows:[created]}=await client.query(`INSERT INTO store_orders(id,user_id,request_key,fingerprint,items,address,subtotal_paise,total_paise,payment_method,status) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,[randomUUID(),user.id,key,fingerprint,JSON.stringify(lines.map(({available,...line})=>line)),JSON.stringify(address),subtotal,subtotal+9900,body.paymentMethod,body.paymentMethod==='cod'?'confirmed':'pending']);
        await client.query('DELETE FROM store_carts WHERE user_id=$1',[user.id]); return created;
      });
      return reply({order},201);
    }
    const paymentPath=path.match(/^\/api\/store\/orders\/([a-f0-9-]{36})\/pay$/);
    if(paymentPath&&request.method==='POST') {
      if(!launchReady()||!process.env.UPI_API_URL||!process.env.UPI_CHECKOUT_URL||!process.env.UPI_MERCHANT_ID||!process.env.UPI_WEBHOOK_SECRET) fail('UPI payments are not configured.',503);
      const order=(await db().query('SELECT * FROM store_orders WHERE id=$1 AND user_id=$2',[paymentPath[1],user.id])).rows[0];
      if(!order) fail('Order not found.',404);
      if(order.payment_method!=='prepaid'||order.payment_status!=='unpaid'||order.status!=='pending') fail('This order does not need UPI payment.',409);
      // A network timeout retains the same attempt/idempotency key for reconciliation.
      const attempt=await transaction(async client=>{
        await client.query('SELECT id FROM store_orders WHERE id=$1 FOR UPDATE',[order.id]);
        const existing=(await client.query("SELECT * FROM store_payment_attempts WHERE order_id=$1 AND status IN ('creating','pending')",[order.id])).rows[0];
        if(existing)return existing;
        return (await client.query('INSERT INTO store_payment_attempts(id,order_id) VALUES($1,$2) RETURNING *',[randomUUID(),order.id])).rows[0];
      });
      if(attempt.checkout_url)return reply({checkoutUrl:attempt.checkout_url});
      const apiUrl=new URL('/api/v1/payments',process.env.UPI_API_URL),checkoutOrigin=new URL(process.env.UPI_CHECKOUT_URL).origin;
      if(apiUrl.protocol!=='https:'||new URL(checkoutOrigin).protocol!=='https:') fail('Gateway must use HTTPS.',503);
      const response=await fetch(apiUrl,{method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),headers:{'Content-Type':'application/json','X-Merchant-Id':process.env.UPI_MERCHANT_ID,'Idempotency-Key':attempt.id},body:JSON.stringify({orderId:attempt.id,amount:order.total_paise/100,currency:'INR',returnUrl:`${new URL(request.url).origin}/store.html`})});
      if(!response.ok)fail('Payment service is unavailable. Your order is saved; try again shortly.',502);
      const payment=await response.json();const checkout=new URL(payment.checkoutUrl);
      if(!payment.paymentId||!payment.orderId||payment.currency!=='INR'||Number(payment.amountPaise)!==order.total_paise||checkout.origin!==checkoutOrigin) fail('Payment service returned mismatched checkout details.',502);
      await db().query("UPDATE store_payment_attempts SET gateway_payment_id=$1,gateway_order_id=$2,checkout_url=$3,status='pending' WHERE id=$4 AND status='creating'",[payment.paymentId,payment.orderId,checkout.href,attempt.id]);
      return reply({checkoutUrl:checkout.href});
    }
    if(path.startsWith('/api/store/admin')) {
      await administrator(user);
      if(path==='/api/store/admin/orders' && request.method==='GET') return reply({orders:(await db().query('SELECT * FROM store_orders ORDER BY created_at DESC LIMIT 100')).rows});
      if(path==='/api/store/admin/stock' && request.method==='POST') {
        const body=await input(request); if(!catalog.some(p=>p.id===body.productId)||!Number.isInteger(body.stock)||body.stock<0||body.stock>100000) fail('Invalid stock quantity.');
        await transaction(async client=>{await client.query('UPDATE store_products SET stock=$1 WHERE id=$2',[body.stock,body.productId]); await client.query('INSERT INTO store_audit(user_id,action,target,details) VALUES($1,$2,$3,$4)',[user.id,'stock.set',body.productId,JSON.stringify({stock:body.stock})]);}); return reply({saved:true});
      }
      if(path==='/api/store/admin/order'&&request.method==='POST') {
        const body=await input(request);if(!/^[a-f0-9-]{36}$/.test(body.orderId||'')||!['shipped','delivered','cancelled'].includes(body.status)||typeof body.tracking!=='string'||body.tracking.length>200)fail('Invalid fulfillment update.');
        await transaction(async client=>{
          const order=(await client.query('SELECT * FROM store_orders WHERE id=$1 FOR UPDATE',[body.orderId])).rows[0];if(!order)fail('Order not found.',404);
          const allowed={pending:['cancelled'],confirmed:['shipped','cancelled'],shipped:['delivered'],delivered:[],cancelled:[]};
          if(!allowed[order.status]?.includes(body.status))fail('This order cannot move to that status.',409);
          if(body.status==='cancelled'&&order.payment_status==='paid')fail('A paid order needs a reviewed refund before cancellation.',409);
          if(body.status==='cancelled'&&order.payment_method==='prepaid'&&(await client.query('SELECT 1 FROM store_payment_attempts WHERE order_id=$1',[order.id])).rowCount)fail('Reconcile gateway attempts before cancellation.',409);
          if(body.status==='cancelled')for(const item of order.items)await client.query('UPDATE store_products SET stock=stock+$1 WHERE id=$2',[item.quantity,item.productId]);
          await client.query('UPDATE store_orders SET status=$1,tracking=$2 WHERE id=$3',[body.status,body.tracking,order.id]);
          await client.query('INSERT INTO store_audit(user_id,action,target,details) VALUES($1,$2,$3,$4)',[user.id,'order.status',order.id,JSON.stringify({status:body.status,tracking:body.tracking})]);
        });return reply({saved:true});
      }
    }
    return reply({error:'Endpoint not found.'},404);
  } catch(e) { if(!e.status) console.error('Store request failed:',e.code||e.name); return reply({error:e.status?e.message:'The store is temporarily unavailable. Please try again.'},e.status||503); }
}
