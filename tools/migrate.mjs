import { readFile } from 'node:fs/promises';
import { getMigrations } from 'better-auth/db/migration';
import { auth } from '../backend/auth.mjs';
import { db } from '../backend/db.mjs';
// Dedicated development database only; migrations are never run during requests/builds.
if (!process.env.DATABASE_URL_UNPOOLED) throw new Error('A direct migration connection is required.');
process.env.DATABASE_URL = process.env.DATABASE_URL_UNPOOLED;
try {
  const migrations = await getMigrations(auth().options);
  await migrations.runMigrations();
  await db().query(await readFile(new URL('../backend/migrations/001-commerce.sql', import.meta.url), 'utf8'));
  console.log('Account and commerce schema applied. Opening stock remains zero pending owner input.');
} finally { await db().end(); }
