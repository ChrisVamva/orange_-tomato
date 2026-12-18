import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: './vite.config.ts',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});
const articles = await vite.ssrLoadModule('/src/content/articles.ts');
const dimensions = await vite.ssrLoadModule('/src/content/imageDimensions.ts');
const { SHARE_IMAGES } = await vite.ssrLoadModule('/src/seo/metadata.ts');
let cardModule = {};
let cardLoadError;
try {
  cardModule = await vite.ssrLoadModule('/src/components/PostCard.tsx');
} catch (error) {
  cardLoadError = error;
}
const { PostCard } = cardModule;

after(async () => {
  await vite.close();
});

const expected = {
  // Former diagram-cover slugs (Task 6 removed the live diagram component):
  // PostCard must now render the registered poster <img> for each of them.
  'recursive-flint-laptop-coding-model': { poster: true },
  'deepseek-deepinfer-open-source': { poster: true },
  'openai-aurora-image-models': { poster: true },
  'rsia-agent-training-free-improvement': { poster: true },
};

function render(entry, index, isDarkMode = false) {
  assert.equal(
    typeof PostCard,
    'function',
    cardLoadError ? `PostCard module is unavailable: ${cardLoadError.message}` : 'PostCard is not implemented',
  );
  return renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(PostCard, { entry, index, isDarkMode })),
  );
}

test('former diagram-cover cards render the registered poster path', () => {
  for (const slug of Object.keys(expected)) {
    const entry = articles.ARTICLES.find((item) => item.meta.slug === slug);
    assert.ok(entry, `article entry exists for ${slug}`);
    const cover = articles.POST_COVERS[slug];
    assert.equal(typeof cover, 'string', `POST_COVERS entry exists for ${slug}`);
    const html = render(entry, 1);
    const img = html.match(/<img\b[^>]*>/)?.[0];
    assert.ok(img, `poster <img> renders for ${slug}`);
    assert.match(img, new RegExp(cover.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `img src is the registered poster for ${slug}`);
    assert.match(img, /class="[^"]*aspect-\[21\/10\]/, `poster carries aspect-[21/10] for ${slug}`);
    assert.doesNotMatch(html, /role="img"/, `no live diagram span renders for ${slug}`);
    const textContainer = html.match(/<div class="([^"]*flex flex-col flex-1[^"]*)"/)?.[1] ?? '';
    assert.match(textContainer, /\bp-4\b/, `text container carries p-4 for ${slug}`);
    const excerpt = html.match(/<p class="([^"]*mt-2 text-sm[^"]*)"/)?.[1] ?? '';
    assert.match(excerpt, /line-clamp-3/, `excerpt carries line-clamp-3 for ${slug}`);
    assert.match(excerpt, /min-h-\[4\.5em\]/, `excerpt carries min-h-[4.5em] for ${slug}`);
  }
});

test('only the first card gets high fetch priority and cards at index three are lazy', () => {
  const entry = articles.ARTICLES.find((item) => item.meta.slug === '2026-model-releases-year-end');
  assert.ok(entry);
  const firstImage = render(entry, 0).match(/<img\b[^>]*>/)?.[0] ?? '';
  assert.match(firstImage, /fetchPriority="high"|fetchpriority="high"/);
  const laterImage = render(entry, 3).match(/<img\b[^>]*>/)?.[0] ?? '';
  assert.match(laterImage, /loading="lazy"/);
  assert.doesNotMatch(laterImage, /fetchPriority="high"|fetchpriority="high"/);
});

