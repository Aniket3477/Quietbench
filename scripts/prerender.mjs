/**
 * Build-time prerendering script for Quietbench SPA.
 *
 * Runs after `vite build` to generate per-route static HTML files.
 * Uses Vite's preview server + Playwright to render each route and
 * capture the fully-hydrated HTML, writing it back to dist/.
 *
 * This ensures non-JS crawlers (Bingbot, social link-preview bots)
 * see unique <title>, <meta description>, and <h1> per page.
 */

import { preview } from 'vite';
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ROUTE_PATHS } from './routes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

const ROUTES = ROUTE_PATHS;

async function prerender() {
  console.log('\n🔍 Starting prerender of', ROUTES.length, 'routes...\n');

  // 1. Start Vite preview server on a random available port
  const server = await preview({
    preview: {
      port: 0,      // random port
      open: false,
      strictPort: false,
    },
  });

  // Resolve the local URL from the preview server
  const address = server.resolvedUrls?.local?.[0];
  if (!address) {
    console.error('❌ Could not determine preview server URL');
    server.httpServer.close();
    process.exit(1);
  }
  console.log(`  Preview server running at ${address}`);

  // 2. Launch headless Chromium
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Flag prerender mode so client components can suppress runtime ads
  await page.addInitScript(() => {
    window.__PRERENDER__ = true;
  });

  // Block ad and analytics network requests during prerendering
  await page.route('**/*', route => {
    const reqUrl = route.request().url().toLowerCase();
    if (
      reqUrl.includes('googlesyndication.com') ||
      reqUrl.includes('doubleclick.net') ||
      reqUrl.includes('googleadservices.com') ||
      reqUrl.includes('google-analytics') ||
      reqUrl.includes('googletagmanager') ||
      reqUrl.includes('googletagservices') ||
      reqUrl.includes('cloudflareinsights')
    ) {
      return route.abort();
    }
    return route.continue();
  });

  function sanitizeHtml(rawHtml) {
    let cleaned = rawHtml;
    // Strip origin-trial meta tags
    cleaned = cleaned.replace(/<meta\s+http-equiv=["']origin-trial["'][^>]*>/gi, '');
    // Strip any leftover <ins class="adsbygoogle"...>...</ins>
    cleaned = cleaned.replace(/<ins\b[^>]*class=["'][^"']*adsbygoogle[^"']*["'][^>]*>[\s\S]*?<\/ins>/gi, '');
    // Strip any DoubleClick / AdSense / Recaptcha / Google iframes
    cleaned = cleaned.replace(/<iframe\b[^>]*(?:googleads|doubleclick|recaptcha|google_esf|aswift)[^>]*>[\s\S]*?<\/iframe>/gi, '');
    // Strip leftover adsense script tags if any were rendered
    cleaned = cleaned.replace(/<script\b[^>]*id=["']adsense-autoads["'][^>]*>[\s\S]*?<\/script>/gi, '');
    return cleaned;
  }

  const results = [];

  for (const route of ROUTES) {
    const url = new URL(route, address).href;

    try {
      // Wait for lazy-loaded route content before capturing the HTML.
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForSelector('main h1', { state: 'visible', timeout: 30000 });

      // Small extra wait for any requestAnimationFrame-based rendering
      await page.waitForTimeout(500);

      // 3. Capture the fully-rendered HTML and sanitize ad artifacts
      const rawHtml = await page.content();
      const html = sanitizeHtml(rawHtml);

      // 4. Write to the correct path in dist/
      let outputPath;
      if (route === '/') {
        // Overwrite the root index.html
        outputPath = path.join(DIST_DIR, 'index.html');
      } else {
        // Create dist/<route>/index.html
        const routeDir = path.join(DIST_DIR, route);
        fs.mkdirSync(routeDir, { recursive: true });
        outputPath = path.join(routeDir, 'index.html');
      }

      fs.writeFileSync(outputPath, html, 'utf-8');

      // Verify the output has the expected SEO elements
      const hasTitle = /<title>[^<]+<\/title>/.test(html);
      const hasMeta = /<meta\s+name="description"\s+content="[^"]+">/.test(html);
      const hasH1 = /<h1[\s>]/.test(html);

      const status = hasTitle && hasMeta && hasH1 ? '✅' : '⚠️';
      results.push({ route, status, hasTitle, hasMeta, hasH1 });
      console.log(`  ${status} ${route}`);

    } catch (err) {
      results.push({ route, status: '❌', error: err.message });
      console.error(`  ❌ ${route} — ${err.message}`);
    }
  }

  // 5. Cleanup
  await browser.close();
  server.httpServer.close();

  // Summary
  console.log('\n📊 Prerender Summary:');
  console.log('  Total routes:', ROUTES.length);
  console.log('  Successful:', results.filter(r => r.status === '✅').length);

  const warnings = results.filter(r => r.status === '⚠️');
  if (warnings.length > 0) {
    console.log('  Warnings:', warnings.length);
    warnings.forEach(w => {
      const missing = [];
      if (!w.hasTitle) missing.push('title');
      if (!w.hasMeta) missing.push('meta description');
      if (!w.hasH1) missing.push('h1');
      console.log(`    ${w.route}: missing ${missing.join(', ')}`);
    });
  }

  const errors = results.filter(r => r.status === '❌');
  if (errors.length > 0) {
    console.log('  Errors:', errors.length);
    errors.forEach(e => console.log(`    ${e.route}: ${e.error}`));
    process.exit(1);
  }

  console.log('\n✨ Prerendering complete!\n');
}

prerender().catch(err => {
  console.error('❌ Prerender failed:', err);
  process.exit(1);
});
