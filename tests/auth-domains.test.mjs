import test from 'node:test';
import assert from 'node:assert/strict';
import { authDomainConfig } from '../backend/auth-domains.mjs';

test('production domain migration overrides stale auth URL and trusts only exact approved origins', () => {
  const config = authDomainConfig({ VERCEL_ENV: 'production', BETTER_AUTH_URL: 'https://desertcow.driftdrape.com' });
  assert.equal(config.baseURL, 'https://desertcow.in');
  assert.deepEqual(config.trustedOrigins, ['https://desertcow.in', 'https://www.desertcow.in', 'https://desertcow.driftdrape.com', 'https://desertcow.vercel.app']);
});

test('production migration does not redirect preview or local authentication', () => {
  assert.equal(authDomainConfig({ VERCEL_ENV: 'preview', VERCEL_URL: 'preview.vercel.app' }).baseURL, 'https://preview.vercel.app');
  assert.equal(authDomainConfig({ PORT: '4180' }).baseURL, 'http://127.0.0.1:4180');
  assert.equal(authDomainConfig({ BETTER_AUTH_URL: 'https://dev.desertcow.in' }).baseURL, 'https://dev.desertcow.in');
});
