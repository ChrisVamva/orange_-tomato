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
const { getTags, tagSlug } = await vite.ssrLoadModule('/src/content/articles.ts');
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

test('articleMetadataUsesManifest', () => {
  const metadata = getResolver()('/articles/october-2026-model-releases');

  assert.equal(metadata.title, 'October 2026 AI Models: 13 Launches Reviewed | Orange Tomato');
  assert.equal(
    metadata.description,
    'Thirteen AI model launches in 26 days. What October 2026 releases actually established — and the checklist for what you can verify a month on.',
  );
  assert.equal(metadata.canonicalUrl, 'https://orange-tomato.com/articles/october-2026-model-releases/');
  assert.equal(metadata.indexable, true);
  assert.equal(
    metadata.imageUrl,
    'https://orange-tomato.com/images/artwork/october-2026-model-releases-share.webp',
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
  const metadata = getResolver()('/articles/october-2026-model-releases');

  assert.ok(metadata.jsonLd, 'article metadata should include jsonLd');
  assert.equal(metadata.jsonLd['@type'], 'Article');
  assert.equal(metadata.jsonLd.headline, 'October 2026 AI Models: 13 Launches Reviewed | Orange Tomato');
  assert.equal(metadata.jsonLd.author.name, 'Chris Vam');
  assert.equal(metadata.jsonLd.datePublished, '2026-10-28T18:35:04Z');
  assert.equal(
    metadata.jsonLd.mainEntityOfPage['@id'],
    'https://orange-tomato.com/articles/october-2026-model-releases/',
  );
  assert.equal(metadata.jsonLd.url, 'https://orange-tomato.com/articles/october-2026-model-releases/');
  assert.equal(metadata.jsonLd.publisher.name, 'Orange Tomato');
});

test('nonArticleRoutesHaveNoJsonLd', () => {
  assert.equal(getResolver()('/').jsonLd, undefined);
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
