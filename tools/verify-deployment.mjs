import assert from 'node:assert/strict';
import { appendFileSync } from 'node:fs';

const branches = JSON.parse(process.env.DEPLOYMENT_BRANCHES || '[]').map(branch => branch.name);
const domain = branches.includes('main') ? 'desertcow.driftdrape.com'
  : branches.includes('codex/branding-preview-19-10-26') ? 'dev-desertcow.driftdrape.com' : null;
if (!domain && !process.env.DEPLOYMENT_URL) {
  console.log('Isolated branch: no fixed domain configured for this smoke check.');
  process.exit(0);
}
const base = new URL(process.env.DEPLOYMENT_URL || `https://${domain}`);
assert.equal(base.protocol, 'https:');
assert.ok(base.hostname.endsWith('.vercel.app') || ['desertcow.driftdrape.com', 'dev-desertcow.driftdrape.com'].includes(base.hostname), 'Unexpected deployment host');
const get = async path => {
  const response = await fetch(new URL(path, base), { redirect: 'error', signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, `${path}: expected public HTTP 200`);
  return response;
};
const home = await (await get('/')).text();
assert.ok(home.includes('DesertCow'), 'Expected DesertCow homepage');
const metadata = await (await get('/deployment-meta.json')).json();
assert.equal(metadata.commit, process.env.EXPECTED_COMMIT, 'Deployment source commit mismatch');
const pages = ['/'];
if (home.includes('store.html')) {
  const shop = await (await get('/store.html')).text();
  for (const asset of [...shop.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)[^"]*"/g)].map(match => match[1])) await get(asset);
  pages.push('/store.html');
}
console.log(`Verified ${base.origin}: ${metadata.commit}`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,
  `## 🟤 DesertCow deployment review\n\n✅ Public HTTPS pages: ${pages.join(', ')}\n\n✅ Source commit: \`${metadata.commit}\`\n\n[Open deployed site](${base.origin})\n\nVisual concepts remain subject to owner review.\n`);
