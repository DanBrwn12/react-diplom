import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

const pages = ['catalog.html', 'about.html', 'contacts.html', 'cart.html', '404.html'];

for (const page of pages) {
  copyFileSync('dist/index.html', `dist/${page}`);
}

const data = readFileSync('backend/src/data/products.json', 'utf8');
const products = JSON.parse(data);

mkdirSync('dist/catalog', { recursive: true });

for (const product of products) {
  copyFileSync('dist/index.html', `dist/catalog/${product.id}.html`);
}
