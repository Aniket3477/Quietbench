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
    } else if (/\.(tsx|ts|html|json|md)$/.test(fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = [
  ...scanDir('./src'),
  './index.html',
  ...scanDir('./public')
];

const patterns = [
  /zero telemetry/i,
  /zero-telemetry/i,
  /zero data logging/i,
  /zero proxy logging/i,
  /zero server-side logging/i,
  /zero logging/i,
  /no tracking/i,
  /no logging/i,
  /never stores/i,
  /never collects/i,
  /never leaves/i,
  /never sent/i,
  /never transmitted/i,
  /never touches/i,
  /never uploaded/i,
  /100% private/i,
  /completely private/i,
  /zero-knowledge/i,
  /zero data collection/i,
  /zero analytics/i,
  /without tracking/i,
  /without sending data to a server/i,
  /no data sent to a server/i,
  /no data is sent/i,
  /no data leaves/i,
  /no server-side/i,
  /no backend proxy/i,
  /no data sent/i,
  /private developer tools/i
];

const hits = [];

for (const file of files) {
  if (file.includes('dist') || file.includes('node_modules')) continue;
  const content = fs.readFileSync(file, 'utf-8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    for (const pat of patterns) {
      if (pat.test(line)) {
        hits.push({
          file: file.replace(/\\/g, '/'),
          lineNum: idx + 1,
          matchedPattern: pat.toString(),
          lineText: line.trim()
        });
        break; // one match per line is enough
      }
    }
  });
}

console.log(`Found ${hits.length} potential privacy claims:\n`);
console.log(JSON.stringify(hits, null, 2));
