import { mkdir, copyFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
for (const file of ['index.html', 'styles.css', 'app.js', 'store.html', 'store.css', 'store.js', 'assets/mark.svg', 'assets/desertcow-logo.jpg', 'assets/desertcow-hero.png', 'assets/desertcow-reference.png']) {
  const target = resolve(root, 'dist', file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(resolve(root, 'frontend', file), target);
}
console.log('Built DesertCow public preview assets. No reports, runtime data or secrets included.');
