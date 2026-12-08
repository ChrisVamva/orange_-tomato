import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hasKnownMojibake, hasYamlFrontmatter } from './content-integrity.mjs';

// Output verifier: manifest/article sources and generated reader surfaces
// must be free of known mojibake, and no article source (or the Kitesurf
// prerender) may carry YAML frontmatter / internal approval notes.
// llms.txt is required and scanned only after Task 0.3 generates it.
const root = process.cwd();
const dist = join(root, 'dist');
const failures = [];

function checkFile(path, label) {
  const text = readFileSync(path, 'utf8');
  if (hasKnownMojibake(text)) failures.push(`${label} [mojibake]: ${path}`);
  return text;
}

const manifestText = checkFile(join(root, 'src', 'content', 'manifest.json'), 'manifest');
const manifest = JSON.parse(manifestText);

for (const { slug } of manifest.articles) {
  const mdPath = join(root, 'src', 'content', `${slug}.md`);
  assert.ok(existsSync(mdPath), `article source must exist: ${mdPath}`);
  const body = checkFile(mdPath, 'article source');
  if (hasYamlFrontmatter(body)) failures.push(`article source [frontmatter-source]: slug "${slug}"`);
}

for (const page of ['index.html', join('deep-dives', 'index.html')]) {
  checkFile(join(dist, page), 'generated page');
}

for (const { slug } of manifest.articles) {
  const htmlPath = join(dist, 'articles', slug, 'index.html');
  assert.ok(existsSync(htmlPath), `article prerender must exist: ${htmlPath}`);
  checkFile(htmlPath, 'article prerender');
}

checkFile(join(dist, 'rss.xml'), 'rss');
if (existsSync(join(dist, 'sitemap.xml'))) checkFile(join(dist, 'sitemap.xml'), 'sitemap');

// llms.txt / llms-full.txt are generated-text companions: optional until
// Task 0.3 / Task 2.4 create them, then they join the same mojibake gate.
for (const file of ['llms.txt', 'llms-full.txt']) {
  const generated = join(dist, file);
  if (existsSync(generated)) checkFile(generated, 'generated text');
}

const kitesurfHtml = readFileSync(join(dist, 'articles', 'kitesurf-browser-without-a-container', 'index.html'), 'utf8');
if (kitesurfHtml.includes('status: final')) {
  failures.push('article prerender [frontmatter-leak]: kitesurf route contains "status: final"');
}
if (kitesurfHtml.includes('Gate 2 approved')) {
  failures.push('article prerender [frontmatter-leak]: kitesurf route contains the Gate-approval note');
}

if (failures.length > 0) {
  for (const failure of failures) console.error(failure);
  process.exit(1);
}
console.log('content output: no frontmatter or mojibake in sources or generated surfaces');
