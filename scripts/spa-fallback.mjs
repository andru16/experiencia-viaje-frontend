import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const dir = resolve('dist/expereciacias-viejes-frontend/browser');

if (!existsSync(resolve(dir, 'index.html'))) {
  console.error(`No está el build en ${dir}. Ejecuta ng build antes.`);
  process.exit(1);
}

copyFileSync(resolve(dir, 'index.html'), resolve(dir, '404.html'));
writeFileSync(resolve(dir, '.nojekyll'), '');
console.log('GitHub Pages: 404.html y .nojekyll listos');
