import { betterAuth } from 'better-auth';
import { db } from './db.mjs';
let instance;
export function auth() {
  if (!process.env.BETTER_AUTH_SECRET) throw new Error('Account service is not configured.');
  return instance ||= betterAuth({
    database: db(), secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://127.0.0.1:${process.env.PORT||4173}`),
    trustedOrigins: process.env.VERCEL_ENV==='production'?['https://desertcow.driftdrape.com','https://desertcow.vercel.app']:undefined,
    emailAndPassword: { enabled: true, minPasswordLength: 12, maxPasswordLength: 128 },
    session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
    rateLimit: { enabled: true, storage: 'database', window: 60, max: 30 },
    advanced: { defaultCookieAttributes: { sameSite: 'lax', httpOnly: true } }
  });
}
export async function customer(request) {
  const session = await auth().api.getSession({ headers: request.headers });
  if (!session) throw Object.assign(new Error('Please sign in to continue.'), { status: 401 });
  return session.user;
}
