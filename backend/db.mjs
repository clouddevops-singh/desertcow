import pg from 'pg';
import { attachDatabasePool } from '@vercel/functions';
let instance;
export function db() {
  if (!process.env.DATABASE_URL) throw new Error('Database is not configured.');
  if (!instance) {
    const connection=new URL(process.env.DATABASE_URL);
    connection.searchParams.set('sslmode','verify-full');
    instance = new pg.Pool({ connectionString: connection.href, max: 5, connectionTimeoutMillis: 10000, idleTimeoutMillis: 5000 });
    if (process.env.VERCEL) attachDatabasePool(instance);
  }
  return instance;
}
export async function transaction(fn) {
  const client = await db().connect();
  try { await client.query('BEGIN'); const result = await fn(client); await client.query('COMMIT'); return result; }
  catch (e) { await client.query('ROLLBACK'); throw e; }
  finally { client.release(); }
}
