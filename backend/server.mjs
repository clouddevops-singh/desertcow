import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { catalog, cities, quote, deliveryCity } from './catalog.mjs';

const frontend = resolve(dirname(fileURLToPath(import.meta.url)), '../frontend');
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
function json(res, status, body) { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); }
async function body(req) {
  if (!(req.headers['content-type'] || '').startsWith('application/json')) throw Object.assign(new Error('Use application/json.'), { status: 415 });
  let text = '';
  for await (const chunk of req) { text += chunk; if (Buffer.byteLength(text) > 8192) throw Object.assign(new Error('Request is too large.'), { status: 413 }); }
  try { return JSON.parse(text); } catch { throw Object.assign(new Error('Invalid JSON.'), { status: 400 }); }
}
export function createApp() {
  return createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/store/') || url.pathname.startsWith('/api/auth/') || url.pathname.startsWith('/api/v1/')) {
        const {handleStore}=await import('./store.mjs');
        const origin=`http://${req.headers.host}`;
        const request=new Request(new URL(req.url,origin),{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:req,duplex:'half'}:{})});
        const response=url.pathname.startsWith('/api/v1/')?await (await import('./gateway.mjs')).gateway(request,url.pathname):await handleStore(request,url.pathname);
        res.writeHead(response.status,Object.fromEntries([...response.headers].filter(([key])=>key!=='set-cookie')));
        const cookies=response.headers.getSetCookie(); if(cookies.length) res.setHeader('Set-Cookie',cookies);
        return res.end(Buffer.from(await response.arrayBuffer()));
      }
      if (req.method === 'GET' && url.pathname === '/api/health') return json(res, 200, { status: 'ok', mode: 'preview', liveOrders: false });
      if (req.method === 'GET' && url.pathname === '/api/catalog') return json(res, 200, { products: catalog, cities, currency: 'INR', mode: 'preview' });
      if (req.method === 'GET' && url.pathname === '/api/delivery') {
        const city = deliveryCity(url.searchParams.get('city'));
        return json(res, 200, { available: Boolean(city), city: city || null, message: city ? `Planned launch delivery in ${city}. Exact PIN-code coverage and charges will be confirmed before launch.` : 'Our initial launch is in Udaipur, Jodhpur and Jaipur.' });
      }
      if (req.method === 'GET' && url.pathname.startsWith('/api/batches/')) {
        const batch = decodeURIComponent(url.pathname.slice('/api/batches/'.length));
        if (!/^[a-zA-Z0-9-]{3,40}$/.test(batch)) return json(res, 400, { error: 'Enter a valid batch code (letters, numbers and hyphens).' });
        return json(res, 404, { status: 'not-published', batch, message: 'No verified report has been published for this batch yet. Reports will be linked here after review.' });
      }
      if (req.method === 'POST' && url.pathname === '/api/checkout/preview') {
        const origin = req.headers.origin;
        if (origin && origin !== `http://${req.headers.host}` && origin !== `https://${req.headers.host}`) return json(res, 403, { error: 'Cross-origin checkout is not allowed.' });
        const input = await body(req);
        if (input.name || input.email || input.phone || input.address) return json(res, 400, { error: 'This preview does not collect personal information.' });
        return json(res, 200, { ...quote(input), reference: `PREVIEW-${randomUUID().slice(0, 8).toUpperCase()}` });
      }
      if (url.pathname.startsWith('/api/')) return json(res, 404, { error: 'Endpoint not found. Live orders and payments are not enabled.' });
      if (!['GET', 'HEAD'].includes(req.method)) return json(res, 405, { error: 'Method not allowed.' });
      const path = resolve(frontend, `.${decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname)}`);
      if (!path.startsWith(frontend + sep)) return json(res, 403, { error: 'Forbidden.' });
      if (!(await stat(path)).isFile()) return json(res, 404, { error: 'Not found.' });
      const data = await readFile(path);
      res.writeHead(200, { 'Content-Type': mime[extname(path)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch (e) {
      if (e.code === 'ENOENT') return json(res, 404, { error: 'Not found.' });
      json(res, e.status || 400, { error: e.status || !e.code ? e.message : 'Unable to process request.' });
    }
  });
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4173), host = process.env.HOST || '127.0.0.1';
  createApp().listen(port, host, () => console.log(`DesertCow preview: http://${host}:${port}\nLive orders and payments are disabled.`));
}
