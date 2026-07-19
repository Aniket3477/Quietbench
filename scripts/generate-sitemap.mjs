/**
 * Generates dist/sitemap.xml from the shared ROUTES array.
 *
 * Run as part of the build step (after vite build, before or after prerender).
 * Keeps the sitemap perfectly in sync with routes — no manual editing needed.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ROUTES, SITE_URL } from './routes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

function generateSitemap() {
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  const urls = ROUTES.map(({ path: routePath, priority }) => {
    const loc = routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}/`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      `    <priority>${priority.toFixed(1)}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');

  const outputPath = path.join(DIST_DIR, 'sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf-8');

  console.log(`\n🗺️  Sitemap generated: ${outputPath}`);
  console.log(`   ${ROUTES.length} URLs, lastmod: ${today}\n`);
}

generateSitemap();
