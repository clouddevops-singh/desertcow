import test from 'node:test';
import assert from 'node:assert/strict';
import { GET, POST } from '../api/index.mjs';
test('Vercel routing serves catalogue, delivery and honest batch responses', async () => {
  const catalog = await GET(new Request('https://desertcow.example/api/index?_route=catalog')).json();
  assert.equal(catalog.products.length, 3);
  assert.equal((await GET(new Request('https://desertcow.example/api/index?_route=delivery&city=Jaipur')).json()).available, true);
  assert.equal(GET(new Request('https://desertcow.example/api/index?_route=batches/DC-001')).status, 404);
});
test('Vercel checkout keeps authoritative pricing and preview privacy limits', async () => {
  const url = 'https://desertcow.example/api/index?_route=checkout/preview';
  const input = { city: 'Jaipur', paymentMethod: 'cod', items: [{ productId: 'ghee-500', quantity: 1, pricePaise: 1 }] };
  const request = (body, origin = 'https://desertcow.example') => new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify(body) });
  const result = await (await POST(request(input))).json(); assert.equal(result.subtotalPaise, 109900); assert.equal(result.payablePaise, null);
  assert.equal((await POST(request(input, 'https://other.example'))).status, 403);
  assert.equal((await POST(request({ ...input, phone: '9999999999' }))).status, 400);
  assert.equal((await POST(request({ ...input, padding: 'x'.repeat(9000) }))).status, 413);
});
