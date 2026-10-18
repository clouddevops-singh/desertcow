import {readFile} from 'node:fs/promises';
import {db} from '../backend/db.mjs';
if(!process.env.DATABASE_URL_UNPOOLED)throw new Error('Direct development database connection required.');
process.env.DATABASE_URL=process.env.DATABASE_URL_UNPOOLED;
try{await db().query(await readFile(new URL('../backend/migrations/002-observer.sql',import.meta.url),'utf8'));console.log('Observer schema applied. Payment collection remains disabled.');}finally{await db().end();}
