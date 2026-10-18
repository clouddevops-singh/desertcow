import { randomUUID } from 'node:crypto';
import { catalog, cities, deliveryCity, quote } from '../backend/catalog.mjs';

const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
function route(request) {
  const url = new URL(request.url);
  const path = url.searchParams.get('_route');
  return { url, path: path === null ? url.pathname : `/api/${path}` };
}
async function storeRequest(request,url,path) {
  const target=new URL(request.url); target.pathname=path; target.searchParams.delete('_route');
  const {handleStore}=await import('../backend/store.mjs');
  return handleStore(new Request(target,request),path);
}
async function observerRequest(request,path){const target=new URL(request.url);target.pathname=path;target.searchParams.delete('_route');const {gateway}=await import('../backend/gateway.mjs');return gateway(new Request(target,request),path);}
export function GET(request) {
  const { url, path } = route(request);
  if(path.startsWith('/api/v1/'))return observerRequest(request,path);
  if (path.startsWith('/api/store/') || path.startsWith('/api/auth/')) return storeRequest(request,url,path);
  if (path === '/api/health') return json({ status: 'ok', mode: 'preview', liveOrders: false });
  if (path === '/api/catalog') return json({ products: catalog, cities, currency: 'INR', mode: 'preview' });
  if (path === '/api/delivery') {
    const city = deliveryCity(url.searchParams.get('city'));
    return json({ available: Boolean(city), city: city || null, message: city ? `Planned launch delivery in ${city}. Exact PIN-code coverage and charges will be confirmed before launch.` : 'Our initial launch is in Udaipur, Jodhpur and Jaipur.' });
  }
  if (path.startsWith('/api/batches/')) {
    let batch;
    try { batch = decodeURIComponent(path.slice('/api/batches/'.length)); } catch { return json({ error: 'Invalid batch code.' }, 400); }
    if (!/^[a-zA-Z0-9-]{3,40}$/.test(batch)) return json({ error: 'Enter a valid batch code (letters, numbers and hyphens).' }, 400);
    return json({ status: 'not-published', batch, message: 'No verified report has been published for this batch yet. Reports will be linked here after review.' }, 404);
  }
  return json({ error: 'Endpoint not found. Live orders and payments are not enabled.' }, 404);
}
export async function POST(request) {
  const { url, path } = route(request);
  if(path.startsWith('/api/v1/'))return observerRequest(request,path);
  if (path.startsWith('/api/store/') || path.startsWith('/api/auth/')) return storeRequest(request,url,path);
  if (path !== '/api/checkout/preview') return json({ error: 'Live orders and payments are not enabled.' }, 404);
  if (request.headers.get('origin') && request.headers.get('origin') !== url.origin) return json({ error: 'Cross-origin checkout is not allowed.' }, 403);
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) return json({ error: 'Use application/json.' }, 415);
  try {
    const length = Number(request.headers.get('content-length') || 0);
    if (length > 8192) return json({ error: 'Request is too large.' }, 413);
    const reader = request.body?.getReader(); let size = 0; const chunks = [];
    if (reader) { while (true) { const { done, value } = await reader.read(); if (done) break; size += value.byteLength; if (size > 8192) { await reader.cancel(); return json({ error: 'Request is too large.' }, 413); } chunks.push(value); } }
    const input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (input?.name || input?.email || input?.phone || input?.address) return json({ error: 'This preview does not collect personal information.' }, 400);
    return json({ ...quote(input), reference: `PREVIEW-${randomUUID().slice(0, 8).toUpperCase()}` });
  } catch (error) { return json({ error: error instanceof SyntaxError ? 'Invalid JSON.' : error.message }, 400); }
}
export const PUT=POST;
export const DELETE=POST;
