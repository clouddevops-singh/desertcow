import { mkdir, copyFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
for (const file of ['assets/desertcow-glass-matching-logo.png', 'assets/desertcow-brand-logo-gold.png', 'branding-preview.html', 'branding-preview.js', 'branding-preview.css', 'assets/desertcow-brand-logo-enhanced.png', 'assets/desertcow-brand-logo-original.jpg', 'assets/desertcow-matki-enhanced.png', 'assets/desertcow-glass-enhanced.png', 'index.html', 'styles.css', 'app.js', 'store.html', 'store.css', 'store.js', 'assets/mark.svg', 'assets/desertcow-logo.jpg', 'assets/desertcow-hero.png', 'assets/desertcow-reference.png']) {
  const target = resolve(root, 'dist', file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(resolve(root, 'frontend', file), target);
}
console.log('Built DesertCow public preview assets. No reports, runtime data or secrets included.');
