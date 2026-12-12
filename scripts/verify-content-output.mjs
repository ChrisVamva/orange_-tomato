import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  findBracketIds,
  findNonAsciiLeakage,
  findPipelineVocabulary,
  findPunctuationOrphans,
  findStrayArtifacts,
  hasKnownMojibake,
  hasYamlFrontmatter,
} from './content-integrity.mjs';

// Output verifier: manifest/article sources and generated reader surfaces
// must be free of known mojibake, and no article source (or the Kitesurf
// prerender) may carry YAML frontmatter / internal approval notes.
// Updates 1.1 Phase A (Task A1) additionally gates internal-process leakage
// on every reader surface: bracket claim IDs, pipeline vocabulary (Stage N,
// Judgment-Q logs, vault paths), stray lone-'+' lines, fused Latin<->CJK
// text, and orphaned space-before-period punctuation. A hit may be waived
// only via WAIVERS below with a recorded reason — never by caching.
// llms.txt is required and scanned only after Task 0.3 generates it.
const root = process.cwd();
const dist = join(root, 'dist');
const failures = [];

const WAIVERS = [
  // Essays pilot (Chris ruling 2026-12-12): the Gate-2-frozen essay body cites
  // ledger IDs inline ([PR-01]..[PR-06], [PR-03], [PR-04], [Q5]) and names the
  // confirming judgment stage ("Stage 5"). Both are approved essay-form
  // evidence practice, not process leakage.
  { slug: 'permissioned-reality', kind: 'bracket-id', reason: 'Gate-2-approved inline ledger citations, Chris-ruled essay form' },
  { slug: 'permissioned-reality', kind: 'pipeline-vocabulary', reason: 'Gate-2-approved Stage 5 judgment references, Chris-ruled essay form' },
]; // { slug, kind, reason }

function isWaived(slug, kind) {
  return WAIVERS.some((w) => w.slug === slug && w.kind === kind);
}

const LEAKAGE_FINDERS = [
  ['bracket-id', findBracketIds],
  ['pipeline-vocabulary', findPipelineVocabulary],
  ['stray-artifact', findStrayArtifacts],
  ['non-ascii-leakage', findNonAsciiLeakage],
  ['punctuation-orphan', findPunctuationOrphans],
];

function checkLeakage(text, label, path, slug = null) {
  for (const [kind, finder] of LEAKAGE_FINDERS) {
    if (slug && isWaived(slug, kind)) continue;
    const hits = finder(text);
    if (hits.length > 0) failures.push(`${label} [${kind}]: ${path} (${hits.length})`);
  }
}

function checkFile(path, label, slug = null) {
  const text = readFileSync(path, 'utf8');
  if (hasKnownMojibake(text)) failures.push(`${label} [mojibake]: ${path}`);
  checkLeakage(text, label, path, slug);
  return text;
}

const manifestPath = join(root, 'src', 'content', 'manifest.json');
const manifestText = checkFile(manifestPath, 'manifest');
const manifest = JSON.parse(manifestText);

for (const { slug, kind } of manifest.articles) {
  const mdPath = join(root, 'src', 'content', `${slug}.md`);
  assert.ok(existsSync(mdPath), `article source must exist: ${mdPath}`);
  const body = checkFile(mdPath, 'article source', slug);
  if (hasYamlFrontmatter(body)) failures.push(`article source [frontmatter-source]: slug "${slug}"`);
  if (kind === 'essay') {
    // Essays are exempt from the number callout; they open with a short version.
    if (!body.includes('**Short version.**')) {
      failures.push(`article source [short-version]: slug "${slug}" missing **Short version.**`);
    }
  } else {
    // Updates 1.1 Phase B (Task B2, D-7 merged): exactly one key-number
    // callout block per article, in the mandatory merged shape.
    const calloutStarts = body.match(/^> \*\*The number:/gm) ?? [];
    if (calloutStarts.length !== 1) {
      failures.push(`article source [callout-count]: slug "${slug}" (${calloutStarts.length})`);
    } else {
      for (const label of ['**What it means:**', "**What it doesn't mean:**", '**Takeaways:**']) {
        if (!body.includes(label)) failures.push(`article source [callout-label]: slug "${slug}" missing ${label}`);
      }
      // C3 (corrected invariant, Phase C-1 Task 2): the merged callout must
      // precede the LAST `## ` heading, so it lives in the article body,
      // never inside/after the final section. Failure = callout index is
      // after the last heading's index. (The original "before first ##"
      // invariant was falsified: most articles place the callout before the
      // source map, after earlier `## ` headings.)
      const calloutIndex = body.search(/^> \*\*The number:/m);
      let lastHeadingIndex = -1;
      for (const heading of body.matchAll(/^## /gm)) lastHeadingIndex = heading.index;
      if (calloutIndex !== -1 && lastHeadingIndex !== -1 && calloutIndex > lastHeadingIndex) {
        failures.push(`article source [callout-position]: slug "${slug}"`);
      }
    }
  }
}

for (const page of ['index.html', join('deep-dives', 'index.html'), join('essays', 'index.html')]) {
  checkFile(join(dist, page), 'generated page');
}

for (const { slug } of manifest.articles) {
  const htmlPath = join(dist, 'articles', slug, 'index.html');
  assert.ok(existsSync(htmlPath), `article prerender must exist: ${htmlPath}`);
  checkFile(htmlPath, 'article prerender', slug);
}

checkFile(join(dist, 'rss.xml'), 'rss');
if (existsSync(join(dist, 'sitemap.xml'))) checkFile(join(dist, 'sitemap.xml'), 'sitemap');

// llms.txt / llms-full.txt are generated-text companions: optional until
// Task 0.3 / Task 2.4 create them, then they join the same mojibake gate.
// Aggregate carve-out (Chris ruling 2026-12-12): these files concatenate every
// article body, so hits identical to a waived slug's own approved source hits
// are covered by that slug's recorded waiver. Anything beyond the waived sets
// still fails here; per-slug source and prerender checks above are untouched.
const waivedSourceHits = new Map();
for (const { slug, kind } of WAIVERS) {
  const entry = LEAKAGE_FINDERS.find(([name]) => name === kind);
  if (!entry) continue;
  const source = readFileSync(join(root, 'src', 'content', `${slug}.md`), 'utf8');
  const set = waivedSourceHits.get(kind) ?? new Set();
  for (const hit of entry[1](source)) set.add(hit);
  waivedSourceHits.set(kind, set);
}
for (const file of ['llms.txt', 'llms-full.txt']) {
  const generated = join(dist, file);
  if (!existsSync(generated)) continue;
  const text = readFileSync(generated, 'utf8');
  if (hasKnownMojibake(text)) failures.push(`generated text [mojibake]: ${generated}`);
  for (const [kind, finder] of LEAKAGE_FINDERS) {
    const waived = waivedSourceHits.get(kind) ?? new Set();
    const hits = finder(text).filter((hit) => !waived.has(hit));
    if (hits.length > 0) failures.push(`generated text [${kind}]: ${generated} (${hits.length})`);
  }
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
console.log('content output: no frontmatter, mojibake, or process leakage in sources or generated surfaces');
