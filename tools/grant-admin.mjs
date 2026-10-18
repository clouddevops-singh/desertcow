import { db } from '../backend/db.mjs';
const userId=process.argv[2];
if(!userId)throw new Error('Pass the already verified account user ID, after owner identity verification. Never grant by email alone.');
try {
 const {rows:[user]}=await db().query('SELECT id,email FROM "user" WHERE id=$1',[userId]);
 if(!user||user.email!=='sisodiyasubscription@gmail.com')throw new Error('Owner account does not match.');
 if(process.env.OWNER_IDENTITY_VERIFIED!=='true')throw new Error('Owner identity verification is required before granting administration.');
 await db().query('INSERT INTO store_admins(user_id) VALUES($1) ON CONFLICT DO NOTHING',[user.id]);
 console.log('Administration granted to the owner account.');
}finally{await db().end();}
