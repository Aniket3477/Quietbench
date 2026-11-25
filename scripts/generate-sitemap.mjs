/**
 * Generates dist/sitemap.xml from the shared ROUTES array.
 *
 * Derives each route's <lastmod> from git commit history
 * (`git log -1 --format=%cs -- <file>`) to accurately reflect content freshness.
 * Falls back to a relevant source file or omits <lastmod> when unavailable.
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { ROUTES, SITE_URL } from './routes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

/**
 * Mapping of route path to primary source file (and optional fallback file).
 */
const ROUTE_SOURCE_MAP = {
  '/': { file: 'src/pages/Home.tsx' },
  '/json-formatter': { file: 'src/pages/JsonFormatter.tsx' },
  '/json-formatter/common-errors': { file: 'src/pages/JsonCommonErrors.tsx' },
  '/json-formatter/json-object-must-be-str': { file: 'src/pages/JsonMustBeStr.tsx' },
  '/json-formatter/trailing-comma-not-allowed': { file: 'src/pages/JsonTrailingComma.tsx' },
  '/regex-tester': { file: 'src/pages/RegexTester.tsx' },
  '/regex-tester/cheat-sheet': { file: 'src/pages/RegexCheatSheet.tsx' },
  '/regex-tester/invalid-regular-expression': { file: 'src/pages/RegexInvalidExpression.tsx' },
  '/cron-builder': { file: 'src/pages/CronBuilder.tsx' },
  '/cron-builder/syntax-explained': { file: 'src/pages/CronSyntaxExplained.tsx' },
  '/cron-builder/every-5-minutes': { file: 'src/pages/CronEveryFiveMinutes.tsx' },
  '/cron-builder/cron-job-not-running': { file: 'src/pages/CronNotRunning.tsx' },
  '/contrast-checker': { file: 'src/pages/ContrastChecker.tsx' },
  '/contrast-checker/aa-vs-aaa': { file: 'src/pages/ContrastAaVsAaa.tsx' },
  '/contrast-checker/wcag-contrast-ratio-formula': { file: 'src/pages/ContrastRatioFormula.tsx' },
  '/contrast-checker/failed-contrast-fix': { file: 'src/pages/ContrastFailedFix.tsx' },
  '/api-tester': { file: 'src/pages/ApiTester.tsx' },
  '/api-tester/what-is-cors': { file: 'src/pages/ApiTesterCors.tsx' },
  '/env-to-yaml': { file: 'src/pages/EnvToYaml.tsx' },
  '/env-to-yaml/secret-vs-configmap': { file: 'src/pages/KubernetesSecretVsConfigmap.tsx' },
  '/env-to-yaml/docker-compose-env-file-vs-environment': { file: 'src/pages/DockerComposeEnvFileVsEnvironment.tsx' },
  '/guides': { file: 'src/pages/Guides.tsx' },
  '/about': { file: 'src/pages/About.tsx' },
  '/contact': { file: 'src/pages/Contact.tsx' },
  '/privacy-policy': { file: 'src/pages/PrivacyPolicy.tsx' },
  '/terms': { file: 'src/pages/TermsOfService.tsx', fallback: 'src/App.tsx' },
};

function getGitDate(relPath, fallbackRelPath) {
  if (relPath) {
    try {
      const out = execSync(`git log -1 --format=%cs -- "${relPath}"`, {
        cwd: ROOT_DIR,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore'],
      }).trim();
      if (out) return out;
    } catch {}
  }
  if (fallbackRelPath) {
    try {
      const out = execSync(`git log -1 --format=%cs -- "${fallbackRelPath}"`, {
        cwd: ROOT_DIR,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore'],
      }).trim();
      if (out) return out;
    } catch {}
  }
  return null;
}

function generateSitemap() {
  const tableRows = [];

  const urls = ROUTES.map(({ path: routePath, priority }) => {
    const loc = routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}/`;
    const mapping = ROUTE_SOURCE_MAP[routePath];
    const lastmod = mapping ? getGitDate(mapping.file, mapping.fallback) : null;

    tableRows.push({
      Route: routePath === '/' ? '/' : `${routePath}/`,
      SourceFile: mapping?.file || '(unmapped)',
      Lastmod: lastmod || '(omitted)',
    });

    const lines = [
      '  <url>',
      `    <loc>${loc}</loc>`,
    ];
    if (lastmod) {
      lines.push(`    <lastmod>${lastmod}</lastmod>`);
    }
    lines.push(
      '    <changefreq>monthly</changefreq>',
      `    <priority>${priority.toFixed(1)}</priority>`,
      '  </url>'
    );
    return lines.join('\n');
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
  console.log(`   ${ROUTES.length} URLs mapped with git lastmod dates:\n`);
  console.table(tableRows);
  console.log('');
}

generateSitemap();
