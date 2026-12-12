#!/usr/bin/env node
// Checks that every local link and file reference in the site's pages points at something that exists.
// The deploy runs it and stops if anything is missing, so a broken link never goes live.
// Usage: node tools/check-links.js <site-dir>

const fs = require('fs');
const path = require('path');

const siteDir = path.resolve(process.argv[2] || '');
if (!process.argv[2] || !fs.existsSync(path.join(siteDir, 'index.html'))) {
  console.error('Usage: node tools/check-links.js <site-dir>   (site-dir must contain index.html)');
  process.exit(2);
}

function htmlFilesIn(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFilesIn(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

// Addresses on other hosts are not checked: those with a scheme (https:, mailto:) and those starting with "//".
const isLocal = (ref) => ref !== '' && !/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(ref);

function referencesIn(html) {
  return [...html.matchAll(/\b(?:href|src)="([^"]*)"/g)].map((match) => match[1]).filter(isLocal);
}

function idsIn(html) {
  return new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
}

// A reference starting with "/" is read from the site root; any other is read from the page's own folder.
function resolve(pageFile, ref) {
  const [beforeAnchor, anchor] = ref.split('#');
  const target = beforeAnchor.split('?')[0];
  let file;
  if (target === '') file = pageFile;
  else if (target.startsWith('/')) file = path.join(siteDir, target);
  else file = path.join(path.dirname(pageFile), target);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  return { file, anchor };
}

const pages = htmlFilesIn(siteDir);
const idCache = new Map();
const idsOf = (file) => {
  if (!idCache.has(file)) idCache.set(file, idsIn(fs.readFileSync(file, 'utf8')));
  return idCache.get(file);
};

const problems = [];
let checked = 0;
for (const page of pages) {
  const name = path.relative(siteDir, page).replace(/\\/g, '/');
  for (const ref of new Set(referencesIn(fs.readFileSync(page, 'utf8')))) {
    checked++;
    const { file, anchor } = resolve(page, ref);
    if (!file.startsWith(siteDir)) problems.push(`${name}: "${ref}" points outside the site folder`);
    else if (!fs.existsSync(file)) problems.push(`${name}: "${ref}" (file not found)`);
    else if (anchor && file.endsWith('.html') && !idsOf(file).has(anchor)) problems.push(`${name}: "${ref}" (no element with id "${anchor}")`);
  }
}

if (problems.length) {
  console.error(`Broken links: ${problems.length}`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}
console.log(`Checked ${checked} local references in ${pages.length} pages: all found.`);
