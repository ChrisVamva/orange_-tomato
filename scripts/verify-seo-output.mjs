import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const manifest = JSON.parse(readFileSync(join(process.cwd(), 'src', 'content', 'manifest.json'), 'utf8'));
const article = manifest.articles.find(({ slug }) => slug === 'october-2026-model-releases');
assert.ok(article, 'the SEO fixture article must exist in the manifest');

function htmlAt(path) {
  if (path === '/not-a-route/') return readFileSync(join(dist, '404.html'), 'utf8');
  if (path === '/') return readFileSync(join(dist, 'index.html'), 'utf8');
  return readFileSync(join(dist, path.replace(/^\//, '').replace(/\/$/, ''), 'index.html'), 'utf8');
}

function assertRoute(path, { title, description, robots, content }) {
  const html = htmlAt(path);
  assert.match(html, new RegExp(`<title>${escapeRegExp(escapeHtml(title))}</title>`), `${path} title`);
  assert.match(html, new RegExp(`<meta name="description" content="${escapeRegExp(escapeHtml(description))}"`), `${path} description`);
  assert.match(html, new RegExp(`<link rel="canonical" href="https://orange-tomato\\.com${escapeRegExp(path)}"`), `${path} canonical`);
  assert.match(html, new RegExp(`<meta name="robots" content="${robots}"`), `${path} robots`);
  assert.match(html, /<meta property="og:title" content=/, `${path} Open Graph title`);
  assert.match(html, /<meta property="og:description" content=/, `${path} Open Graph description`);
  assert.match(html, /<meta property="og:url" content=/, `${path} Open Graph URL`);
  assert.match(html, /<meta name="twitter:title" content=/, `${path} Twitter title`);
  assert.match(html, /<meta name="twitter:description" content=/, `${path} Twitter description`);
  assert.ok(html.includes(content), `${path} should contain meaningful route content: ${content}`);
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const routes = [
  ['/', {
    title: 'Orange Tomato — AI Agent Roadmap',
    description: "Orange Tomato publishes finished, evidence-grounded deep-dives about AI and agent systems. Every number traceable. What can't be verified, said so.",
    robots: 'index,follow', content: '<h1 class="sr-only">Home</h1>',
  }],
  ['/articles/october-2026-model-releases/', {
    title: article.seoTitle ?? article.title, description: article.seoDescription ?? article.excerpt, robots: 'index,follow', content: '<h1>October Deep Dive: AI Models — Promises &amp; Breakthroughs</h1>',
  }],
  ['/about/disclosure/', {
    title: 'Reader Disclosure & Editorial Independence | Orange Tomato', description: 'This page explains how that works, what you can expect from me, and the strict rules that keep the reporting honest.', robots: 'index,follow', content: '>Reader Disclosure &amp; Editorial Independence</h1>',
  }],
  ['/method/', {
    title: 'Method | Orange Tomato', description: 'This page describes how I do that work, how I fix it when I get something wrong, and how commercial relationships fit in.', robots: 'index,follow', content: '>Method</h1>',
  }],
  ['/deep-dives/', {
    title: 'Deep Dives | Orange Tomato',
    description: 'Deep Dives are the long pieces: connected stories, expanded research, and a companion notebook.',
    robots: 'index,follow', content: '>Deep Dives</h1>',
  }],
  ['/about/', {
    title: 'About | Orange Tomato',
    description: 'I’m Chris. I report on AI tools and agentic systems — what they are, what they actually do, and where they break — so people can build with them on their own terms.',
    robots: 'index,follow', content: '>About</h1>',
  }],
  ['/archive/', {
    title: 'Archive | Orange Tomato',
    description: 'Browse every Orange Tomato article in chronological order.',
    robots: 'index,follow', content: '>Archive</h1>',
  }],
  ['/tags/', {
    title: 'Tags | Orange Tomato',
    description: 'Browse topics covered by Orange Tomato’s evidence-grounded articles.',
    robots: 'index,follow', content: '>Tags</h1>',
  }],
  ['/search/', {
    title: 'Search | Orange Tomato',
    description: 'Search published Orange Tomato articles about AI and agent systems.',
    robots: 'noindex,follow', content: '>Search</h1>',
  }],
  ['/tags/evaluation/', {
    title: 'evaluation | Orange Tomato',
    description: 'Read Orange Tomato articles tagged evaluation.',
    robots: 'index,follow', content: '>evaluation</h1>',
  }],
  ['/not-a-route/', {
    title: 'Page not found | Orange Tomato',
    description: 'The page you are looking for does not exist or has moved.',
    robots: 'noindex,follow', content: '>Article not found</h2>',
  }],
];

for (const [path, expected] of routes) assertRoute(path, expected);

const rsiaArticleHtml = htmlAt('/articles/rsia-agent-training-free-improvement/');
const rsiaImagePreloads = [...rsiaArticleHtml.matchAll(/<link\b[^>]*rel="preload"[^>]*as="image"[^>]*>/g)]
  .map(([tag]) => tag);
assert.equal(rsiaImagePreloads.length, 1, 'Article 15 should preload only its designated lead image');
assert.match(
  rsiaImagePreloads[0],
  /href="\/images\/artwork\/rsia-agent-training-free-improvement-lead\.webp"[^>]*fetchPriority="high"/,
  'Article 15 lead is the only preloaded image and retains high fetch priority',
);

const retiredPath = '/articles/kimi-k31-pro-capability-removal/';
const retiredHtml = htmlAt(retiredPath);
assert.match(retiredHtml, /<meta name="robots" content="noindex,follow"/);
assert.match(retiredHtml, /<link rel="canonical" href="https:\/\/orange-tomato\.com\/articles\/october-2026-model-releases\/"/);
assert.match(retiredHtml, /<meta http-equiv="refresh" content="0; url=\/articles\/october-2026-model-releases"/);
assert.match(retiredHtml, /<a href="\/articles\/october-2026-model-releases">/);
assert.match(retiredHtml, /<meta property="og:title" content=/, 'retired route social tags');

const retiredMagazinePath = '/articles/when-systems-fail/';
const retiredMagazineHtml = htmlAt(retiredMagazinePath);
assert.match(retiredMagazineHtml, /<meta name="robots" content="noindex,follow"/);
assert.match(retiredMagazineHtml, /<link rel="canonical" href="https:\/\/orange-tomato\.com\/magazine\/volume-1\/"/);
assert.match(retiredMagazineHtml, /<meta http-equiv="refresh" content="0; url=\/magazine\/volume-1\/"/);
assert.match(retiredMagazineHtml, /<a href="\/magazine\/volume-1\/">Read the magazine issue<\/a>/);
const retiredIssuePath = '/magazine/volume-1/issue/';
const retiredIssueHtml = htmlAt(retiredIssuePath);
assert.match(retiredIssueHtml, /<meta name="robots" content="noindex,follow"/);
assert.match(retiredIssueHtml, /<link rel="canonical" href="https:\/\/orange-tomato\.com\/magazine\/volume-1\/"/);
assert.match(retiredIssueHtml, /<meta http-equiv="refresh" content="0; url=\/magazine\/volume-1\/"/);
assert.match(retiredIssueHtml, /<a href="\/magazine\/volume-1\/">Read the magazine issue<\/a>/);

console.log(`Verified ${routes.length} prerendered routes and two retired article routes.`);

const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert.ok(locs.length > 0, 'sitemap must list at least one URL');
for (const loc of locs) {
  assert.ok(loc.startsWith('https://orange-tomato.com/'), `sitemap loc must use the HTTPS apex origin: ${loc}`);
}
const tagCounts = new Map();
for (const entry of manifest.articles) {
  for (const tag of entry.tags) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
}
const slugify = (tag) => tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const expectedLocs = [
  'https://orange-tomato.com/',
  ...manifest.articles.map(({ slug }) => `https://orange-tomato.com/articles/${slug}/`),
  'https://orange-tomato.com/deep-dives/',
  'https://orange-tomato.com/archive/',
  'https://orange-tomato.com/tags/',
  'https://orange-tomato.com/topics/',
  'https://orange-tomato.com/about/',
  'https://orange-tomato.com/magazine/volume-1/',
  'https://orange-tomato.com/about/disclosure/',
  'https://orange-tomato.com/method/',
  'https://orange-tomato.com/topics/release-audits/',
  'https://orange-tomato.com/topics/benchmark-trust/',
  'https://orange-tomato.com/topics/agent-security/',
  'https://orange-tomato.com/topics/agent-memory/',
  'https://orange-tomato.com/topics/operating-costs/',
  ...[...tagCounts.entries()]
    .filter(([, count]) => count >= 2)
    .map(([tag]) => `https://orange-tomato.com/tags/${slugify(tag)}/`),
];
assert.deepEqual([...locs].sort(), [...expectedLocs].sort(), 'sitemap must list exactly the intended indexable URLs');
for (const entry of manifest.articles) {
  assert.match(sitemap, new RegExp(`<loc>https://orange-tomato\\.com/articles/${escapeRegExp(entry.slug)}/</loc>\\s*<lastmod>${escapeRegExp(entry.updatedAt ?? entry.publishedAt ?? entry.date)}</lastmod>`), `sitemap lastmod for ${entry.slug}`);
}
const excludedPaths = [
  '/search/',
  '/not-a-route/',
  '/series/',
  '/video-gallery/',
  ...[...tagCounts.entries()]
    .filter(([, count]) => count < 2)
    .map(([tag]) => `/tags/${slugify(tag)}/`),
  ...(Array.isArray(manifest.retired) ? manifest.retired.map(({ slug }) => `/articles/${slug}/`) : []),
];
for (const excluded of excludedPaths) {
  assert.ok(!locs.includes(`https://orange-tomato.com${excluded}`), `sitemap must exclude ${excluded}`);
}

const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
assert.match(robots, /^User-agent: \*$/m, 'robots User-agent');
assert.match(robots, /^Allow: \/$/m, 'robots Allow');
assert.match(robots, /^Sitemap: https:\/\/orange-tomato\.com\/sitemap\.xml$/m, 'robots Sitemap');

console.log(`Verified sitemap (${locs.length} URLs) and robots.txt.`);

const rss = readFileSync(join(dist, 'rss.xml'), 'utf8');
assert.match(rss, /^<\?xml version="1.0" encoding="UTF-8"\?>/, 'rss declaration');
assert.match(rss, /<rss version="2.0">/, 'rss version');
assert.match(rss, /<link>https:\/\/orange-tomato\.com\/<\/link>/, 'rss channel link');
assert.equal([...rss.matchAll(/<item>/g)].length, manifest.articles.length, 'rss must list every live article');
for (const entry of manifest.articles) {
  assert.ok(rss.includes(`<link>https://orange-tomato.com/articles/${entry.slug}/</link>`), `rss must link ${entry.slug}`);
}

console.log(`Verified RSS feed (${manifest.articles.length} items).`);

// --- Magazine Notebook Edition (Volume 1) ---
const issueHtml = readFileSync(join(dist, 'magazine', 'volume-1', 'index.html'), 'utf8');
assert.match(issueHtml, /<title>Orange Tomato Magazine — Volume 1: October–November 2026<\/title>/, 'issue page title');
assert.match(issueHtml, /<meta name="description" content="The full Orange Tomato Magazine, Volume 1: four October–November 2026 Deep Dives on measurement, memory, delegation and failure, read as a web issue with companion notebooks\.">/, 'issue page description');
assert.match(issueHtml, /<link rel="canonical" href="https:\/\/orange-tomato\.com\/magazine\/volume-1\/">/, 'issue page canonical');
assert.match(issueHtml, /<meta name="viewport" content="width=device-width, initial-scale=1">/, 'issue page viewport');
assert.match(issueHtml, /What the Agent Remembers/, 'issue page content probe');
assert.match(issueHtml, /href="\/">Orange Tomato home/, 'issue page links back to the site home');
assert.doesNotMatch(issueHtml, /volume-1-october-november-2026\.pdf/, 'issue page must not link the removed PDF');
assert.match(issueHtml, /<img[^>]*width="\d+"[^>]*height="\d+"/, 'issue images carry explicit dimensions');

// The PDF is an archival artifact: it must not ship in the site build.
assert.ok(!existsSync(join(dist, 'magazine', 'volume-1-october-november-2026.pdf')), 'the magazine PDF must not be in dist');
assert.ok(!existsSync(join(process.cwd(), 'public', 'magazine', 'volume-1-october-november-2026.pdf')), 'the magazine PDF must not be in public');
assert.ok(!locs.some((loc) => loc.endsWith('.pdf')), 'the sitemap must not list any PDF');
assert.ok(!existsSync(join(dist, 'magazine', 'volume-1-october-november-2026.pdf')), 'no magazine PDF in the build');

// Every image the issue references must exist in the build.
for (const [, rawSrc] of issueHtml.matchAll(/<img[^>]*src="([^"]+)"/g)) {
  const src = decodeURIComponent(rawSrc);
  const target = src.startsWith('http')
    ? src
    : join(dist, src.startsWith('/') ? src.slice(1) : `magazine/volume-1/${src}`);
  assert.ok(existsSync(target), `issue image missing from the build: ${rawSrc}`);
}

console.log('Verified the Magazine Notebook Edition issue page and its assets.');