test('card surface and text styles follow the user-controlled theme state', () => {
  const entry = articles.ARTICLES.find((item) => item.meta.slug === 'recursive-flint-laptop-coding-model');
  assert.ok(entry);
  const light = render(entry, 1, false);
  const dark = render(entry, 1, true);
  const articleClasses = (html) => html.match(/<article class=\"([^\"]+)\"/)?.[1].split(' ') ?? [];
  const lightClasses = articleClasses(light);
  const darkClasses = articleClasses(dark);
  assert.ok(lightClasses.includes('bg-white') && lightClasses.includes('border-black'));
  assert.ok(darkClasses.includes('bg-black') && darkClasses.includes('border-orange-500'));
  const titleClasses = dark.match(/<h2[^>]*>\s*<a[^>]*class=\"([^\"]+)\"/)?.[1].split(' ') ?? [];
  assert.ok(titleClasses.includes('text-white'));
});

test('an unmapped future post stays text-only and preserves its card information', () => {
  const entry = {
    meta: {
      slug: 'future-unmapped-post',
      title: 'A Future Post | Orange Tomato',
      date: '2026-11-01',
      excerpt: 'A useful future-post excerpt.',
      tags: ['Research', 'Model safety'],
    },
    content: 'Example article content.',
    readTimeMinutes: 7,
  };
  const html = render(entry, 4, true);
  assert.doesNotMatch(html, /<img\b/);
  assert.match(html, /A Future Post/);
  assert.doesNotMatch(html, /A Future Post \| Orange Tomato/);
  assert.match(html, /A useful future-post excerpt\./);
  assert.match(html, /Research/);
  assert.match(html, /Model safety/);
  assert.match(html, /November 1, 2026/);
  assert.match(html, /7 min read/);
  assert.match(html, /Read story/);
  assert.match(html, /href="\/articles\/future-unmapped-post"/);
  assert.match(html, /href="\/tags\/research"/);
  assert.match(html, /href="\/tags\/model-safety"/);
});

// --- Task 4 guard (Q9/Q10/Q11=B): poster ratio, tight text box, registration completeness ---

test('non-featured standard card renders the 21:10 poster cover and the tight text box', () => {
  const entry = articles.ARTICLES.find((item) => item.meta.slug === '2026-model-releases-year-end');
  assert.ok(entry, 'year-end entry exists');
  // Every card is poster-only after Task 6, so the raster branch renders the <img>.
  const html = render(entry, 1, false);
  const img = html.match(/<img\b[^>]*>/)?.[0] ?? '';
  assert.ok(img, 'raster cover img renders');
  assert.match(img, /class="[^"]*aspect-\[21\/10\]/, 'cover img carries aspect-[21/10] (Q9=A)');
  assert.doesNotMatch(img, /aspect-\[16\/10\]/, 'no 16:10 cover class remains (Q9=A)');
  const textContainer = html.match(/<div class="([^"]*flex flex-col flex-1[^"]*)"/)?.[1] ?? '';
  assert.match(textContainer, /\bp-4\b/, 'text container carries p-4 (Q10=A)');
  assert.doesNotMatch(textContainer, /\bp-6\b/, 'text container no longer carries p-6 (Q10=A)');
  const excerpt = html.match(/<p class="([^"]*mt-2 text-sm[^"]*)"/)?.[1] ?? '';
  assert.ok(excerpt, 'excerpt paragraph renders');
  assert.match(excerpt, /line-clamp-3/, 'excerpt carries line-clamp-3 (Q10=A)');
  assert.match(excerpt, /min-h-\[4\.5em\]/, 'excerpt carries min-h-[4.5em] (Q10=A)');
  assert.doesNotMatch(excerpt, /line-clamp-4|min-h-\[6\.5em\]/, 'excerpt no longer carries the 6.5em/4-line floor (Q10=A)');
  assert.match(html, /mt-auto pt-3/, 'footer carries mt-auto pt-3 (Q10=A)');
});

test('every POST_COVERS slug is fully registered: dims, alt, SHARE_IMAGES og, and files on disk', () => {
  const rungs = [480, 800, 1200];
  const covers = Object.entries(articles.POST_COVERS);
  assert.ok(covers.length > 0, 'POST_COVERS is populated');
  for (const [slug, coverPath] of covers) {
    const dims = dimensions.POST_COVER_DIMS[slug];
    assert.ok(dims && Number.isFinite(dims.width) && Number.isFinite(dims.height), `${slug}: POST_COVER_DIMS entry`);
    const alt = articles.POST_COVER_ALT[slug];
    assert.equal(typeof alt, 'string', `${slug}: POST_COVER_ALT entry`);
    assert.ok(alt.trim().length > 0, `${slug}: POST_COVER_ALT is non-empty`);
    const ogPath = SHARE_IMAGES[slug];
    assert.equal(typeof ogPath, 'string', `${slug}: SHARE_IMAGES og entry in src/seo/metadata.ts`);
    // Cover master on disk.
    const coverFile = join(process.cwd(), 'public', coverPath.replace(/^\//, ''));
    assert.ok(existsSync(coverFile), `${slug}: cover file exists under public/ (${coverPath})`);
    // The og entry's file on disk.
    const ogFile = join(process.cwd(), 'public', ogPath.replace(/^\//, ''));
    assert.ok(existsSync(ogFile), `${slug}: og file exists under public/ (${ogPath})`);
    // Responsive derivatives the srcset relies on: every rung strictly below
    // native width (mirrors responsiveSrcset's w < nativeWidth filter).
    const stem = coverPath.replace(/\.webp$/, '');
    for (const rung of rungs.filter((w) => w < dims.width)) {
      const derivative = `${stem}-${rung}w.webp`;
      const derivativeFile = join(process.cwd(), 'public', derivative.replace(/^\//, ''));
      assert.ok(existsSync(derivativeFile), `${slug}: srcset derivative exists under public/ (${derivative})`);
    }
    // Dark rungs mirror the light rule: responsiveSrcset derives them from
    // whichever path is active, so a registered dark cover needs its own
    // -480w/-800w/-1200w derivatives or dark mode 404s.
    const darkPath = articles.POST_COVER_DARK[slug];
    if (darkPath) {
      assert.match(darkPath, /\.webp$/, `${slug}: POST_COVER_DARK entry must be .webp`);
      const darkStem = darkPath.replace(/\.webp$/, '');
      for (const rung of rungs.filter((w) => w < dims.width)) {
        const darkDerivative = `${darkStem}-${rung}w.webp`;
        const darkFile = join(process.cwd(), 'public', darkDerivative.replace(/^\//, ''));
        assert.ok(existsSync(darkFile), `${slug}: dark srcset derivative exists under public/ (${darkDerivative})`);
      }
    }
  }
});
