import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const distDir = resolve(rootDir, 'dist');
const serverDir = resolve(rootDir, '.prerender-server');

const { render } = await import(resolve(serverDir, 'entry-server.js'));

const routes = [
  '/',
  '/nosotros',
  '/tecnologia',
  '/portafolio',
  '/planes',
  '/emprendedores',
  '/soporte',
  '/contacto',
  '/terminos',
  '/privacidad',
  '/cookies',
];

const template = readFileSync(resolve(distDir, 'index.html'), 'utf-8');

for (const route of routes) {
  let appHtml = '';
  try {
    appHtml = render(route);
  } catch (err) {
    console.warn(`⚠️  render failed for ${route}:`, err.message);
  }

  const html = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  if (route === '/') {
    writeFileSync(resolve(distDir, 'index.html'), html);
  } else {
    const routeDir = resolve(distDir, route.slice(1));
    if (!existsSync(routeDir)) {
      mkdirSync(routeDir, { recursive: true });
    }
    writeFileSync(resolve(routeDir, 'index.html'), html);
  }

  console.log(`✓ Pre-rendered: ${route}`);
}

rmSync(serverDir, { recursive: true, force: true });
console.log('✓ Prerendering complete — server bundle cleaned up.');
