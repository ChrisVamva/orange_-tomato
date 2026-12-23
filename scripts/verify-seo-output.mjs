import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const manifest = JSON.parse(readFileSync(join(process.cwd(), 'src', 'content', 'manifest.json'), 'utf8'));
const article = manifest.articles.find(({ slug }) => slug === 'recursive-flint-laptop-coding-model');
assert.ok(article, 'the SEO fixture article must exist in the manifest');

function htmlAt(path) {
  if (path === '/not-a-route/') return readFileSync(join(dist, '404.html'), 'utf8');
  if (path === '/') return readFileSync(join(dist, 'index.html'), 'utf8');
  return readFileSync(join(dist, path.replace(/^\//, '').replace(/\/$/, ''), 'index.html'), 'utf8');
}

function assertRoute(path, { title, description, robots, content }) {
  const html = htmlAt(path);
  const expectedRobots = robots === 'index,follow' ? 'index,follow,max-image-preview:large' : robots;
  assert.match(html, new RegExp(`<title>${escapeRegExp(escapeHtml(title))}</title>`), `${path} title`);
  assert.match(html, new RegExp(`<meta name="description" content="${escapeRegExp(escapeHtml(description))}"`), `${path} description`);
  assert.match(html, new RegExp(`<link rel="canonical" href="https://orange-tomato\\.com${escapeRegExp(path)}"`), `${path} canonical`);
  assert.match(html, new RegExp(`<meta name="robots" content="${escapeRegExp(expectedRobots)}"`), `${path} robots`);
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
  ['/deep-dives/', {
    title: 'Deep Dives | Orange Tomato',
    description: 'Deep Dives are the long standalone pieces: 5,000–8,000-word theme reports, every number traceable.',
    robots: 'index,follow', content: 'Deep Dives',
  }],
  ['/articles/recursive-flint-laptop-coding-model/', {
    title: article.seoTitle ?? article.title, description: article.seoDescription ?? article.excerpt, robots: 'index,follow', content: '<h1>Flint: a Laptop Coding Model Built by AI</h1>',
  }],
  ['/about/disclosure/', {
    title: 'Reader Disclosure & Editorial Independence | Orange Tomato', description: 'This page explains how that works, what you can expect from me, and the strict rules that keep the reporting honest.', robots: 'index,follow', content: '>Reader Disclosure &amp; Editorial Independence</h1>',
  }],
  ['/method/', {
    title: 'Method | Orange Tomato', description: 'This page describes how I do that work, how I fix it when I get something wrong, and how commercial relationships fit in.', robots: 'index,follow', content: '>Method</h1>',
  }],
  ['/about/', {
    title: 'About | Orange Tomato',
    description: 'I’m Chris. I report on AI tools and agentic systems — what they are, what they actually do, and where they break — so people can build with them on their own terms.',
    robots: 'index,follow', content: '>About</h1>',
  }],
  ['/subscribe/', {
    title: 'Subscribe | Orange Tomato',
    description: 'New deep dives, by email — evidence-grounded reporting on AI and agent systems, every number traceable.',
    robots: 'index,follow', content: '>Subscribe</h1>',
  }],
  ['/start-here/', {
    title: 'Start here | Orange Tomato',
    description: "I'm Chris. I report on AI tools and agentic systems — what they claim to do, what they actually do, and where they hold up or break. This page is the map: the topic hubs below group the reporting by the question it answers, so you can start from the decision in front of you rather than from a launch announcement.",
    robots: 'index,follow', content: '>Start here</h1>',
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

// --- Homepage JSON-LD (Task 0.4) ---
const homeHtml = htmlAt('/');
const homeJsonLd = [...homeHtml.matchAll(/<script type="application\/ld\+json" data-ot-jsonld>(.*?)<\/script>/gs)].map((m) => m[1]);
assert.equal(homeJsonLd.length, 1, 'the homepage must emit exactly one JSON-LD script');
const homeSchema = homeJsonLd[0];
assert.ok(homeSchema.includes('"@type":"WebSite"'), 'homepage JSON-LD must include a WebSite node');
assert.ok(homeSchema.includes('"@type":"Organization"'), 'homepage JSON-LD must include an Organization node');
assert.ok(homeSchema.includes('"url":"https://orange-tomato.com"'), 'homepage JSON-LD must carry the canonical site URL');
assert.ok(homeSchema.includes('https://x.com/infosted'), 'homepage JSON-LD sameAs must use only the verified official social URL');
assert.doesNotMatch(homeSchema, /"@type":"Article"/, 'homepage JSON-LD must not claim Article type');

// Article structured data must be unchanged by the homepage work.
const fixtureHtml = htmlAt('/articles/recursive-flint-laptop-coding-model/');
const fixtureJsonLd = [...fixtureHtml.matchAll(/<script type="application\/ld\+json" data-ot-jsonld>(.*?)<\/script>/gs)].map((m) => m[1]);
assert.equal(fixtureJsonLd.length, 1, 'the fixture article must still emit exactly one JSON-LD script');
assert.ok(fixtureJsonLd[0].includes('"@type":"Article"'), 'fixture article JSON-LD must remain an Article');
assert.doesNotMatch(fixtureJsonLd[0], /"@type":"WebSite"/, 'fixture article JSON-LD must not gain a WebSite node');

// --- Trust and discovery navigation (Task 0.5) ---
const fullNav = (homeHtml.match(/data-nav="full"[^>]*>([\s\S]*?)<\/div>/) ?? [])[1] ?? '';
const compactNav = (homeHtml.match(/data-nav="compact"[^>]*>([\s\S]*?)<\/div>/) ?? [])[1] ?? '';
assert.ok(fullNav.length > 0, 'header must render a full desktop nav');
assert.ok(compactNav.length > 0, 'header must render a compact narrow nav');
const desktopOrder = ['Home', 'Deep Dives', 'Magazine', 'Archive', 'Topics', 'Search', 'Tags', 'About'];
let lastIndex = -1;
for (const label of desktopOrder) {
  const at = fullNav.indexOf(`>${label}<`);
  assert.ok(at > lastIndex, `desktop nav must order ${label} after earlier destinations (Home first, About last)`);
  lastIndex = at;
}
for (const label of ['Home', 'Topics', 'Search']) {
  assert.ok(compactNav.includes(`>${label}<`), `compact nav must keep ${label} visible`);
}
for (const label of ['Archive', 'Tags', 'About']) {
  assert.ok(!compactNav.split('<details')[0].includes(`>${label}<`), `${label} must not sit in the compact row outside More`);
}
const moreBlock = (compactNav.match(/<details[\s\S]*?<\/details>/) ?? [])[0] ?? '';
assert.ok(moreBlock.length > 0, 'compact nav must expose a native More disclosure');
assert.ok(moreBlock.includes('<summary'), 'the More disclosure must be a native keyboard-operable summary');
for (const label of ['Archive', 'Tags', 'About']) {
  assert.ok(moreBlock.includes(`>${label}<`), `More disclosure must contain ${label}`);
}
assert.ok(homeHtml.includes('href="/magazine/volume-1/"'), 'header must link the Magazine issue');
assert.ok(homeHtml.includes('href="/rss.xml"'), 'footer must link the RSS feed');
assert.ok(homeHtml.includes('href="/subscribe/"'), 'footer must link the subscribe landing page');
assert.ok(homeHtml.includes('https://x.com/infosted'), 'footer must link the verified X profile');
for (const trust of ['href="/method/"', 'href="/about/disclosure/"', 'href="/about/"']) {
  assert.ok(homeHtml.includes(trust), `footer must preserve the trust link ${trust}`);
}
assert.equal([...homeHtml.matchAll(/id="subscribe"/g)].length, 1, 'exactly one subscribe anchor, on the homepage band');
assert.ok(!fixtureHtml.includes('id="subscribe"'), 'article pages must not carry the subscribe id');

// --- Section anchors, TOC, and reading progress (Task 1.2) ---
function estimateReadTimeMinutes(markdown) {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function assertReadingNav(slug, { expectProgress }) {
  const html = htmlAt(`/articles/${slug}/`);
  const h2Ids = [...html.matchAll(/<h2\b[^>]*\bid="([^"]+)"[^>]*>/g)].map((match) => match[1]);
  assert.ok(h2Ids.length > 0, `${slug} must anchor its h2 sections`);
  assert.equal(new Set(h2Ids).size, h2Ids.length, `${slug} section ids must be unique`);
  const toc = (html.match(/<nav\b[^>]*aria-label="On this page"[^>]*>([\s\S]*?)<\/nav>/) ?? [])[1] ?? '';
  assert.ok(toc.length > 0, `${slug} must render an On-this-page nav`);
  const tocTargets = [...toc.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(tocTargets.length > 0, `${slug} TOC must link its sections`);
  for (const target of tocTargets) {
    assert.ok(h2Ids.includes(target), `${slug} TOC link #${target} must match a section id`);
    assert.ok(
      html.includes(`aria-label="Copy link to section ${target}"`),
      `${slug} section ${target} must expose a copy-link control`,
    );
  }
  const markdown = readFileSync(join(process.cwd(), 'src', 'content', `${slug}.md`), 'utf8');
  assert.equal(estimateReadTimeMinutes(markdown) >= 8, expectProgress, `${slug} read-time/expectProgress fixture`);
  assert.equal(html.includes('role="progressbar"'), expectProgress, `${slug} progress bar gated on 8+ minutes`);
  assert.ok(html.includes('id="article-body"'), `${slug} must expose the progress target`);
}

// 13-minute article: progress shown. 5-minute article: nav without progress.
assertReadingNav('kitesurf-browser-without-a-container', { expectProgress: true });
assertReadingNav('mid-tier-value-map', { expectProgress: false });

// --- Earlier coverage timeline (Task 2.1) ---
const liveSlugs = new Set(manifest.articles.map(({ slug }) => slug));
for (const { slug, coverageHistory } of manifest.articles) {
  const html = htmlAt(`/articles/${slug}/`);
  const timeline = (html.match(/<section\b[^>]*aria-label="Earlier coverage"[^>]*>([\s\S]*?)<\/section>/) ?? [])[1] ?? '';
  if (!coverageHistory || coverageHistory.length === 0) {
    assert.ok(timeline.length === 0, `${slug} without recorded history must render no timeline`);
    continue;
  }
  assert.ok(timeline.length > 0, `${slug} with recorded history must render a timeline`);
  const shownDates = [...timeline.matchAll(/<time[^>]*dateTime="([^"]+)"[^>]*>/g)].map((match) => match[1]);
  const oldestFirst = [...coverageHistory].map((event) => event.date).sort();
  assert.deepEqual(shownDates, oldestFirst, `${slug} timeline must display oldest-first in prerender output`);
  for (const event of coverageHistory) {
    assert.ok(timeline.includes(event.label), `${slug} timeline must name ${event.label}`);
    if (!event.href) continue;
    assert.ok(timeline.includes(`href="${event.href}"`), `${slug} timeline must link ${event.href}`);
    const target = event.href.match(/^\/articles\/([^/]+)\/$/);
    assert.ok(target && liveSlugs.has(target[1]), `${slug} timeline link ${event.href} must resolve to a live article`);
  }
}

// --- Inline subscribe moment (Task 2.3) ---
for (const { slug } of manifest.articles) {
  const html = htmlAt(`/articles/${slug}/`);
  const markdown = readFileSync(join(process.cwd(), 'src', 'content', `${slug}.md`), 'utf8');
  const long = estimateReadTimeMinutes(markdown) >= 8;
  const inlineBlocks = [...html.matchAll(/<aside\b[^>]*subscribe-inline[^>]*>([\s\S]*?)<\/aside>/g)];
  assert.equal(inlineBlocks.length, long ? 1 : 0, `${slug} renders one inline subscribe iff 8+ minutes`);
  // The end-of-article form keeps the plain input id; the inline moment must
  // use its own, so label/input references stay unique on long articles.
  assert.equal((html.match(/id="subscribe-email"/g) ?? []).length, 1, `${slug} keeps one end-of-article input id`);
  if (!long) continue;
  assert.equal((html.match(/id="subscribe-inline-email"/g) ?? []).length, 1, `${slug} inline input id is unique`);
  assert.ok(
    inlineBlocks[0][1].includes('action="https://app.kit.com/forms/10169839/subscriptions"'),
    `${slug} inline form posts to the Kit endpoint`,
  );
  assert.ok(inlineBlocks[0][1].includes('role="status"'), `${slug} inline form keeps its status line`);
}

// --- Verification footnotes (Task 1.3; C5/D-5 expanders) ---
const kitesurfHtml = htmlAt('/articles/kitesurf-browser-without-a-container/');
const footnoteSection = (kitesurfHtml.match(/<section\b[^>]*data-footnotes[^>]*>([\s\S]*?)<\/section>/) ?? [])[1] ?? '';
assert.ok(footnoteSection.length > 0, 'kitesurf article must render a footnotes section');
// Every reference describes the shared label, so the label id must survive rendering.
assert.ok(kitesurfHtml.includes('id="footnote-label"'), 'footnote label id must survive rendering (references describe it)');
const refTags = [...kitesurfHtml.matchAll(/<button\b[^>]*data-footnote-ref="true"[^>]*>/g)].map((match) => match[0]);
assert.ok(refTags.length > 1, 'kitesurf article must render multiple footnote references');
const refIds = new Set();
for (const tag of refTags) {
  const controls = (tag.match(/aria-controls="([^"]+)"/) ?? [])[1];
  const id = (tag.match(/\sid="([^"]+)"/) ?? [])[1];
  assert.ok(controls, 'every footnote reference button must control a footnote');
  assert.ok(tag.includes('aria-expanded="false"'), 'footnote reference buttons must start collapsed (aria-expanded=false)');
  assert.ok(id, 'every footnote reference must carry its own id');
  assert.ok(kitesurfHtml.includes(`id="${controls}"`), `footnote reference must resolve to one footnote #${controls}`);
  refIds.add(id);
}
const backTags = [...footnoteSection.matchAll(/<button\b[^>]*data-footnote-backref[^>]*>/g)].map((match) => match[0]);
assert.ok(backTags.length > 0, 'footnotes must expose return controls');
for (const tag of backTags) {
  const target = (tag.match(/data-backref-for="([^"]+)"/) ?? [])[1];
  assert.ok(target && refIds.has(target), `footnote backref control for #${target} must return to its reference button`);
}

// --- Footnote ref/backlink integrity on every page (C5/D-5) ---
// For every prerendered article page containing fnref markers, every
// fnref-<x> must have a matching fn-<x> element (via the ref button's
// aria-controls target) AND a backref control pointing back to that ref.
// Pages without footnotes pass vacuously.
for (const { slug } of manifest.articles) {
  const html = htmlAt(`/articles/${slug}/`);
  const refs = [...html.matchAll(/<button\b[^>]*\bdata-footnote-ref="true"[^>]*>/g)].map((m) => m[0]);
  if (refs.length === 0) continue;
  const backrefTargets = new Set(
    [...html.matchAll(/<button\b[^>]*\bdata-footnote-backref\b[^>]*>/g)].flatMap((m) => {
      const tag = m[0];
      return [
        (tag.match(/data-backref-for="([^"]+)"/) ?? [])[1],
        (tag.match(/href="#([^"]+)"/) ?? [])[1],
      ].filter(Boolean);
    }),
  );
  for (const tag of refs) {
    const refId = (tag.match(/\sid="([^"]*fnref-[^"]+)"/) ?? [])[1];
    const targetId = (tag.match(/aria-controls="([^"]+)"/) ?? [])[1];
    assert.ok(refId, `${slug}: footnote ref button must carry a fnref-<x> id`);
    assert.ok(targetId, `${slug}: footnote ref ${refId} must carry aria-controls to its fn-<x> target`);
    assert.ok(
      html.includes(`id="${targetId}"`),
      `${slug}: footnote ref ${refId} target #${targetId} must exist as an element`,
    );
    assert.ok(
      backrefTargets.has(refId),
      `${slug}: footnote target #${targetId} must have a backref control to ${refId}`,
    );
  }
}

const rsiaArticleHtml = htmlAt('/articles/rsia-agent-training-free-improvement/');
const rsiaImagePreloads = [...rsiaArticleHtml.matchAll(/<link\b[^>]*rel="preload"[^>]*as="image"[^>]*>/g)]
  .map(([tag]) => tag);
assert.equal(rsiaImagePreloads.length, 1, 'Article 15 should preload only its designated infographic lead');
// The preload <link> is React 19 SSR's automatic resource hint for the
// lead MdImg (fetchPriority="high", srcSet + sizes={ARTICLE_SIZES}) in
// src/views/Article.tsx:211-216; React emits it as imageSrcSet/imageSizes
// (camelCase) on the preload link. imageSizes must equal the article sizes
// string used for that image surface (ARTICLE_SIZES in
// src/content/imageDimensions.ts:114, mirrored by RESPONSIVE_SIZES.article
// below) verbatim — checked here so a preload without the matching sizes
// cannot slip through on imageSrcSet alone (C2 preload-imageSizes minor).
assert.match(
  rsiaImagePreloads[0],
  /imageSrcSet="\/images\/artwork\/rsia-agent-training-free-improvement-lead-infographic-480w\.webp 480w, \/images\/artwork\/rsia-agent-training-free-improvement-lead-infographic-800w\.webp 800w, \/images\/artwork\/rsia-agent-training-free-improvement-lead-infographic\.webp 1536w" imageSizes="\(max-width: 640px\) calc\(100vw - 37px\), \(max-width: 719px\) calc\(100vw - 48px\), 672px"[^>]*fetchPriority="high"/,
  'Article 15 infographic is the only preloaded image and retains high fetch priority (C2: responsive imageSrcSet preload with imageSizes equal to the article sizes string)',
);

const retiredPath = '/articles/kimi-k31-pro-capability-removal/';
const retiredHtml = htmlAt(retiredPath);
assert.match(retiredHtml, /<meta name="robots" content="noindex,follow"/);
assert.match(retiredHtml, /<link rel="canonical" href="https:\/\/orange-tomato\.com\/articles\/2026-model-releases-year-end\/"/);
assert.match(retiredHtml, /<meta http-equiv="refresh" content="0; url=\/articles\/2026-model-releases-year-end"/);
assert.match(retiredHtml, /<a href="\/articles\/2026-model-releases-year-end">/);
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
assert.match(retiredIssueHtml, /<link rel="canonical" href="https:\/\/orange-tomato\.com\/"/);
assert.match(retiredIssueHtml, /<meta http-equiv="refresh" content="0; url=\/"/);
assert.match(retiredIssueHtml, /<a href="\/">Browse the latest posts<\/a>/);
// Vol-1 features absorbed into the live magazine issue (un-retired 2026-12-12): stubs point at it.
for (const slug of ['agent-runtime-state-and-recovery', 'shell-decides-approval-screens', 'agent-tooling-attack-surface']) {
  const stub = htmlAt(`/articles/${slug}/`);
  assert.match(stub, /<meta name="robots" content="noindex,follow"/, `${slug} stub robots`);
  assert.match(stub, /<link rel="canonical" href="https:\/\/orange-tomato\.com\/magazine\/volume-1\/"/, `${slug} stub canonical`);
  assert.match(stub, /<meta http-equiv="refresh" content="0; url=\/magazine\/volume-1\/"/, `${slug} stub refresh`);
  assert.match(stub, /<a href="\/magazine\/volume-1\/">Read the magazine issue<\/a>/, `${slug} stub anchor`);
}
// October retires to its year-end successor (2026-12-23 harvest pass):
// the October piece was the site's top impression page (108, GSC Nov 9–Dec 21)
// but retired in place to "/", so its demand landed on the home page.
const octoberStub = htmlAt('/articles/october-2026-model-releases/');
assert.match(octoberStub, /<meta name="robots" content="noindex,follow"/, 'october stub robots');
assert.match(octoberStub, /<link rel="canonical" href="https:\/\/orange-tomato\.com\/articles\/2026-model-releases-year-end\/"/, 'october stub canonical');
assert.match(octoberStub, /<meta http-equiv="refresh" content="0; url=\/articles\/2026-model-releases-year-end"/, 'october stub refresh');
assert.match(octoberStub, /<a href="\/articles\/2026-model-releases-year-end">Read the piece that replaces it<\/a>/, 'october stub anchor');

console.log(`Verified ${routes.length} prerendered routes plus the retired and removed-section stubs.`);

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
  'https://orange-tomato.com/archive/',
  'https://orange-tomato.com/deep-dives/',
  'https://orange-tomato.com/tags/',
  'https://orange-tomato.com/topics/',
  'https://orange-tomato.com/about/',
  'https://orange-tomato.com/about/disclosure/',
  'https://orange-tomato.com/method/',
  'https://orange-tomato.com/magazine/volume-1/',
  'https://orange-tomato.com/subscribe/',
  'https://orange-tomato.com/start-here/',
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
// --- Discover/News metadata (2026-12-23): max-image-preview:large on every
// indexable route; Article JSON-LD carries author.url always and
// dateModified exactly when the manifest records updatedAt. ---
for (const [path, spec] of routes) {
  const html = htmlAt(path);
  const expected = spec.robots === 'index,follow'
    ? /<meta name="robots" content="index,follow,max-image-preview:large"/
    : /<meta name="robots" content="noindex,follow"/;
  assert.match(html, expected, `${path} robots directive (max-image-preview:large only when indexable)`);
}
for (const entry of manifest.articles) {
  const html = htmlAt(`/articles/${entry.slug}/`);
  const ldMatch = html.match(/<script type="application\/ld\+json" data-ot-jsonld>(.*?)<\/script>/s);
  assert.ok(ldMatch, `${entry.slug} must carry Article JSON-LD`);
  const ld = JSON.parse(ldMatch[1].replace(/\\u003c/g, '<').replace(/\\u003e/g, '>').replace(/\\u0026/g, '&'));
  assert.equal(ld.author?.url, 'https://orange-tomato.com/about/', `${entry.slug} JSON-LD author.url`);
  if (entry.updatedAt) {
    assert.equal(ld.dateModified, entry.updatedAt, `${entry.slug} JSON-LD dateModified must equal manifest updatedAt`);
  } else {
    assert.equal(ld.dateModified, undefined, `${entry.slug} JSON-LD must omit dateModified without updatedAt (no artificial freshness)`);
  }
}
console.log('Verified max-image-preview:large, author.url, and dateModified discipline.');

console.log(`Verified sitemap (${locs.length} URLs) and robots.txt.`);

// --- Google News sitemap (2026-12-23): rolling 48h window, newest first ---
// Namespace must be the http:// form and every entry must carry news:title
// (GSC reported 15 errors on the first live read: 14 missing-tag + 1 namespace).
const newsSitemap = readFileSync(join(dist, 'news-sitemap.xml'), 'utf8');
assert.match(newsSitemap, /xmlns:news="http:\/\/www\.google\.com\/schemas\/sitemap-news\/0\.9"/, 'news sitemap must declare the http news namespace');
assert.doesNotMatch(newsSitemap, /xmlns:news="https:\/\//, 'news sitemap must not use the https namespace form');
assert.match(newsSitemap, /<news:name>Orange Tomato<\/news:name>/, 'news sitemap publication name');
assert.match(newsSitemap, /<news:language>en<\/news:language>/, 'news sitemap publication language');
const escapeXmlForCheck = (value) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');
const newsEntries = [...newsSitemap.matchAll(/<loc>https:\/\/orange-tomato\.com\/articles\/([^<]+)\/<\/loc>\s*<news:news>[\s\S]*?<news:publication_date>([^<]+)<\/news:publication_date>\s*<news:title>([^<]*)<\/news:title>/g)]
  .map((m) => ({ slug: m[1], at: Date.parse(m[2]), title: m[3] }));
assert.ok(newsEntries.length <= 1000, 'news sitemap must stay within the 1,000-URL cap');
const newsCutoffMs = Date.now() - 48 * 60 * 60 * 1000;
const manifestBySlug = new Map(manifest.articles.map((entry) => [entry.slug, entry]));
for (const entry of newsEntries) {
  const record = manifestBySlug.get(entry.slug);
  assert.ok(record, `news sitemap slug ${entry.slug} must be a live article`);
  const expectedAt = Date.parse(record.publishedAt ?? `${record.date}T00:00:00Z`);
  assert.equal(entry.at, expectedAt, `news sitemap date for ${entry.slug} must equal its publication timestamp`);
  assert.equal(entry.title, escapeXmlForCheck(record.title.replace(' | Orange Tomato', '')), `news sitemap title for ${entry.slug} must equal its headline without the site suffix`);
  assert.ok(entry.at >= newsCutoffMs, `news sitemap entry ${entry.slug} must be inside the 48h window`);
}
for (let i = 1; i < newsEntries.length; i += 1) {
  assert.ok(newsEntries[i - 1].at >= newsEntries[i].at, 'news sitemap must be newest-first');
}
const expectedNewsCount = manifest.articles.filter((entry) => {
  const at = Date.parse(entry.publishedAt ?? `${entry.date}T00:00:00Z`);
  return Number.isFinite(at) && at >= newsCutoffMs;
}).length;
assert.equal(newsEntries.length, expectedNewsCount, 'news sitemap must list exactly the articles inside the 48h window');
console.log(`Verified news sitemap (${newsEntries.length} URLs in the 48h window).`);

const rss = readFileSync(join(dist, 'rss.xml'), 'utf8');
assert.match(rss, /^<\?xml version="1.0" encoding="UTF-8"\?>/, 'rss declaration');
assert.match(rss, /<rss version="2.0">/, 'rss version');
assert.match(rss, /<link>https:\/\/orange-tomato\.com\/<\/link>/, 'rss channel link');
assert.equal([...rss.matchAll(/<item>/g)].length, manifest.articles.length, 'rss must list every live article');
for (const entry of manifest.articles) {
  assert.ok(rss.includes(`<link>https://orange-tomato.com/articles/${entry.slug}/</link>`), `rss must link ${entry.slug}`);
}

console.log(`Verified RSS feed (${manifest.articles.length} items).`);

// --- Magazine Volume 1 live (un-retired 2026-12-12, Chris) ---
assert.ok(existsSync(join(dist, 'magazine', 'volume-1', 'index.html')), 'magazine issue page ships in the build');
assert.ok(!existsSync(join(dist, 'magazine', 'volume-1', 'volume-1-october-november-2026.pdf')), 'no magazine PDF in the build');
assert.ok(locs.some((loc) => loc.includes('/magazine/volume-1/')), 'the sitemap must list the magazine issue URL');
assert.ok(!locs.some((loc) => loc.endsWith('.pdf')), 'the sitemap must not list any PDF');

console.log('Verified the Magazine Volume 1 issue (live page + sitemap URL, no PDF).');

// --- llms.txt (Task 0.3) ---
const llms = readFileSync(join(dist, 'llms.txt'), 'utf8');
assert.equal([...llms.matchAll(/^# /gm)].length, 1, 'llms.txt must have exactly one H1');
assert.match(llms, /^# Orange Tomato$/m, 'llms.txt H1 names the site');
assert.match(llms, /^> .+/m, 'llms.txt must open with a concise blockquote summary');
for (const section of ['Articles', 'Topics', 'Method']) {
  assert.match(llms, new RegExp(`^## ${section}$`, 'm'), `llms.txt must have a ${section} section`);
}
for (const entry of manifest.articles) {
  assert.ok(
    llms.includes(`https://orange-tomato.com/articles/${entry.slug}/`),
    `llms.txt must link article ${entry.slug} with its canonical HTTPS URL`,
  );
}
for (const slug of ['release-audits', 'benchmark-trust', 'agent-security', 'agent-memory', 'operating-costs']) {
  assert.ok(
    llms.includes(`https://orange-tomato.com/topics/${slug}/`),
    `llms.txt must link topic hub ${slug} with its canonical HTTPS URL`,
  );
}
assert.ok(llms.includes('https://orange-tomato.com/method/'), 'llms.txt must link the Method page');
assert.ok(llms.includes('https://orange-tomato.com/start-here/'), 'llms.txt must link the Start here hub');
assert.doesNotMatch(llms, /C:\\|C:\/|\/Users\/|\.md\b/i, 'llms.txt must not leak local paths or source filenames');

console.log('Verified llms.txt.');

// --- llms-full.txt (Task 2.4) ---
const llmsFullPath = join(dist, 'llms-full.txt');
assert.ok(existsSync(llmsFullPath), 'dist/llms-full.txt must exist (Task 2.4 full-text companion)');
const llmsFull = readFileSync(llmsFullPath, 'utf8');
assert.ok(llmsFull.startsWith('# Orange Tomato\n\n> '), 'llms-full.txt must open with a single H1 naming the site followed by the companion summary');
for (const section of ['Articles', 'Topics', 'Method']) {
  assert.match(llmsFull, new RegExp(`^## ${section}$`, 'm'), `llms-full.txt must have a ${section} section`);
}
const shortTitleOf = (title) => title.replace(/\s+/g, ' ').trim().replace(' | Orange Tomato', '');
for (const entry of manifest.articles) {
  assert.ok(
    llmsFull.includes(`https://orange-tomato.com/articles/${entry.slug}/`),
    `llms-full.txt must carry the canonical URL for ${entry.slug}`,
  );
  assert.ok(
    llmsFull.includes(shortTitleOf(entry.seoTitle ?? entry.title)),
    `llms-full.txt must carry the title for ${entry.slug}`,
  );
  const source = readFileSync(join(process.cwd(), 'src', 'content', `${entry.slug}.md`), 'utf8')
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n');
  {
    const shortVersion = source
      .split('\n')
      .map((line) => line.trim())
      .find((line) => line.startsWith('**Short version.**'));
    assert.ok(shortVersion, `source body for ${entry.slug} must open with a Short version paragraph`);
    assert.ok(
      llmsFull.includes(shortVersion),
      `llms-full.txt must carry the public body text for ${entry.slug}`,
    );
  }
}
assert.ok(llmsFull.includes('https://orange-tomato.com/method/'), 'llms-full.txt must link the Method page');
assert.ok(llmsFull.includes('https://orange-tomato.com/start-here/'), 'llms-full.txt must link the Start here hub');
for (const slug of ['release-audits', 'benchmark-trust', 'agent-security', 'agent-memory', 'operating-costs']) {
  assert.ok(
    llmsFull.includes(`https://orange-tomato.com/topics/${slug}/`),
    `llms-full.txt must link topic hub ${slug} with its canonical HTTPS URL`,
  );
}
for (const forbidden of ['reviewedBy', 'trigger phrase', 'Release Packet', 'merge marker', 'Tier 0 Release', 'Tier 1 Release', 'Tier 2 Release', 'Gate 2 package', 'Gate 3 package', 'Gate-2', 'Gate-3', 'manifest.json', 'src/content/', 'C:\\', 'C:/', '/Users/']) {
  assert.ok(!llmsFull.includes(forbidden), `llms-full.txt must not leak internal release strings or local paths: ${forbidden}`);
}
assert.doesNotMatch(
  llmsFull,
  /^(status|reviewedby|reviewed|gate|tier|trigger|merge)\s*:/im,
  'llms-full.txt must not contain frontmatter-style metadata lines',
);

console.log('Verified llms-full.txt.');

// --- Share images (Task 2.2) ---
const SHARE_SLUGS = [];
for (const slug of SHARE_SLUGS) {
  const sharePath = `/images/artwork/${slug}-share.webp`;
  assert.ok(existsSync(join(dist, sharePath.slice(1))), `${slug} share derivative must exist in dist`);
  const html = htmlAt(`/articles/${slug}/`);
  assert.ok(html.includes(`<meta property="og:image" content="https://orange-tomato.com${sharePath}"`), `${slug} og:image must be the canonical share URL`);
  assert.ok(html.includes(`<meta name="twitter:image" content="https://orange-tomato.com${sharePath}"`), `${slug} twitter:image must be the canonical share URL`);
}
// Slugs with no approved source keep the FRONTLINE_SINGLES → BRAND_IMAGE fallback.
for (const slug of ['recursive-flint-laptop-coding-model', 'openai-aurora-image-models', 'deepseek-deepinfer-open-source']) {
  const html = htmlAt(`/articles/${slug}/`);
  assert.doesNotMatch(html, /-share\.webp/, `${slug} must keep the fallback image, not a share derivative`);
  assert.match(html, /<meta property="og:image" content="https:\/\/orange-tomato\.com\//, `${slug} fallback og:image must be a canonical absolute URL`);
}

// Former diagram-cover slugs (Task 7): their og now comes from SHARE_IMAGES
// (the poster -cover-og.webp), since Task 6 removed the diagram registry from
// the metadata og chain. Pin the exact og + twitter pair at the poster URL.
for (const slug of ['ai-yield-cost-per-verified-outcome', 'mka-benchmark-graded-deliverables', 'agent-sandbox-escape-propensity', 'cross-tenant-kv-cache-isolation', 'save-agentic-video-reasoning', 'rsia-agent-training-free-improvement', 'branching-brain-shared-gpu-state', 'openhands-agent-control-plane', 'letta-persistent-agents-memory', 'benchleaking-benchmark-contamination', 'jcode-cost-of-parallel-agents', 'prime-agent-self-improving-rlm-harness', 'kitesurf-browser-without-a-container', 'harness-tax-audit', 'amazon-ergo-open-weights-audit', 'minimax-m4-pre-release-audit', 'mid-tier-value-map', 'dime-tier-map', 'context-compression-audit', 'free-tier-depreciation', 'm365-connector-write-defaults', 'anthropic-unhobbling', 'gemini-argon-reroute', 'zyphra-zaya-diffusion-decoding', 'f5-ai-guardrails-zero-days', 'claude-code-auto-mode-tightening', 'first-100-verified-claims']) {
  const posterOgPath = `/images/artwork/${slug}-cover-og.webp`;
  assert.ok(existsSync(join(dist, posterOgPath.slice(1))), `${slug} poster og derivative must exist in dist`);
  const html = htmlAt(`/articles/${slug}/`);
  assert.ok(html.includes(`<meta property="og:image" content="https://orange-tomato.com${posterOgPath}"`), `${slug} og:image must be the canonical poster-cover URL`);
  assert.ok(html.includes(`<meta name="twitter:image" content="https://orange-tomato.com${posterOgPath}"`), `${slug} twitter:image must be the canonical poster-cover URL`);
}

console.log(`Verified Task 2.2 share images (${SHARE_SLUGS.length} mapped, 3 fallbacks).`);

// --- /feed.xml alias + per-route og:image (Updates 1.1 Tasks A3/A4) ---
const feedXml = readFileSync(join(dist, 'feed.xml'), 'utf8');
assert.equal(feedXml, rss, '/feed.xml must be an exact mirror of /rss.xml (same generated string, updates 1.1 A3)');
assert.match(feedXml, /<rss version="2.0">/, '/feed.xml must serve the RSS feed, not a redirect stub');
// /feed/ directory path (2026-12-23 harvest): readers probe it and it 404'd.
const feedDir = readFileSync(join(dist, 'feed', 'index.html'), 'utf8');
assert.equal(feedDir, rss, '/feed/ must serve the identical RSS string (no aggregator probe 404)');

const BRAND_LOGO_OG = 'https://orange-tomato.com/Logo/orange-tomato-orbit-mark-og-1200x630.webp';
function ogImageOf(html, path) {
  const og = (html.match(/<meta property="og:image" content="([^"]*)"/) ?? [])[1];
  const twitter = (html.match(/<meta name="twitter:image" content="([^"]*)"/) ?? [])[1];
  assert.ok(og, `${path} must carry an og:image`);
  assert.ok(twitter, `${path} must carry a twitter:image`);
  assert.equal(twitter, og, `${path} twitter:image must match og:image`);
  assert.match(og, /^https:\/\/orange-tomato\.com\//, `${path} og:image must be canonical absolute`);
  return og;
}

// Recorded deliberate fallbacks (waivers): non-article route kinds keep the
// brand logo until E3 gives them their own images; the three no-source
// articles keep FRONTLINE_SINGLES/BRAND_IMAGE until approved artwork exists.
// Census 2026-12-11 (A4 Step 2): these six articles have neither an approved
// share derivative nor a FRONTLINE_SINGLES entry, so they land on
// BRAND_IMAGE. E3 candidates — production via the artwork pipeline, not
// asserted away here. Any new logo-fallback article fails this verifier
// until it is consciously recorded above.
// f5-ai-guardrails-zero-days added 2026-12-11 per Chris waiver
// decision (share art deferred to a later task; logo fallback accepted).
// claude-code-auto-mode-tightening added 2026-12-11 per Chris Gate 3
// waiver decision E4 (share art never commissioned for this run; logo fallback accepted).
const DOCUMENTED_ARTICLE_LOGO_FALLBACKS = new Set([
  'recursive-flint-laptop-coding-model',
  'openai-aurora-image-models',
  'deepseek-deepinfer-open-source',
  'm365-connector-write-defaults',
  'anthropic-unhobbling',
  '2026-model-releases-year-end',
  'first-100-verified-claims',
  'f5-ai-guardrails-zero-days',
  'claude-code-auto-mode-tightening',
]);
const articleLogoFallbacks = [];
for (const { slug } of manifest.articles) {
  const og = ogImageOf(htmlAt(`/articles/${slug}/`), `/articles/${slug}/`);
  if (og === BRAND_LOGO_OG) articleLogoFallbacks.push(slug);
}
for (const slug of articleLogoFallbacks) {
  assert.ok(
    DOCUMENTED_ARTICLE_LOGO_FALLBACKS.has(slug),
    `${slug} falls back to the global logo og:image without a recorded waiver (updates 1.1 A4)`,
  );
}

const NON_ARTICLE_OG_ROUTES = [
  '/',
  '/archive/',
  '/deep-dives/',
  '/tags/',
  '/topics/',
  '/topics/release-audits/',
  '/topics/benchmark-trust/',
  '/topics/agent-security/',
  '/topics/agent-memory/',
  '/topics/operating-costs/',
  '/about/',
  '/about/disclosure/',
  '/method/',
  '/subscribe/',
  '/start-here/',
  '/search/',
  '/not-a-route/',
];
const nonArticleLogoFallbacks = [];
for (const path of NON_ARTICLE_OG_ROUTES) {
  const og = ogImageOf(htmlAt(path), path);
  if (og === BRAND_LOGO_OG) nonArticleLogoFallbacks.push(path);
}
console.log(
  `Verified /feed.xml mirror; og:image present+canonical on every article and ${NON_ARTICLE_OG_ROUTES.length} non-article routes. ` +
    `Recorded logo fallbacks — articles: ${articleLogoFallbacks.join(', ') || 'none'}; ` +
    `non-article route kinds (${nonArticleLogoFallbacks.length}): ${nonArticleLogoFallbacks.join(', ') || 'none'} (E3 sizes the rest).`,
);

// --- Responsive images (C2, table section E) ---
// Emission-or-waiver per class, mirroring DESIGN.md "Responsive images (C2)".
const RESPONSIVE_SIZES = {
  card: '(max-width: 639px) calc(100vw - 52px), (max-width: 1215px) calc((100vw - 124px) / 3), 364px',
  featured: '(max-width: 639px) calc(100vw - 52px), (max-width: 1215px) calc(100vw - 68px), 1148px',
  article: '(max-width: 640px) calc(100vw - 37px), (max-width: 719px) calc(100vw - 48px), 672px',
  about: '(max-width: 639px) calc(100vw - 56px), (max-width: 767px) calc(100vw - 72px), 696px',
};
const WAIVED = {
  deepdiveFrontline: { reason: 'FRONTLINE_SINGLES is {} and DeepDiveCard renders only the registered poster raster (or nothing when unregistered); no image-model img renders. Waiver lapses if FRONTLINE_SINGLES is populated.' },
  logo: { src: '/Logo/orange-tomato-orbit-mark-light-256w.webp', reason: '256w vs <=84px display (>=3.0x).' },
  avatar: { src: '/Author%20image/Chris-avatar.webp', reason: '88w vs 44px byline (2.0x) / 64px author card (1.375x), file 3,320 B.' },
  // nativeOnlyCovers: emptied 2026-12-14 — the two 448w masters were archived
  // by owner decision (willing deletions, same session as the 129-file artwork
  // archival) and both slugs are registered poster slugs (POST_COVERS),
  // so no legacy cover img can render for them on any surface. Re-add an entry
  // here only together with its restored master file.
  nativeOnlyCovers: new Set([]),
};

function imgTags(html) {
  return [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag);
}
function imgAttrs(tag) {
  const attrs = {};
  // React SSR emits camelCase prop names (srcSet/fetchPriority); HTML attr names are case-insensitive.
  for (const [, name, value] of tag.matchAll(/\s([\w-]+)="([^"]*)"/g)) attrs[name.toLowerCase()] = value;
  return attrs;
}
function assertSrcsetClean(attrs, surface) {
  assert.ok(attrs.srcset, `${surface}: <img src="${attrs.src}"> must carry srcset`);
  assert.ok(attrs.sizes, `${surface}: <img src="${attrs.src}"> must carry sizes`);
  const candidates = attrs.srcset.split(',').map((part) => {
    const [url, descriptor] = part.trim().split(/\s+/);
    assert.match(descriptor ?? '', /^\d+w$/, `${surface}: srcset candidate "${part.trim()}" must carry a width descriptor`);
    return { url, width: Number(descriptor.slice(0, -1)) };
  });
  for (let i = 1; i < candidates.length; i += 1) {
    assert.ok(candidates[i].width > candidates[i - 1].width, `${surface}: srcset descriptors must be strictly ascending (${attrs.srcset})`);
  }
  const largest = candidates[candidates.length - 1];
  assert.equal(largest.url, attrs.src, `${surface}: largest srcset candidate must be the original (native-largest) for ${attrs.src}`);
  for (const { url, width } of candidates) {
    assert.ok(existsSync(join(dist, url.replace(/^\//, ''))), `${surface}: srcset file must exist in dist: ${url}`);
    if (url !== attrs.src) {
      assert.ok(url.endsWith(`-${width}w.webp`), `${surface}: derivative URL ${url} must match its ${width}w descriptor`);
    }
  }
  return candidates;
}
function assertWaivedNoSrcset(attrs, surface, cls) {
  assert.ok(!('srcset' in attrs) && !('sizes' in attrs), `${surface}: waived ${cls} img ${attrs.src} must NOT carry srcset/sizes (waiver in DESIGN.md)`);
}

// Homepage class 1: cover imgs carry srcset+sizes (featured vs card verbatim),
// except the registered native-only 448w covers, which carry neither.
{
  const coverTags = imgTags(homeHtml).map(imgAttrs).filter(({ src }) => src && /-cover\.webp$/.test(src));
  assert.ok(coverTags.length > 0, 'homepage must render card cover imgs');
  // Featured marker (2026-12-16): the featured lead tile carries
  // data-featured-lead. Task 6 makes every card poster-only, so exactly one
  // featured <img> must render on the homepage.
  const featuredTags = coverTags.filter((attrs) => attrs['data-featured-lead'] === 'true');
  assert.equal(
    featuredTags.length,
    1,
    'homepage must render exactly one featured lead cover <img>',
  );
  console.log('Verified C2 homepage featured cover: single poster <img> lead tile.');
  let checked = 0;
  let nativeOnlySeen = 0;
  for (const attrs of coverTags) {
    if (WAIVED.nativeOnlyCovers.has(attrs.src)) {
      nativeOnlySeen += 1;
      assertWaivedNoSrcset(attrs, 'homepage native-only cover', 'nativeOnlyCovers');
      continue;
    }
    const isFeatured = featuredTags[0] === attrs;
    assert.equal(attrs.sizes, isFeatured ? RESPONSIVE_SIZES.featured : RESPONSIVE_SIZES.card, `homepage: ${attrs.src} must carry the ${isFeatured ? 'featured' : 'card'} sizes string verbatim`);
    assertSrcsetClean(attrs, 'homepage');
    checked += 1;
  }
  assert.ok(checked > 0, 'homepage: at least one cover must emit srcset');
  console.log(`Verified C2 homepage covers (${coverTags.length} covers, ${checked} srcset, ${nativeOnlySeen} native-only waived on page 1).`);
}

// Native-only covers on a REAL dist surface (C2 native-only minor): the two
// 448w covers do not appear on prerendered homepage page 1 (PostCard renders
// only page 1 of the paginated Posts view in dist; the Archive is text-only),
// so the loop above is vacuous for them. Scan EVERY dist HTML surface for
// cover imgs whose src is a registered native-only master and assert NEITHER
// srcset NOR sizes is present and src is the original master — this fails if
// any future change emits srcset on a 448w cover on any surface. The masters
// themselves must also exist in dist (native-only, no derivatives generated).
{
  for (const src of WAIVED.nativeOnlyCovers) {
    assert.ok(existsSync(join(dist, src.replace(/^\//, ''))), `native-only cover master must exist in dist: ${src}`);
    // All-rung absence (Hygiene2 item 3): no Class-1 derivative at ANY rung
    // (480/800/1200 — the PostCard rung list pinned below) may exist for a
    // native-only stem, in dist (built output) or public/ (source tree a
    // rebuild would copy from). The previous assert covered only -480w in
    // dist; a stray -800w/-1200w derivative now fails naming stem + rung.
    const stem = src.replace(/\.webp$/, '');
    for (const rung of [480, 800, 1200]) {
      const derivative = `${stem}-${rung}w.webp`;
      assert.ok(
        !existsSync(join(dist, derivative.replace(/^\//, ''))),
        `native-only cover ${stem} must have no generated ${rung}w derivative in dist (native-only waiver): ${derivative}`,
      );
      assert.ok(
        !existsSync(join(process.cwd(), 'public', derivative.replace(/^\//, ''))),
        `native-only cover ${stem} must have no generated ${rung}w derivative in public (native-only waiver): ${derivative}`,
      );
    }
  }
  const htmlFiles = [];
  const walkDist = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walkDist(path);
      else if (name.endsWith('.html')) htmlFiles.push(path);
    }
  };
  walkDist(dist);
  let nativeOnlyFound = 0;
  const nativeOnlySurfaces = [];
  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    const surface = file.slice(dist.length + 1).split('\\').join('/');
    for (const attrs of imgTags(html).map(imgAttrs)) {
      if (!attrs.src || !WAIVED.nativeOnlyCovers.has(attrs.src)) continue;
      nativeOnlyFound += 1;
      nativeOnlySurfaces.push(surface);
      assertWaivedNoSrcset(attrs, `native-only cover on ${surface}`, 'nativeOnlyCovers');
    }
  }
  console.log(
    `Verified C2 native-only covers across all dist HTML (${htmlFiles.length} files scanned, ` +
    `${nativeOnlyFound} native-only cover imgs found on: ${nativeOnlySurfaces.join(', ') || 'none — prerendered page 1/Archive render none; scan guards every surface they appear on'}; ` +
    `masters exist in dist with no derivative at any rung (480/800/1200) in dist or public).`,
  );
}

// --- responsiveSrcset rule pin (C2 native-only, client-render closure) ---
// Hygiene 1 left a ⚠️: the all-dist scan above proves 0 prerendered (p1)
// occurrences of a srcset on the native-only covers, not client-render
// (p2) srcset-freeness. The traced rule (src/content/imageDimensions.ts
// responsiveSrcset + src/components/PostCard.tsx) is statically pinnable,
// and this block pins exactly its tokens — deliberately as a SOURCE pin,
// not a claim of executed browser rendering:
//   * helper: rungs filtered to `w < nativeWidth`; empty result returns
//     undefined (src-only, no srcset/sizes);
//   * PostCard: feeds `dimensions.width` from POST_COVER_DIMS[slug] with
//     Class-1 rungs [480, 800, 1200]; `sizes` is undefined iff srcset is;
//   * registered native-only widths (448) sit below the smallest rung.
// PostCard is a single component with no render-mode branch, so the same
// tokens govern prerendered and client-rendered output; changing the
// guard, the call-site feeding/rungs, or the dims data fails here instead
// of silently emitting a srcset on a 448w cover after hydration.
// Hygiene3 anchoring: every token assertion below runs against an extracted
// SPAN (the responsiveSrcset helper body, the PostCard component, the
// POST_COVER_DIMS block), never the whole file — a token duplicated in a
// comment elsewhere in the file while the real span token is removed or
// altered cannot satisfy the pin. Extraction itself fails closed.
{
  const dimsSource = readFileSync(join(process.cwd(), 'src', 'content', 'imageDimensions.ts'), 'utf8');
  const postCardSource = readFileSync(join(process.cwd(), 'src', 'components', 'PostCard.tsx'), 'utf8');

  const extractSpan = (source, startPattern, endSearch, surface) => {
    const startMatch = source.match(startPattern);
    assert.ok(startMatch, `responsiveSrcset rule: could not locate ${surface} span — ${surface} must stay statically extractable`);
    const rest = source.slice(startMatch.index);
    const endAt = endSearch(rest);
    assert.ok(endAt > 0, `responsiveSrcset rule: could not locate end of ${surface} span — ${surface} must stay statically extractable`);
    return rest.slice(0, endAt);
  };
  // Helper span: from the export to the function's closing brace at column 0.
  const helperSpan = extractSpan(
    dimsSource,
    /export\s+function\s+responsiveSrcset/,
    (rest) => {
      const at = rest.search(/^\}/m);
      return at >= 0 ? at + 1 : -1;
    },
    'responsiveSrcset helper in src/content/imageDimensions.ts',
  );
  // POST_COVER_DIMS span: from the export to the block's closing `};`.
  const postCoverDimsSpan = extractSpan(
    dimsSource,
    /export\s+const\s+POST_COVER_DIMS/,
    (rest) => {
      const at = rest.search(/^\};/m);
      return at >= 0 ? at + 2 : -1;
    },
    'POST_COVER_DIMS block in src/content/imageDimensions.ts',
  );
  // PostCard span: the component itself (from its export to end of file);
  // imports and any prose above it are outside the span.
  const postCardSpan = extractSpan(
    postCardSource,
    /export\s+const\s+PostCard/,
    (rest) => rest.length,
    'PostCard component in src/components/PostCard.tsx',
  );

  assert.match(
    helperSpan,
    /export\s+function\s+responsiveSrcset\(\s*src\s*:\s*string\s*,\s*nativeWidth\s*:\s*number\s*,\s*rungs\s*:\s*readonly\s+number\[\]\s*\)\s*:\s*string\s*\|\s*undefined/,
    'responsiveSrcset rule: helper signature (src, nativeWidth, rungs) must stay — src/content/imageDimensions.ts',
  );
  assert.match(
    helperSpan,
    /\.filter\(\(w\)\s*=>\s*w\s*<\s*nativeWidth\)/,
    'responsiveSrcset rule: helper must keep derivative rungs strictly below native width (w < nativeWidth, never upscale) — src/content/imageDimensions.ts',
  );
  assert.match(
    helperSpan,
    /if\s*\(\s*below\.length\s*===\s*0\s*\)\s*return\s+undefined/,
    'responsiveSrcset rule: no rung below native width must return undefined (src-only, no srcset/sizes) — src/content/imageDimensions.ts',
  );

  assert.match(
    postCardSpan,
    /const\s+dimensions\s*=\s*POST_COVER_DIMS\[slug\]/,
    'responsiveSrcset rule: PostCard must feed native width from POST_COVER_DIMS[slug] — src/components/PostCard.tsx',
  );
  const rungMatch = postCardSpan.match(/responsiveSrcset\(\s*cover\s*,\s*dimensions\.width\s*,\s*\[\s*([\d\s,]+)\]/);
  assert.ok(
    rungMatch,
    'responsiveSrcset rule: PostCard must call responsiveSrcset(cover, dimensions.width, [...rungs]) — src/components/PostCard.tsx',
  );
  const postCardRungs = rungMatch[1].split(',').map((part) => Number(part.trim())).filter(Number.isFinite);
  assert.deepEqual(
    postCardRungs,
    [480, 800, 1200],
    'responsiveSrcset rule: PostCard Class-1 rungs must be exactly [480, 800, 1200] — src/components/PostCard.tsx',
  );
  assert.match(
    postCardSpan,
    /const\s+sizes\s*=\s*srcset\s*\?\s*\(featured\s*\?\s*FEATURED_SIZES\s*:\s*CARD_SIZES\)\s*:\s*undefined/,
    'responsiveSrcset rule: sizes must be undefined whenever srcset is undefined — src/components/PostCard.tsx',
  );
  assert.equal(
    [...postCardSpan.matchAll(/srcSet=\{/g)].length,
    1,
    'responsiveSrcset rule: PostCard must carry exactly one srcSet prop (no hardcoded cover srcset) — src/components/PostCard.tsx',
  );
  assert.match(postCardSpan, /srcSet=\{srcset\}/, 'responsiveSrcset rule: PostCard img srcSet must be fed by the responsiveSrcset result — src/components/PostCard.tsx');
  assert.match(postCardSpan, /sizes=\{sizes\}/, 'responsiveSrcset rule: PostCard img sizes must be fed by the srcset-gated sizes value — src/components/PostCard.tsx');

  const smallestRung = Math.min(...postCardRungs);
  for (const src of WAIVED.nativeOnlyCovers) {
    const slug = src.split('/').pop().replace(/-cover\.webp$/, '');
    const widthMatch = postCoverDimsSpan.match(new RegExp(`['"\`]${escapeRegExp(slug)}['"\`]\\s*:\\s*\\{\\s*width:\\s*(\\d+)`));
    assert.ok(widthMatch, `responsiveSrcset rule: POST_COVER_DIMS width for ${slug} must be statically readable inside the POST_COVER_DIMS block — src/content/imageDimensions.ts`);
    const nativeWidth = Number(widthMatch[1]);
    assert.ok(
      nativeWidth < smallestRung,
      `responsiveSrcset rule: native-only cover ${slug} width ${nativeWidth} must be < smallest PostCard rung ${smallestRung}w so responsiveSrcset returns undefined (no srcset/sizes) on every render path`,
    );
  }

  // Hygiene3 consumer pin: PostCard.tsx and DeepDiveCard.tsx are the only
  // consumers of POST_COVERS under src/components/** and src/views/** (the
  // definition lives in src/content/articles.ts, outside both dirs). Any
  // other file referencing POST_COVERS fails here — a consumer outside the
  // pair could emit a srcset outside the pinned call sites. Both pinned
  // components must feed the same disciplined call (dims from
  // POST_COVER_DIMS, Class-1 rungs [480, 800, 1200], sizes gated on srcset).
  {
    const allowedConsumers = new Set(['src/components/PostCard.tsx', 'src/components/DeepDiveCard.tsx']);
    const scanned = [];
    const walkSources = (dir) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walkSources(path);
        else if (/\.[tj]sx?$/.test(name)) scanned.push(path);
      }
    };
    for (const dir of ['src/components', 'src/views']) walkSources(join(process.cwd(), dir));
    for (const file of scanned) {
      const rel = file.slice(process.cwd().length + 1).split('\\').join('/');
      if (allowedConsumers.has(rel)) continue;
      assert.ok(
        !readFileSync(file, 'utf8').includes('POST_COVERS'),
        `responsiveSrcset rule: POST_COVERS consumer pin violated — ${rel} references POST_COVERS; only PostCard.tsx and DeepDiveCard.tsx may consume it (definition in src/content/articles.ts)`,
      );
    }
    // DeepDiveCard carries the same pinned call-site discipline as PostCard.
    const deepDiveSource = readFileSync(join(process.cwd(), 'src', 'components', 'DeepDiveCard.tsx'), 'utf8');
    const deepDiveSpan = extractSpan(
      deepDiveSource,
      /export\s+const\s+DeepDiveCard/,
      (rest) => rest.length,
      'DeepDiveCard component in src/components/DeepDiveCard.tsx',
    );
    assert.match(
      deepDiveSpan,
      /const\s+dimensions\s*=\s*POST_COVER_DIMS\[slug\]/,
      'responsiveSrcset rule: DeepDiveCard must feed native width from POST_COVER_DIMS[slug] — src/components/DeepDiveCard.tsx',
    );
    const deepDiveRungMatch = deepDiveSpan.match(/responsiveSrcset\(\s*cover\s*,\s*dimensions\.width\s*,\s*\[\s*([\d\s,]+)\]/);
    assert.ok(
      deepDiveRungMatch,
      'responsiveSrcset rule: DeepDiveCard must call responsiveSrcset(cover, dimensions.width, [...rungs]) — src/components/DeepDiveCard.tsx',
    );
    const deepDiveRungs = deepDiveRungMatch[1].split(',').map((part) => Number(part.trim())).filter(Number.isFinite);
    assert.deepEqual(
      deepDiveRungs,
      [480, 800, 1200],
      'responsiveSrcset rule: DeepDiveCard Class-1 rungs must be exactly [480, 800, 1200] — src/components/DeepDiveCard.tsx',
    );
    assert.match(
      deepDiveSpan,
      /const\s+sizes\s*=\s*srcset\s*\?\s*\(featured\s*\?\s*FEATURED_SIZES\s*:\s*CARD_SIZES\)\s*:\s*undefined/,
      'responsiveSrcset rule: DeepDiveCard sizes must be undefined whenever srcset is undefined — src/components/DeepDiveCard.tsx',
    );
    assert.equal(
      [...deepDiveSpan.matchAll(/srcSet=\{/g)].length,
      1,
      'responsiveSrcset rule: DeepDiveCard must carry exactly one srcSet prop (no hardcoded cover srcset) — src/components/DeepDiveCard.tsx',
    );
    assert.match(deepDiveSpan, /srcSet=\{srcset\}/, 'responsiveSrcset rule: DeepDiveCard img srcSet must be fed by the responsiveSrcset result — src/components/DeepDiveCard.tsx');
    assert.match(deepDiveSpan, /sizes=\{sizes\}/, 'responsiveSrcset rule: DeepDiveCard img sizes must be fed by the srcset-gated sizes value — src/components/DeepDiveCard.tsx');
  }
  console.log('Verified responsiveSrcset rule pin (helper w < nativeWidth guard + empty→undefined, PostCard + DeepDiveCard dims-fed [480, 800, 1200] calls, native-only widths below smallest rung; all tokens anchored to their spans, POST_COVERS consumer pair enforced).');
}

// Article pages class 2: every raster img inside #article-body carries the
// article srcset+sizes verbatim; referenced files exist in dist.
{
  let checked = 0;
  for (const { slug } of manifest.articles) {
    const html = htmlAt(`/articles/${slug}/`);
    const bodyStart = html.indexOf('id="article-body"');
    assert.ok(bodyStart >= 0, `${slug}: must expose #article-body for the C2 check`);
    const footnotesAt = html.indexOf('data-footnotes', bodyStart);
    const bodyHtml = footnotesAt >= 0 ? html.slice(bodyStart, footnotesAt) : html.slice(bodyStart);
    for (const attrs of imgTags(bodyHtml).map(imgAttrs)) {
      if (!attrs.src || !attrs.src.endsWith('.webp')) continue;
      if (attrs.src === WAIVED.logo.src || attrs.src === WAIVED.avatar.src) continue;
      assert.equal(attrs.sizes, RESPONSIVE_SIZES.article, `${slug}: article img ${attrs.src} must carry the article sizes string verbatim`);
      assertSrcsetClean(attrs, slug);
      checked += 1;
    }
  }
  assert.ok(checked > 0, 'article pages: at least one article-body img must emit srcset');
  console.log(`Verified C2 article-body images (${checked} imgs across ${manifest.articles.length} articles).`);
}

// About class 3: banner carries the 696w derivative + 1392w original, About sizes. (D1 B 2026-12-16: wide logo replaces portrait.)
{
  const aboutHtml = htmlAt('/about/');
  const portrait = imgTags(aboutHtml).map(imgAttrs).find(({ src }) => src === '/ABOUT/about-orange-tomato-miri-wide-logo.webp');
  assert.ok(portrait, '/about/: banner img must render');
  assert.equal(portrait.sizes, RESPONSIVE_SIZES.about, '/about/: banner must carry the About sizes string verbatim');
  assertSrcsetClean(portrait, '/about/');
  assert.equal(
    portrait.srcset,
    '/ABOUT/about-orange-tomato-miri-wide-logo-696w.webp 696w, /ABOUT/about-orange-tomato-miri-wide-logo.webp 1392w',
    '/about/: banner srcset must be the 696w derivative + 1392w original',
  );
  console.log('Verified C2 About banner (696w + 1392w original).');
}

// Waived classes: positive assertions (present where expected, without srcset).
{
  const logoTags = imgTags(homeHtml).map(imgAttrs).filter(({ src }) => src === WAIVED.logo.src);
  assert.ok(logoTags.length > 0, 'waiver logo: logo img must render on the homepage');
  for (const attrs of logoTags) assertWaivedNoSrcset(attrs, 'homepage logo', 'logo');

  let avatarSeen = 0;
  for (const { slug } of manifest.articles) {
    for (const attrs of imgTags(htmlAt(`/articles/${slug}/`)).map(imgAttrs)) {
      if (attrs.src !== WAIVED.avatar.src) continue;
      avatarSeen += 1;
      assertWaivedNoSrcset(attrs, slug, 'avatar');
    }
  }
  assert.ok(avatarSeen > 0, 'waiver avatar: avatar img must render on article pages');

  // DeepDive waiver lapses the moment FRONTLINE_SINGLES is populated.
  const articlesTs = readFileSync(join(process.cwd(), 'src', 'content', 'articles.ts'), 'utf8');
  const frontlineBlock = (articlesTs.match(/FRONTLINE_SINGLES[^=]*=\s*\{([\s\S]*?)\};/) ?? [])[1] ?? '';
  // Accept single-, double- and backtick-quoted values: a populated entry in
  // any quote style lapses the waiver (a double-quoted entry must not slip
  // past a single-quote-only parse).
  const frontlineValues = [...frontlineBlock.matchAll(/:\s*(?:'([^']+)'|"([^"]+)"|`([^`]+)`)/g)]
    .map(([, single, double, backtick]) => single ?? double ?? backtick);
  assert.equal(
    frontlineValues.length,
    0,
    `waiver deepdiveFrontline LAPSED: ${WAIVED.deepdiveFrontline.reason} Populated FRONTLINE_SINGLES values: ${frontlineValues.join(', ')} — derivatives + sizes must land in the same change`,
  );
  console.log(`Verified C2 waivers (logo x${logoTags.length} + avatar x${avatarSeen} present without srcset; DeepDive FRONTLINE_SINGLES empty).`);
}

// --- M2 dark-init drift guard (M-1) ---
// The inline head script in index.html deliberately duplicates readTheme() in
// src/App.tsx (storage key + media query) so the dark class lands before
// first paint. Extract both literals from each copy and assert they agree;
// either extractor missing its pattern fails loudly rather than passing.
// Hygiene2 (M2 M-1 residual): also pin the try/catch SHAPE of each copy —
// the literals alone would still agree if a future edit dropped the inner
// storage guard, silently reintroducing the light-flash-under-throwing-
// storage divergence (7810424 App copy / 1031294 inline copy). The shape
// regexes below encode the real traced semantics: getItem guarded by a try
// whose catch falls through, with matchMedia evaluated after/outside that
// guard, so storage-throws yields the OS-media result in both copies.
{
  const getItemPattern = /localStorage\.getItem\(\s*(['"`])([^'"`]+)\1\s*\)/;
  const mediaPattern = /matchMedia\(\s*(['"`])([^'"`]+)\1\s*\)/;
  const extractLiteral = (source, pattern, surface, what) => {
    const match = source.match(pattern);
    assert.ok(match, `M2 dark-init drift: could not extract ${what} literal from ${surface}`);
    return match[2];
  };

  // Hygiene3 comment stripping: `//` and `/* */` comments are removed from
  // both copies before any literal/shape matching, so a comment mentioning
  // e.g. `matchMedia(` can neither spoof token order nor spuriously fail
  // the pin. String literals are preserved verbatim (escape-aware), so the
  // pinned quoted literals ('darkMode', 'true', the media query) still
  // match; as the string-side guard, assertNoMatchMediaInStrings below
  // fails closed if any string literal inside a matched shape span
  // contains `matchMedia(`.
  const stripJsComments = (source) => {
    let out = '';
    let i = 0;
    while (i < source.length) {
      const ch = source[i];
      const next = source[i + 1];
      if (ch === '/' && next === '/') {
        while (i < source.length && source[i] !== '\n') i += 1;
        continue;
      }
      if (ch === '/' && next === '*') {
        i += 2;
        while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) i += 1;
        i += 2;
        out += ' ';
        continue;
      }
      if (ch === "'" || ch === '"' || ch === '`') {
        const quote = ch;
        out += ch;
        i += 1;
        while (i < source.length) {
          const c = source[i];
          out += c;
          i += 1;
          if (c === '\\') {
            if (i < source.length) {
              out += source[i];
              i += 1;
            }
            continue;
          }
          if (c === quote) break;
        }
        continue;
      }
      out += ch;
      i += 1;
    }
    return out;
  };
  const assertNoMatchMediaInStrings = (text, surface) => {
    for (const match of text.matchAll(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g)) {
      assert.ok(
        !match[0].includes('matchMedia('),
        `M2 dark-init drift shape: ${surface} must not contain matchMedia( inside a string literal (string-spoof guard)`,
      );
    }
  };

  const appSource = stripJsComments(readFileSync(join(process.cwd(), 'src', 'App.tsx'), 'utf8'));
  const appKey = extractLiteral(appSource, getItemPattern, 'src/App.tsx readTheme()', 'storage-key');
  const appMedia = extractLiteral(appSource, mediaPattern, 'src/App.tsx readTheme()', 'media-query');

  const inlineInitScripts = [...homeHtml.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, body]) => body)
    .filter((body) => body.includes('localStorage.getItem(') && body.includes('matchMedia('));
  assert.equal(
    inlineInitScripts.length,
    1,
    `M2 dark-init drift: expected exactly one inline dark-init script in dist/index.html, found ${inlineInitScripts.length}`,
  );
  const inlineScript = stripJsComments(inlineInitScripts[0]);
  const inlineKey = extractLiteral(inlineScript, getItemPattern, 'dist/index.html inline dark-init script', 'storage-key');
  const inlineMedia = extractLiteral(inlineScript, mediaPattern, 'dist/index.html inline dark-init script', 'media-query');

  assert.equal(
    inlineKey,
    appKey,
    `M2 dark-init drift: storage key mismatch — src/App.tsx readTheme() uses '${appKey}', inline dark-init script in dist/index.html uses '${inlineKey}'`,
  );
  assert.equal(
    inlineMedia,
    appMedia,
    `M2 dark-init drift: media query mismatch — src/App.tsx readTheme() uses '${appMedia}', inline dark-init script in dist/index.html uses '${inlineMedia}'`,
  );

  // Shape pin — App copy (src/App.tsx readTheme): try { getItem } catch {
  // savedTheme = null }, then `if (savedTheme) return savedTheme === 'true'`
  // and only then `return window.matchMedia(...).matches` — the media return
  // sits after/outside the storage try-catch, so a throwing getItem falls
  // through to the OS preference. Fail closed if the shape is not found.
  // Hygiene3: lexical trivia relaxed only — single-or-double quotes around
  // the key/'true'/media literals (values still exact), let|const|var for
  // the savedTheme declaration, bare `catch {}` or `catch (e) {}`. All
  // structural requirements (declaration before try, getItem inside try,
  // catch resetting savedTheme=null, fall-through if + matchMedia return
  // after/outside) are kept. Runs on comment-stripped source.
  const appShape = new RegExp(
    `function\\s+readTheme\\s*\\(\\s*\\)\\s*:\\s*boolean\\s*\\{\\s*(?:var|let|const)\\s+savedTheme\\s*(?::[^=;]+)?=\\s*null\\s*;\\s*try\\s*\\{[^}]*localStorage\\.getItem\\(\\s*(['"\`])${escapeRegExp(appKey)}\\1\\s*\\)[^}]*\\}\\s*catch\\s*(?:\\([^)]*\\))?\\s*\\{[^}]*savedTheme\\s*=\\s*null[^}]*\\}[\\s\\S]*?if\\s*\\(\\s*savedTheme\\s*\\)\\s*return\\s+savedTheme\\s*===\\s*(?:'true'|"true")\\s*;\\s*return\\s+window\\.matchMedia\\(\\s*(['"\`])${escapeRegExp(appMedia)}\\2\\s*\\)\\.matches\\s*;\\s*\\}`,
  );
  const appShapeMatch = appSource.match(appShape);
  assert.ok(
    appShapeMatch,
    'M2 dark-init drift shape: src/App.tsx readTheme() copy must keep getItem inside try, catch resetting savedTheme to null, then falling through to the matchMedia return outside/after the try-catch (storage-throws yields OS-media result)',
  );
  assertNoMatchMediaInStrings(appShapeMatch[0], 'src/App.tsx readTheme() copy');
  // Hygiene3 tightening (replaces the old first-matchMedia-token order
  // assert, which a comment/string could spoof): the storage try/catch
  // interiors must contain no matchMedia(, the catch interior's only
  // savedTheme assignment is its `savedTheme = null` reset as the last
  // savedTheme token there, and the `savedTheme` token must not occur at
  // all in the gap between the catch reset and `if (savedTheme)` (Task 1
  // review I-1: any assignment form — `=`, `??=`, `||=`, `&&=`, `+=`, … —
  // in the gap defeats the media fall-through).
  {
    const appTryInterior = /try\s*\{([^}]*)\}/.exec(appShapeMatch[0])?.[1] ?? '';
    assert.ok(
      !/matchMedia\s*\(/.test(appTryInterior),
      'M2 dark-init drift shape: src/App.tsx readTheme() storage try interior must contain no matchMedia( (media evaluation stays after/outside the storage guard)',
    );
    const appCatchMatch = /catch\s*(?:\([^)]*\))?\s*\{([^}]*savedTheme\s*=\s*null[^}]*)\}/.exec(appShapeMatch[0]);
    assert.ok(appCatchMatch, 'M2 dark-init drift shape: src/App.tsx readTheme() catch resetting savedTheme to null must stay findable');
    assert.ok(
      !/matchMedia\s*\(/.test(appCatchMatch[1]),
      'M2 dark-init drift shape: src/App.tsx readTheme() catch interior must contain no matchMedia(',
    );
    // I-1 (catch): exactly one savedTheme assignment in the catch interior
    // — the `savedTheme = null` reset — and that reset is the LAST
    // savedTheme token before the closing brace (a second assignment after
    // it, in any form, must fail).
    {
      const interior = appCatchMatch[1];
      const assignmentCount = [...interior.matchAll(/\bsavedTheme\s*(?:(?:\?\?|\|\||&&|\*\*|>>>|<<|>>|[-+*/%&|^])?=|\+\+|--)(?!=)/g)].length;
      const tokenMatches = [...interior.matchAll(/\bsavedTheme\b/g)];
      const lastToken = tokenMatches[tokenMatches.length - 1];
      const lastIsReset = Boolean(lastToken) && /^\s*=\s*null(?![\w$])/.test(interior.slice(lastToken.index + 'savedTheme'.length));
      assert.ok(
        assignmentCount === 1 && lastIsReset,
        'M2 dark-init drift shape: src/App.tsx readTheme() catch interior must contain exactly one savedTheme assignment — the `savedTheme = null` reset as the last savedTheme token before the closing brace',
      );
    }
    const gapStart = appCatchMatch.index + appCatchMatch[0].length;
    const ifAt = appShapeMatch[0].slice(gapStart).search(/if\s*\(\s*savedTheme\s*\)/);
    assert.ok(ifAt >= 0, 'M2 dark-init drift shape: src/App.tsx readTheme() fall-through `if (savedTheme)` must follow the catch reset');
    const gap = appShapeMatch[0].slice(gapStart, gapStart + ifAt);
    // I-1 (gap): ban the savedTheme token altogether in the gap — plain
    // `=` was only one reassignment form (`??=`, `||=`, `&&=`, `+=`, …
    // evaded it). The `if (savedTheme)` test itself lies outside this slice.
    assert.ok(
      !/\bsavedTheme\b/.test(gap),
      'M2 dark-init drift shape: src/App.tsx readTheme() must not mention savedTheme between the catch reset and `if (savedTheme)` (any reassignment form defeats the media fall-through)',
    );
  }

  // Shape pin — inline copy (dist/index.html, from the prerendered inline
  // script): outer try { var savedTheme = null; inner try { getItem } catch
  // {} (empty); var isDark = savedTheme ? ... : window.matchMedia(...);
  // classList.toggle } catch {} — the inner try wraps ONLY the storage read
  // and the matchMedia ternary sits after/outside that inner try-catch, so
  // storage-throws still yields the OS-media result instead of falling into
  // the outer catch (unconditional light). Fail closed if not found.
  // Hygiene3: same lexical-trivia relaxation as the App copy (quote style
  // free with values exact, let|const|var, bare or bound catch); structural
  // requirements unchanged. Runs on the comment-stripped inline script.
  const inlineShape = new RegExp(
    `try\\s*\\{\\s*(?:var|let|const)\\s+savedTheme\\s*=\\s*null\\s*;\\s*try\\s*\\{\\s*savedTheme\\s*=\\s*localStorage\\.getItem\\(\\s*(['"\`])${escapeRegExp(inlineKey)}\\1\\s*\\)\\s*;\\s*\\}\\s*catch\\s*(?:\\([^)]*\\))?\\s*\\{\\s*\\}\\s*(?:var|let|const)\\s+isDark\\s*=\\s*savedTheme\\s*\\?\\s*savedTheme\\s*===\\s*(?:'true'|"true")\\s*:\\s*window\\.matchMedia\\(\\s*(['"\`])${escapeRegExp(inlineMedia)}\\2\\s*\\)\\.matches\\s*;\\s*document\\.documentElement\\.classList\\.toggle\\(\\s*(['"])dark\\3\\s*,\\s*isDark\\s*\\)\\s*;\\s*\\}\\s*catch\\s*(?:\\([^)]*\\))?\\s*\\{\\s*\\}`,
  );
  const inlineShapeMatch = inlineScript.match(inlineShape);
  assert.ok(
    inlineShapeMatch,
    'M2 dark-init drift shape: dist/index.html inline dark-init copy must keep the inner try around ONLY the getItem read (empty inner catch), with the matchMedia ternary after/outside that inner try-catch inside the outer try (storage-throws yields OS-media result, not outer-catch light)',
  );
  assertNoMatchMediaInStrings(inlineShapeMatch[0], 'dist/index.html inline dark-init copy');
  // Hygiene3 tightening: inner try/catch interiors contain no matchMedia(.
  {
    const innerTryMatch = /try\s*\{\s*savedTheme\s*=\s*localStorage\.getItem\([^}]*\}/.exec(inlineShapeMatch[0]);
    assert.ok(innerTryMatch, 'M2 dark-init drift shape: dist/index.html inline inner try around the getItem read must stay findable');
    assert.ok(
      !/matchMedia\s*\(/.test(innerTryMatch[0]),
      'M2 dark-init drift shape: dist/index.html inline inner try interior must contain no matchMedia( (media evaluation stays after/outside the inner guard)',
    );
    const innerCatchMatch = /catch\s*(?:\([^)]*\))?\s*\{\s*\}/.exec(inlineShapeMatch[0]);
    assert.ok(innerCatchMatch, 'M2 dark-init drift shape: dist/index.html inline empty inner catch must stay findable');
    assert.ok(
      !/matchMedia\s*\(/.test(innerCatchMatch[0]),
      'M2 dark-init drift shape: dist/index.html inline inner catch interior must contain no matchMedia(',
    );
  }
  console.log(`Verified M2 dark-init drift guard (src/App.tsx and inline script agree: storage key '${appKey}', media '${appMedia}'; try/catch shape pinned in both copies — getItem guarded, matchMedia fall-through after/outside inner catch).`);
}
