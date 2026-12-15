import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function leerApiUrlDesdeArchivo() {
  const ruta = resolve(root, '.env');
  if (!existsSync(ruta)) {
    return '';
  }

  const texto = readFileSync(ruta, 'utf8');
  for (const linea of texto.split('\n')) {
    const coincidencia = linea.match(/^\s*API_URL\s*=\s*(.*?)\s*$/);
    if (!coincidencia || coincidencia[1].startsWith('#')) {
      continue;
    }
    return coincidencia[1].replace(/^["']|["']$/g, '').trim();
  }

  return '';
}

const desdeEntorno = process.env.API_URL?.trim();
const apiUrl = desdeEntorno !== undefined ? desdeEntorno : leerApiUrlDesdeArchivo();

const contenido = `// Generado por scripts/set-env.mjs a partir de API_URL.
// Cadena vacía: modo demostración, con datos de ejemplo en el cliente.
export const environment = {
  apiUrl: ${JSON.stringify(apiUrl)},
};
`;

writeFileSync(resolve(root, 'src/environments/environment.ts'), contenido);
console.log(apiUrl ? `API_URL=${apiUrl}` : 'API_URL vacía: modo demostración');
