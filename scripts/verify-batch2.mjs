import fs from 'fs';
import path from 'path';

function scanHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const item of list) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      results = results.concat(scanHtmlFiles(fullPath));
    } else if (fullPath.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}

const htmlFiles = scanHtmlFiles('./dist');

console.log('=== CHECK 1: AD LEAKS IN PRERENDERED HTML ===');
let leakCount = 0;
for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf-8');
  
  // Check for ins.adsbygoogle, doubleclick, origin-trial
  const hasAdsbygoogle = content.includes('<ins class="adsbygoogle"') || content.includes('adsbygoogle = window.adsbygoogle');
  const hasDoubleclick = content.includes('doubleclick.net');
  const hasOriginTrial = content.includes('origin-trial');
  
  // Check localhost leaks (excluding intentional tutorial text in json-formatter/common-errors)
  let cleanedForLocalhost = content;
  if (file.includes('common-errors')) {
    cleanedForLocalhost = cleanedForLocalhost.replace(/localhost:5432/g, '');
  }
  const hasLocalhost = cleanedForLocalhost.includes('localhost:');

  if (hasAdsbygoogle || hasDoubleclick || hasOriginTrial || hasLocalhost) {
    console.log(`LEAK in ${file}: adsbygoogle=${hasAdsbygoogle}, doubleclick=${hasDoubleclick}, originTrial=${hasOriginTrial}, localhost=${hasLocalhost}`);
    leakCount++;
  }
}
if (leakCount === 0) {
  console.log(`PASS: Zero ad, doubleclick, origin-trial, or localhost leaks across all ${htmlFiles.length} HTML files!`);
}

console.log('\n=== CHECK 2: WORD COUNTS ACROSS ALL PAGES ===');
function getWordCount(html) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const text = (bodyMatch ? bodyMatch[1] : html)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text ? text.split(/\s+/).length : 0;
}

const wordCounts = [];
for (const file of htmlFiles) {
  if (file.includes('404.html')) continue;
  const content = fs.readFileSync(file, 'utf-8');
  const relPath = path.relative('./dist', file).replace(/\\/g, '/');
  const count = getWordCount(content);
  wordCounts.push({ file: relPath, count });
}

wordCounts.sort((a, b) => a.file.localeCompare(b.file));
for (const w of wordCounts) {
  console.log(`${w.file.padEnd(55)}: ${w.count} words ${w.count >= 600 ? '✅ (600+)' : (w.count >= 300 ? '⚠️ (300-599)' : '❌ (<300)')}`);
}

console.log('\n=== CHECK 3: TITLE & META DESCRIPTION METRICS ===');
const titles = new Map();
const descriptions = new Map();
let titleIssues = 0;
let descIssues = 0;

for (const file of htmlFiles) {
  if (file.includes('404.html')) continue;
  const content = fs.readFileSync(file, 'utf-8');
  const relPath = path.relative('./dist', file).replace(/\\/g, '/');
  
  const titleMatch = content.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : '';
  
  const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1] : '';
  
  // Title checks
  if (!titles.has(title)) titles.set(title, []);
  titles.get(title).push(relPath);
  
  // Desc checks
  if (!descriptions.has(desc)) descriptions.set(desc, []);
  descriptions.get(desc).push(relPath);

  const titleLen = title.length;
  const descLen = desc.length;

  console.log(`Route: ${relPath}`);
  console.log(`  Title (${titleLen} chars): "${title}" ${titleLen > 60 ? '❌ >60' : '✅'}`);
  console.log(`  Desc  (${descLen} chars): "${desc}" ${(descLen < 120 || descLen > 160) ? '⚠️' : '✅'}`);
}

console.log('\n=== DUPLICATE TITLE / DESCRIPTION CHECKS ===');
let dupTitles = 0;
for (const [title, files] of titles) {
  if (files.length > 1) {
    console.log(`DUPLICATE TITLE (${files.length} pages): "${title}" -> ${files.join(', ')}`);
    dupTitles++;
  }
}
if (dupTitles === 0) console.log('PASS: Zero duplicate titles!');

let dupDescs = 0;
for (const [desc, files] of descriptions) {
  if (files.length > 1) {
    console.log(`DUPLICATE DESCRIPTION (${files.length} pages): "${desc}" -> ${files.join(', ')}`);
    dupDescs++;
  }
}
if (dupDescs === 0) console.log('PASS: Zero duplicate meta descriptions!');
