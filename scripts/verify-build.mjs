import { access, readFile } from 'node:fs/promises';
import { constants } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const publishedPages = ['index.html', '404.html', 'privacidad/index.html'];

for (const page of publishedPages) {
  await access(new URL(page, dist), constants.R_OK);
}

try {
  await access(new URL('propuestas/index.html', dist), constants.F_OK);
  throw new Error('La ruta interna /propuestas se generó dentro de dist.');
} catch (error) {
  if (error?.code !== 'ENOENT') throw error;
}

const homepage = await readFile(new URL('index.html', dist), 'utf8');
if (!homepage.includes('Cuido tu Sitio') || !homepage.includes('https://www.cuidotusitio.com/')) {
  throw new Error('La portada compilada no contiene sus metadatos esperados.');
}

console.log('Build verificado: rutas públicas esperadas y /propuestas excluida.');
