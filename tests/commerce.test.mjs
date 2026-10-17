import test from 'node:test';
import assert from 'node:assert/strict';
import { quote } from '../backend/catalog.mjs';
import { createApp } from '../backend/server.mjs';

const input = { items: [{ productId: 'ghee-500', quantity: 2, pricePaise: 1 }], city: 'jaipur', paymentMethod: 'cod' };
test('checkout uses authoritative prices, normalized city, and no invented final amount', () => {
  const result = quote(input);
  assert.equal(result.subtotalPaise, 219800);
  assert.equal(result.city, 'Jaipur');
  assert.equal(result.payablePaise, null);
  assert.equal(result.deliveryPaise, null);
  assert.equal(result.mode, 'preview');
});
test('checkout rejects invalid quantities, duplicate/unknown products and unsupported cities', () => {
  for (const quantity of [0, -1, 1.5, 11, '2']) assert.throws(() => quote({ ...input, items: [{ productId: 'ghee-500', quantity }] }));
  assert.throws(() => quote({ ...input, items: [...input.items, ...input.items] }));
  assert.throws(() => quote({ ...input, city: 'Delhi' }));
  assert.throws(() => quote({ ...input, items: [{ productId: 'fake', quantity: 1 }] }));
  assert.throws(() => quote({ ...input, paymentMethod: 'fake' }));
});
test('HTTP storefront, checkout, delivery and report boundaries', async t => {
  const server = createApp();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(base);
  assert.equal(home.status, 200);
  assert.match(await home.text(), /DesertCow/);
  assert.match(home.headers.get('content-security-policy'), /frame-ancestors 'none'/);
  const post = data => fetch(`${base}/api/checkout/preview`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const preview = await post(input);
  assert.equal(preview.status, 200);
  assert.match((await preview.json()).reference, /^PREVIEW-/);
  assert.equal((await post({ ...input, phone: '9999999999' })).status, 400);
  assert.equal((await fetch(`${base}/api/checkout/preview`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://other.example' }, body: JSON.stringify(input) })).status, 403);
  assert.equal((await fetch(`${base}/api/orders`, { method: 'POST' })).status, 404);
  const delivery = await (await fetch(`${base}/api/delivery?city=Delhi`)).json(); assert.equal(delivery.available, false);
  const report = await fetch(`${base}/api/batches/DC-001`); assert.equal(report.status, 404); assert.equal((await report.json()).status, 'not-published');
  assert.equal((await fetch(`${base}/api/batches/%3Cscript%3E`)).status, 400);
  assert.equal((await fetch(`${base}/%2e%2e%2fpackage.json`)).status, 403);
  assert.equal((await fetch(`${base}/api/checkout/preview`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' })).status, 400);
});
