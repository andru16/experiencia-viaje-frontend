import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const port = Number(process.env.PORT || 4173);
const root = resolve('dist/expereciacias-viejes-frontend/browser');
const base = '/experiencia-viaje-frontend';

const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

if (!existsSync(join(root, 'index.html'))) {
  console.error('No hay build. Ejecuta npm run build primero.');
  process.exit(1);
}

function archivoSeguro(relativo) {
  const limpio = normalize(relativo).replace(/^(\.\.[/\\])+/, '');
  const absoluto = resolve(root, limpio);
  if (!absoluto.startsWith(root)) {
    return null;
  }
  return absoluto;
}

createServer((req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  let pathname = decodeURIComponent(url.pathname);

  if (pathname === '/' || pathname === base) {
    res.writeHead(302, { Location: `${base}/` });
    res.end();
    return;
  }

  if (!pathname.startsWith(`${base}/`)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Esta vista previa sirve la app en ' + base + '/');
    return;
  }

  const relativo = pathname.slice(base.length + 1);
  let archivo = archivoSeguro(relativo || 'index.html');
  let existe = false;

  if (archivo && existsSync(archivo) && statSync(archivo).isFile()) {
    existe = true;
  } else {
    archivo = join(root, 'index.html');
  }

  const tipo = tipos[extname(archivo)] || 'application/octet-stream';
  res.writeHead(existe ? 200 : 200, { 'Content-Type': tipo });
  createReadStream(archivo).pipe(res);
}).listen(port, '0.0.0.0', () => {
  console.log(`Vista previa: http://127.0.0.1:${port}${base}/`);
});
