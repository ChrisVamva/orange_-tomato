import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';

const root = process.cwd();
const dist = join(root, 'dist');
const index = join(dist, 'index.html');
const siteOrigin = 'https://orange-tomato.com';

if (!existsSync(index)) {
  console.error('dist/index.html not found — run vite build first');
  process.exit(1);
}

const manifestPath = join(root, 'src', 'content', 'manifest.json');
if (!existsSync(manifestPath)) {
  console.error(`manifest not found: ${manifestPath}`);
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const articleSlugs = manifest.articles.map((article) => article.slug);
const topLevelRoutes = ['deep-dives', 'archive', 'search', 'tags', 'topics', 'about', 'method'];
const tagLabels = [...new Set(manifest.articles.flatMap((article) => article.tags))];

function tagSlug(tag) {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const routes = [
  '/',
  ...articleSlugs.map((slug) => `/articles/${slug}/`),
  ...topLevelRoutes.map((route) => `/${route}/`),
  ...tagLabels.map((tag) => `/tags/${tagSlug(tag)}/`),
];

// Topic-hub routes are derived from the approved hub data (src/content/topics.ts),
// mirroring how article routes derive from the manifest. Loaded via vite so the
// source of truth stays in one place.
function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const vite = await createServer({
  configFile: './vite.config.ts',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});

let renderedCount = 0;
try {
  const [{ RouteTree }, { resolveSeoMetadata, serializeSeoMetadata, POSTS_DESCRIPTION }, { TOPIC_HUBS }, { ARTICLES }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/seo/metadata.ts'),
    vite.ssrLoadModule('/src/content/topics.ts'),
    vite.ssrLoadModule('/src/content/articles.ts'),
  ]);
  routes.push(...TOPIC_HUBS.map((hub) => `/topics/${hub.slug}/`));
  routes.push('/about/disclosure/');

  // Rank-1 link-integrity gate (EVAL F1/T8): every live article carries a
  // hand-curated Keep reading block pointing at live articles, and every
  // live article is reachable by at least one inbound editorial link (a Keep
  // reading reference from another article, or a topic-hub spoke). Dead
  // entries render silently short, so validate here and refuse loudly.
  {
    const liveSlugs = new Set(articleSlugs);
    const retiredSlugs = new Set((manifest.retired ?? []).map((entry) => entry.slug));
    const problems = [];
    const inbound = new Map(articleSlugs.map((slug) => [slug, []]));
    for (const article of manifest.articles) {
      const block = article.keepReading ?? [];
      if (block.length === 0) {
        problems.push(`${article.slug}: has no keepReading block (rank-1 gate: every live article needs one)`);
        continue;
      }
      const seen = new Set();
      for (const { slug } of block) {
        if (slug === article.slug) problems.push(`${article.slug}: keepReading points at itself`);
        else if (!liveSlugs.has(slug)) problems.push(`${article.slug}: keepReading points at non-live slug "${slug}"${retiredSlugs.has(slug) ? ' (retired)' : ''}`);
        else if (seen.has(slug)) problems.push(`${article.slug}: keepReading repeats "${slug}"`);
        else inbound.get(slug).push(`keepReading:${article.slug}`);
        seen.add(slug);
      }
    }
    for (const hub of TOPIC_HUBS) {
      for (const spoke of hub.spokes) {
        if (!liveSlugs.has(spoke.slug)) problems.push(`hub ${hub.slug}: spoke "${spoke.slug}" is not a live article`);
        else inbound.get(spoke.slug).push(`hub:${hub.slug}`);
      }
    }
    for (const [slug, from] of inbound) {
      if (from.length === 0) problems.push(`${slug}: no inbound editorial link (no keepReading reference, no hub spoke)`);
    }
    if (problems.length > 0) {
      for (const problem of problems) console.error(`link-gate: ${problem}`);
      console.error(`link-gate: ${problems.length} problem(s) — refusing to prerender`);
      process.exit(1);
    }
  }
  const template = readFileSync(index, 'utf8');

  function renderRoute(pathname) {
    const markup = renderToString(createElement(
      MemoryRouter,
      { initialEntries: [pathname] },
      createElement(RouteTree),
    ));
    const metadata = serializeSeoMetadata(resolveSeoMetadata(pathname));
    const html = template.replace(
      /<!-- SEO metadata start -->[\s\S]*?<!-- SEO metadata end -->/,
      () => metadata,
    ).replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
    if (html === template || html.includes('SEO metadata start') || !html.includes(`id="root">${markup}</div>`)) {
      throw new Error(`failed to render route HTML for ${pathname}`);
    }
    return html;
  }

  for (const route of routes) {
    const relativeDirectory = route === '/' ? '' : route.replace(/^\/+|\/+$/g, '');
    const directory = join(dist, relativeDirectory);
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, 'index.html'), renderRoute(route));
    renderedCount += 1;
  }

  // Retired routes (Deep Dive absorption) retain their noindex redirect and replacement link.
  const retired = Array.isArray(manifest.retired) ? manifest.retired : [];
  for (const entry of retired) {
    if (!entry.slug || !entry.redirectTo) {
      console.error(`retired entry needs "slug" and "redirectTo": ${JSON.stringify(entry)}`);
      process.exitCode = 1;
      continue;
    }
    if (articleSlugs.includes(entry.slug)) {
      console.error(`retired slug "${entry.slug}" is still in manifest.articles — remove it there before retiring`);
      process.exitCode = 1;
      continue;
    }
    const dir = join(dist, 'articles', entry.slug);
    mkdirSync(dir, { recursive: true });
    const target = entry.redirectTo;
    const absoluteTarget = new URL(`${target.replace(/\/+$/, '')}/`, siteOrigin).href;
    const safeTarget = escapeHtml(target);
    const linkLabel = target.startsWith('/deep-dives')
      ? 'Browse the Deep Dives'
      : target.startsWith('/magazine/')
        ? 'Read the magazine issue'
        : 'Read the piece that replaces it';
    const description = 'This story is no longer published by Orange Tomato.';
    const metadata = serializeSeoMetadata({
      title: 'This story is no longer published | Orange Tomato',
      description,
      canonicalUrl: absoluteTarget,
      indexable: false,
      imageUrl: `${siteOrigin}/Logo/retro-sci-fi-tomato-thinkers-og.webp`,
    });
    const stub = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
${metadata}
    <meta http-equiv="refresh" content="0; url=${safeTarget}" />
  </head>
  <body>
    <p>This story has been retired from Orange Tomato. <a href="${safeTarget}">${linkLabel}</a>.</p>
  </body>
</html>
`;
    writeFileSync(join(dir, 'index.html'), stub);
  }

  // Removed sections: retain their static redirect stubs for old links.
  const removedSections = [
    {
      path: 'series',
      redirectTo: '/',
      note: 'The Series section has been removed from Orange Tomato.',
      linkLabel: 'Browse the latest posts',
    },
    {
      path: 'video-gallery',
      redirectTo: '/',
      note: 'The Video Gallery section has been removed from Orange Tomato.',
      linkLabel: 'Browse the latest posts',
    },
    {
      path: 'magazine/volume-1/issue',
      redirectTo: '/magazine/volume-1/',
      note: 'The Volume 1 issue has moved to the magazine home page.',
      linkLabel: 'Read the magazine issue',
    },
  ];
  let removedStubs = 0;
  for (const entry of removedSections) {
    if (topLevelRoutes.includes(entry.path)) continue;
    const dir = join(dist, entry.path);
    mkdirSync(dir, { recursive: true });
    const target = entry.redirectTo;
    const absoluteTarget = new URL(`${target.replace(/\/+$/, '')}/`, siteOrigin).href;
    const stub = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This section is no longer published | Orange Tomato</title>
    <meta name="robots" content="noindex,follow" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <link rel="canonical" href="${absoluteTarget}" />
  </head>
  <body>
    <p>${entry.note} <a href="${target}">${entry.linkLabel}</a>.</p>
  </body>
</html>
`;
    writeFileSync(join(dir, 'index.html'), stub);
    removedStubs += 1;
  }

  // Sitemap: indexable routes only, mirroring the route metadata policy
  // (articles, sections, and tag pages with at least two published articles).
  const tagCounts = new Map();
  for (const tag of tagLabels) {
    tagCounts.set(tag, manifest.articles.filter((article) => article.tags.includes(tag)).length);
  }
  const sitemapUrls = [
    { loc: `${siteOrigin}/` },
    ...manifest.articles.map((article) => ({
      loc: `${siteOrigin}/articles/${article.slug}/`,
      lastmod: article.updatedAt ?? article.publishedAt ?? article.date,
    })),
    ...['deep-dives', 'archive', 'tags', 'topics', 'about', 'method'].map((route) => ({ loc: `${siteOrigin}/${route}/` })),
    { loc: `${siteOrigin}/magazine/volume-1/` },
    { loc: `${siteOrigin}/about/disclosure/` },
    ...TOPIC_HUBS.map((hub) => ({ loc: `${siteOrigin}/topics/${hub.slug}/` })),
    ...tagLabels
      .filter((tag) => (tagCounts.get(tag) ?? 0) >= 2)
      .map((tag) => ({ loc: `${siteOrigin}/tags/${tagSlug(tag)}/` })),
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls
    .map(({ loc, lastmod }) =>
      `  <url>\n    <loc>${escapeHtml(loc)}</loc>${lastmod ? `\n    <lastmod>${escapeHtml(lastmod)}</lastmod>` : ''}\n  </url>`,
    )
    .join('\n')}\n</urlset>\n`;
  writeFileSync(join(dist, 'sitemap.xml'), sitemap);

  // RSS 2.0 feed (Q-COM4): every live article, newest first, generated from
  // the manifest — mirrors the sitemap path above.
  function escapeXml(value) {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }
  const rssDate = (article) => new Date(article.publishedAt ?? `${article.date}T00:00:00Z`).toUTCString();
  const rssItems = [...manifest.articles]
    .sort((a, b) => {
      const at = Date.parse(a.publishedAt ?? `${a.date}T00:00:00Z`);
      const bt = Date.parse(b.publishedAt ?? `${b.date}T00:00:00Z`);
      if (at !== bt) return bt - at;
      return a.title.localeCompare(b.title);
    })
    .map(
      (article) => `    <item>\n      <title>${escapeXml(article.title.replace(' | Orange Tomato', ''))}</title>\n      <link>${siteOrigin}/articles/${article.slug}/</link>\n      <guid>${siteOrigin}/articles/${article.slug}/</guid>\n      <description>${escapeXml(article.seoDescription ?? article.excerpt)}</description>\n      <pubDate>${rssDate(article)}</pubDate>\n    </item>`,
    )
    .join('\n');
  const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Orange Tomato</title>\n    <link>${siteOrigin}/</link>\n    <description>${escapeXml(POSTS_DESCRIPTION)}</description>\n    <language>en-us</language>\n    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${rssItems}\n  </channel>\n</rss>\n`;
  writeFileSync(join(dist, 'rss.xml'), rss);

  // llms.txt: deterministic public-URL index built from the manifest and
  // topic-hub data already in the build. Public links and existing summaries
  // only — no internal notes, local paths, or GEO promises.
  const oneLine = (value) => value.replace(/\s+/g, ' ').trim();
  const llmsEntry = (title, url, summary) => `- [${oneLine(title)}](${url})${summary ? `: ${oneLine(summary)}` : ''}`;
  const shortTitle = (title) => oneLine(title).replace(' | Orange Tomato', '');
  const deepDiveMeta = resolveSeoMetadata('/deep-dives/');
  const methodMeta = resolveSeoMetadata('/method/');
  const llms = [
    '# Orange Tomato',
    '',
    `> ${POSTS_DESCRIPTION}`,
    '',
    '## Articles',
    '',
    ...manifest.articles.map((article) =>
      llmsEntry(
        shortTitle(article.seoTitle ?? article.title),
        `${siteOrigin}/articles/${article.slug}/`,
        article.seoDescription ?? article.excerpt,
      ),
    ),
    '',
    '## Deep Dives',
    '',
    llmsEntry(shortTitle(deepDiveMeta.title), `${siteOrigin}/deep-dives/`, deepDiveMeta.description),
    ...manifest.articles
      .filter((article) => article.kind === 'deep-dive')
      .map((article) =>
        llmsEntry(
          shortTitle(article.seoTitle ?? article.title),
          `${siteOrigin}/articles/${article.slug}/`,
          article.seoDescription ?? article.excerpt,
        ),
      ),
    '',
    '## Topics',
    '',
    ...TOPIC_HUBS.map((hub) =>
      llmsEntry(hub.title, `${siteOrigin}/topics/${hub.slug}/`, hub.intro.split(/(?<=\.)\s+/)[0]),
    ),
    '',
    '## Method',
    '',
    llmsEntry(shortTitle(methodMeta.title), `${siteOrigin}/method/`, methodMeta.description),
    '',
  ].join('\n');
  writeFileSync(join(dist, 'llms.txt'), llms);

  // llms-full.txt: full public-text companion to llms.txt (Task 2.4).
  // Allowed content: public article Markdown bodies, canonical URLs, and
  // public Method/Deep Dives/topic links only. Excluded: frontmatter
  // (rejected upstream by the articles.ts build-time invariant), internal
  // approval notes, drafts, private data, non-public run records.
  // Deterministic: manifest order, CRLF normalized to LF, BOM stripped, no
  // timestamps — the same bytes for the same source tree.
  const bodyBySlug = new Map(ARTICLES.map((entry) => [entry.meta.slug, entry.content]));
  const normalizeBody = (value) => value.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();
  const llmsFull = [
    '# Orange Tomato',
    '',
    `> ${POSTS_DESCRIPTION} This file is the full public-text companion to llms.txt: every live article in full, plus the public index links.`,
    '',
    '## Articles',
    '',
    ...manifest.articles.flatMap((article) => {
      const body = bodyBySlug.get(article.slug);
      if (body === undefined) {
        throw new Error(`llms-full.txt: no public body for slug "${article.slug}" — refusing to emit a partial file`);
      }
      return [
        `### ${shortTitle(article.seoTitle ?? article.title)}`,
        '',
        `${siteOrigin}/articles/${article.slug}/`,
        '',
        normalizeBody(body),
        '',
      ];
    }),
    '## Deep Dives',
    '',
    llmsEntry(shortTitle(deepDiveMeta.title), `${siteOrigin}/deep-dives/`, deepDiveMeta.description),
    ...manifest.articles
      .filter((article) => article.kind === 'deep-dive')
      .map((article) =>
        llmsEntry(
          shortTitle(article.seoTitle ?? article.title),
          `${siteOrigin}/articles/${article.slug}/`,
          article.seoDescription ?? article.excerpt,
        ),
      ),
    '',
    '## Topics',
    '',
    ...TOPIC_HUBS.map((hub) =>
      llmsEntry(hub.title, `${siteOrigin}/topics/${hub.slug}/`, hub.intro.split(/(?<=\.)\s+/)[0]),
    ),
    '',
    '## Method',
    '',
    llmsEntry(shortTitle(methodMeta.title), `${siteOrigin}/method/`, methodMeta.description),
    '',
  ].join('\n');
  writeFileSync(join(dist, 'llms-full.txt'), llmsFull);

  writeFileSync(join(dist, '404.html'), renderRoute('/not-a-route/'));
  console.log(
    `Prerendered ${renderedCount} route pages, ${retired.length} retired-route stubs, ` +
      `${removedStubs} removed-section stubs, a noindex 404 page, an RSS feed (${manifest.articles.length} items), and llms-full.txt`,
  );
} finally {
  await vite.close();
}


