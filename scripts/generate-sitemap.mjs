// Writes dist/sitemap-index.xml + dist/sitemap-0.xml after `vite build`, from the same data the site renders.
// Add a route here when you add a page type; 404 and unknown routes are never listed.
import fs from 'node:fs';
import path from 'node:path';
import { articles } from '../src/data/articles.js';
import { pages } from '../src/data/pages.js';

const SITE = 'https://omniptv-tv.com';
const out = path.resolve('dist');
const today = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: '/', lastmod: today },
  { loc: '/blog', lastmod: today },
  ...articles.map((a) => ({ loc: `/blog/${a.slug}`, lastmod: a.date })),
  ...pages.map((p) => ({ loc: `/${p.slug}`, lastmod: p.updated })),
];

const seen = new Set();
const unique = urls.filter((u) => !seen.has(u.loc) && seen.add(u.loc));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique.map((u) => `  <url><loc>${esc(SITE + u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${SITE}/sitemap-0.xml</loc><lastmod>${today}</lastmod></sitemap>
</sitemapindex>
`;

fs.writeFileSync(path.join(out, 'sitemap-0.xml'), sitemap);
// Same list at the conventional /sitemap.xml, so that URL never falls through to the app's HTML.
fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(out, 'sitemap-index.xml'), index);
console.log(`sitemap: ${unique.length} URLs -> dist/sitemap-index.xml, dist/sitemap-0.xml, dist/sitemap.xml`);
