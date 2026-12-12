import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: './vite.config.ts',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});
const metadataModule = await vite.ssrLoadModule('/src/seo/metadata.ts').catch((error) => {
  if (error.code === 'ERR_LOAD_URL') return undefined;
  throw error;
});
const { getTags, tagSlug, getArticle, AUTHOR_NAME } = await vite.ssrLoadModule('/src/content/articles.ts');
const startHereModule = await vite.ssrLoadModule('/src/content/start-here.ts').catch((error) => {
  if (error.code === 'ERR_LOAD_URL') return undefined;
  throw error;
});

after(async () => {
  await vite.close();
});

function getResolver() {
  assert.equal(typeof metadataModule?.resolveSeoMetadata, 'function', 'resolveSeoMetadata is not implemented');
  return metadataModule.resolveSeoMetadata;
}

// Live slug: 'ai-yield-cost-per-verified-outcome' (manifest.json:96-102, published 2026-11-30)
// — earliest SHARE_IMAGES-backed article still in the manifest; the retired
// 'october-2026-model-releases' slug no longer resolves via getArticle.
const ARTICLE_SLUG = 'ai-yield-cost-per-verified-outcome';

test('articleMetadataUsesManifest', () => {
  const entry = getArticle(ARTICLE_SLUG);
  assert.ok(entry, `getArticle(${ARTICLE_SLUG}) should resolve a live manifest entry`);
  const meta = entry.meta;
  const metadata = getResolver()(`/articles/${ARTICLE_SLUG}`);

  // Raw-field precedence guards (metadata.ts:149-150): seo fields must be
  // present and differ from fallbacks, so the ?? selection above is exercised.
  assert.ok(meta.seoTitle, 'seoTitle must be present for ?? precedence to be exercised');
  assert.notEqual(meta.seoTitle, meta.title);
  assert.ok(meta.seoDescription, 'seoDescription must be present for ?? precedence to be exercised');
  assert.notEqual(meta.seoDescription, meta.excerpt);
  // metadata.ts:149-150 — title = seoTitle ?? title; description = seoDescription ?? excerpt.
  assert.equal(metadata.title, meta.seoTitle ?? meta.title);
  assert.equal(metadata.description, meta.seoDescription ?? meta.excerpt);
  // metadata.ts:15,52-59,71 — canonicalPath + absoluteUrl against SITE_ORIGIN.
  assert.equal(metadata.canonicalUrl, `https://orange-tomato.com/articles/${ARTICLE_SLUG}/`);
  assert.equal(metadata.indexable, true);
  // metadata.ts og chain — DIAGRAM_COVERS[slug].ogImage wins (Task 7 package 4,
  // 2026-12-12 exact approval), absolutised against SITE_ORIGIN. The retained
  // -share.webp asset stays on disk but no longer serves as og for this slug.
  assert.equal(
    metadata.imageUrl,
    'https://orange-tomato.com/images/artwork/ai-yield-cost-per-verified-outcome-diagram-cover-og.webp',
  );
});

test('canonicalsUseHttpsApexAndIgnoreQueryAndHash', () => {
  const metadata = getResolver()('/about?utm_source=newsletter#team');

  assert.equal(metadata.canonicalUrl, 'https://orange-tomato.com/about/');
  assert.equal(metadata.canonicalUrl.startsWith('https://'), true);
  assert.equal(metadata.canonicalUrl.includes('?'), false);
  assert.equal(metadata.canonicalUrl.includes('#'), false);
});

test('searchAndUnknownRoutesAreNoindex', () => {
  assert.equal(getResolver()('/search').indexable, false);
  assert.equal(getResolver()('/search').description.length > 0, true);
  assert.equal(getResolver()('/not-a-route').indexable, false);
  assert.equal(getResolver()('/not-a-route').canonicalUrl, 'https://orange-tomato.com/not-a-route/');
  assert.equal(getResolver()('/articles/missing').title, 'Article not found | Orange Tomato');
  assert.equal(getResolver()('/articles/missing').indexable, false);
});

test('articleMetadataIncludesJsonLd', () => {
  const entry = getArticle(ARTICLE_SLUG);
  assert.ok(entry, `getArticle(${ARTICLE_SLUG}) should resolve a live manifest entry`);
  const meta = entry.meta;
  const expectedTitle = meta.seoTitle ?? meta.title;
  const expectedDescription = meta.seoDescription ?? meta.excerpt;
  const expectedCanonical = `https://orange-tomato.com/articles/${ARTICLE_SLUG}/`;
  const metadata = getResolver()(`/articles/${ARTICLE_SLUG}`);

  assert.ok(metadata.jsonLd, 'article metadata should include jsonLd');
  // metadata.ts:121-132 (buildArticleJsonLd), fed at :154-160.
  assert.equal(metadata.jsonLd['@context'], 'https://schema.org');
  assert.equal(metadata.jsonLd['@type'], 'Article');
  assert.equal(metadata.jsonLd.headline, expectedTitle);
  assert.equal(metadata.jsonLd.description, expectedDescription);
  assert.equal(metadata.jsonLd.image, metadata.imageUrl);
  // Raw-field precedence guard (metadata.ts:159): publishedAt must be
  // present and differ from date, so the ?? selection below is exercised.
  assert.ok(meta.publishedAt, 'publishedAt must be present for ?? precedence to be exercised');
  assert.notEqual(meta.publishedAt, meta.date);
  assert.equal(metadata.jsonLd.datePublished, meta.publishedAt ?? meta.date);
  // Identity pin: AUTHOR_NAME (articles.ts:35) must stay the literal 'Chris Vam'.
  assert.equal(AUTHOR_NAME, 'Chris Vam');
  assert.equal(metadata.jsonLd.author.name, AUTHOR_NAME);
  assert.equal(metadata.jsonLd.mainEntityOfPage['@id'], expectedCanonical);
  assert.equal(metadata.jsonLd.url, expectedCanonical);
  assert.equal(metadata.jsonLd.publisher.name, 'Orange Tomato');
});

