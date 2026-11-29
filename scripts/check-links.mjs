import fs from 'fs';
import path from 'path';

function scanDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const item of list) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      results = results.concat(scanDir(fullPath));
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = scanDir('./src');
const issues = [];
const allLinks = new Map();

for (const file of files) {
  const content = fs.readFileSync(file, 'utf-8');
  const linkMatches = [...content.matchAll(/to=["'](\/[^"']*)["']/g), ...content.matchAll(/href=["'](\/[^"']*)["']/g)];
  
  for (const match of linkMatches) {
    const target = match[1];
    if (target.startsWith('/#') || target.startsWith('/assets/')) continue;
    
    // Check trailing slash
    if (!target.endsWith('/')) {
      issues.push(`[Missing trailing slash] in ${file}: ${target}`);
    }

    if (!allLinks.has(target)) {
      allLinks.set(target, []);
    }
    allLinks.get(target).push(file);
  }
}

console.log('=== TRAILING SLASH ISSUES IN ALL SRC ===');
if (issues.length === 0) {
  console.log('None! All internal links have trailing slashes.');
} else {
  issues.forEach(i => console.log(i));
}

console.log('\n=== INBOUND LINK COUNTS (ALL SRC) ===');
import { ROUTE_PATHS } from './routes.mjs';

const orphans = [];
for (const route of ROUTE_PATHS) {
  const routeWithSlash = route.endsWith('/') ? route : route + '/';
  const sources = allLinks.get(routeWithSlash) || allLinks.get(route) || [];
  console.log(`${routeWithSlash}: ${sources.length} links (from: ${[...new Set(sources.map(s => path.basename(s)))].join(', ')})`);
  if (sources.length === 0 && route !== '/') {
    orphans.push(routeWithSlash);
  }
}

if (orphans.length > 0) {
  console.log('\nORPHANS DETECTED:', orphans);
} else {
  console.log('\nZERO ORPHAN PAGES!');
}

console.log('\n=== GUIDE TO TOOL BACK-LINKS ===');
const guideToolMap = {
  'src/pages/JsonCommonErrors.tsx': '/json-formatter/',
  'src/pages/JsonTrailingComma.tsx': '/json-formatter/',
  'src/pages/JsonMustBeStr.tsx': '/json-formatter/',
  'src/pages/RegexCheatSheet.tsx': '/regex-tester/',
  'src/pages/RegexInvalidExpression.tsx': '/regex-tester/',
  'src/pages/CronSyntaxExplained.tsx': '/cron-builder/',
  'src/pages/CronEveryFiveMinutes.tsx': '/cron-builder/',
  'src/pages/CronNotRunning.tsx': '/cron-builder/',
  'src/pages/ContrastAaVsAaa.tsx': '/contrast-checker/',
  'src/pages/ContrastRatioFormula.tsx': '/contrast-checker/',
  'src/pages/ContrastFailedFix.tsx': '/contrast-checker/',
  'src/pages/ApiTesterCors.tsx': '/api-tester/',
  'src/pages/KubernetesSecretVsConfigmap.tsx': '/env-to-yaml/',
  'src/pages/DockerComposeEnvFileVsEnvironment.tsx': '/env-to-yaml/'
};

let guideErrors = 0;
for (const [file, toolRoute] of Object.entries(guideToolMap)) {
  const content = fs.readFileSync(file, 'utf-8');
  const hasLink = content.includes(`"${toolRoute}"`) || content.includes(`'${toolRoute}'`);
  if (hasLink) {
    console.log(`PASS: ${path.basename(file)} -> ${toolRoute}`);
  } else {
    console.log(`FAIL: ${path.basename(file)} MISSING LINK TO ${toolRoute}`);
    guideErrors++;
  }
}

if (guideErrors === 0) {
  console.log('ALL GUIDES LINK BACK TO THEIR TOOLS!');
}
