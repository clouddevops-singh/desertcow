import {db,transaction} from '../backend/db.mjs';
try{
 await transaction(async client=>{
  await client.query('LOCK TABLE store_products IN EXCLUSIVE MODE');
  if((await client.query('SELECT 1 FROM store_orders LIMIT 1')).rowCount)throw new Error('Opening stock cannot be reset after orders exist.');
  if((await client.query("SELECT 1 FROM store_audit WHERE action='opening-stock'")).rowCount){console.log('Opening stock already recorded.');return;}
  await client.query('UPDATE store_products SET stock=100');
  await client.query("INSERT INTO store_audit(user_id,action,target,details) VALUES('owner-setup','opening-stock','all-sizes',$1)",[JSON.stringify({quantityPerSize:100,ownerConfirmed:'2026-10-18'})]);
  console.log('Owner-confirmed opening inventory recorded: 100 jars per size.');
 });
}finally{await db().end();}