test('nonArticleJsonLdMatchesIntent', () => {
  // '/' deliberately carries the site graph: metadata.ts:139-143 spreads
  // buildHomepageJsonLd() (:91-108) over the homepage metadata.
  const homeJsonLd = getResolver()('/').jsonLd;
  assert.ok(homeJsonLd, 'homepage metadata should include the site JSON-LD graph');
  assert.equal(homeJsonLd['@context'], 'https://schema.org');
  assert.deepEqual(
    homeJsonLd['@graph'].map((node) => node['@type']),
    ['WebSite', 'Organization'],
  );
  const [webSite, organization] = homeJsonLd['@graph'];
  assert.equal(webSite.name, 'Orange Tomato');
  assert.equal(webSite.url, 'https://orange-tomato.com');
  assert.equal(organization.name, 'Orange Tomato');
  assert.equal(organization.url, 'https://orange-tomato.com');
  assert.deepEqual(organization.sameAs, ['https://x.com/infosted']);
  // '/about' (metadata.ts:198-200) and '/search' (:169-171) return plain
  // metadata(...) with no jsonLd (:61-75) — still undefined.
  assert.equal(getResolver()('/about').jsonLd, undefined);
  assert.equal(getResolver()('/search').jsonLd, undefined);
});

test('tagIndexabilityUsesTwoArticleThreshold', () => {
  const tags = getTags();
  const multiArticleTag = tags.find(({ tag }) => tag === 'evaluation');

  assert.ok(multiArticleTag);
  assert.ok((multiArticleTag.count ?? 0) >= 2);
  assert.equal(getResolver()(`/tags/${tagSlug(multiArticleTag.tag)}`).indexable, true);
  // 'failures/reliability' retired with its only article: a zero-count tag page is noindex.
  assert.equal(getResolver()('/tags/failures-reliability').indexable, false);
});

test('subscribeRouteMetadata', () => {
  const m = getResolver()('/subscribe');
  assert.equal(m.title, 'Subscribe | Orange Tomato');
  assert.equal(m.canonicalUrl, 'https://orange-tomato.com/subscribe/');
  assert.equal(m.indexable, true);
  assert.match(m.description, /by email/);
  assert.equal(m.jsonLd, undefined);
});

test('startHereRouteMetadata', () => {
  assert.equal(typeof startHereModule?.START_HERE_INTRO, 'string', 'START_HERE_INTRO is not implemented');
  const m = getResolver()('/start-here');
  assert.equal(m.title, 'Start here | Orange Tomato');
  assert.equal(m.canonicalUrl, 'https://orange-tomato.com/start-here/');
  assert.equal(m.indexable, true);
  assert.equal(m.description, startHereModule.START_HERE_INTRO);
  assert.ok(m.description.startsWith("I'm Chris. I report on AI tools and agentic systems"));
  assert.equal(m.jsonLd, undefined);
});

test('metadataAttributesAreEscaped', () => {
  assert.equal(typeof metadataModule?.serializeSeoMetadata, 'function', 'serializeSeoMetadata is not implemented');
  const html = metadataModule.serializeSeoMetadata({
    title: 'A "quoted" & <story>',
    description: `Fish & Chips "special" <today>—it's ready`,
    canonicalUrl: 'https://orange-tomato.com/story/?a=1&b="two"',
    indexable: true,
    imageUrl: 'https://orange-tomato.com/image.jpg?caption="bright"&crop=1',
  });

  assert.match(html, /<title>A &quot;quoted&quot; &amp; &lt;story&gt;<\/title>/);
  assert.match(html, /content="Fish &amp; Chips &quot;special&quot; &lt;today&gt;—it&#39;s ready"/);
  assert.match(html, /href="https:\/\/orange-tomato\.com\/story\/\?a=1&amp;b=&quot;two&quot;"/);
  assert.match(html, /content="https:\/\/orange-tomato\.com\/image\.jpg\?caption=&quot;bright&quot;&amp;crop=1"/);
});

test('serializeEmitsJsonLdScriptWithSafeEscaping', () => {
  const html = metadataModule.serializeSeoMetadata({
    title: 'Sample',
    description: 'Desc',
    canonicalUrl: 'https://orange-tomato.com/articles/sample/',
    indexable: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'A </script> & story',
      author: { '@type': 'Person', name: 'Chris Vam' },
    },
  });

  assert.match(html, /<script type="application\/ld\+json" data-ot-jsonld>/);
  assert.match(html, /headline":"A \\u003c\/script\\u003e \\u0026 story"/);
  assert.doesNotMatch(html, /<\/script> & story/);
});

test('serializeOmitsJsonLdWhenAbsent', () => {
  const html = metadataModule.serializeSeoMetadata({
    title: 'Plain',
    description: 'Desc',
    canonicalUrl: 'https://orange-tomato.com/',
    indexable: true,
  });

  assert.doesNotMatch(html, /application\/ld\+json/);
});
