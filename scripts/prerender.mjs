// After `vite build`, renders every route to static HTML (dist/<route>/index.html) with its own
// title, description, canonical URL and page content, so Google can index each page.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { articles } from '../src/data/articles.js';
import { pages } from '../src/data/pages.js';

const dist = path.resolve('dist');
const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const routes = ['/', '/blog', ...articles.map((a) => `/blog/${a.slug}`), ...pages.map((p) => `/${p.slug}`)];

for (const route of [...new Set(routes)]) {
  const { html, seo } = render(route);
  let out = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (seo) {
    out = out
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(seo.description || '')}" />`)
      .replace('</head>', `    <link rel="canonical" href="${esc(seo.canonical)}" />\n  </head>`);
  }
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
}
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
console.log(`prerender: ${routes.length} pages`);
