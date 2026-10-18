import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { appendFile } from 'node:fs/promises';
const secret=randomBytes(48).toString('base64url');
// Secret travels through stdin only; do not print it or put it in process arguments.
const child=spawn('cmd.exe',['/d','/s','/c','npx.cmd --yes vercel@64.5.0 env add BETTER_AUTH_SECRET preview,development --scope potential-98'],{stdio:['pipe','inherit','inherit']});
child.stdin.end(secret);
const code=await new Promise(resolve=>child.on('exit',resolve));
if(code) process.exit(code);
await appendFile('.env.local',`\nBETTER_AUTH_SECRET=${secret}\n`);
console.log('Development/preview authentication secret stored; value hidden.');

