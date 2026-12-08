import assert from 'node:assert/strict';
import { createServer } from 'vite';

// Task 1.2 Step 1 (TDD): section-anchor helpers do not exist yet, so this
// file must FAIL (ERR_MODULE_NOT_FOUND / missing export) until Step 3 lands.
const vite = await createServer({
  configFile: './vite.config.ts',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});

try {
  const { getArticleSections, shouldShowReadingProgress } = await vite.ssrLoadModule(
    '/src/content/articleSections.ts',
  );

  // Normal H2 headings: stable ids, 1-based source lines, order preserved.
  // The H1 title is not a section.
  assert.deepEqual(
    getArticleSections('# Title\n\nIntro.\n\n## First Section\n\nBody.\n\n## Second Section\n\nMore.\n'),
    [
      { id: 'first-section', title: 'First Section', sourceLine: 5 },
      { id: 'second-section', title: 'Second Section', sourceLine: 9 },
    ],
    'normal h2 headings',
  );

  // Duplicate headings: first keeps the bare slug, later ones get -2, -3.
  assert.deepEqual(
    getArticleSections('## Duplicate\n\nA.\n\n## Duplicate\n\nB.\n\n## Duplicate\n\nC.\n').map(
      (section) => section.id,
    ),
    ['duplicate', 'duplicate-2', 'duplicate-3'],
    'duplicate headings stay unique',
  );

  // Duplicate source lines are still reported per occurrence.
  assert.deepEqual(
    getArticleSections('## Repeat\n\nA.\n\n## Repeat\n\nB.\n').map((section) => section.sourceLine),
    [1, 5],
    'duplicate source lines',
  );

  // Punctuation-only headings: no empty ids, still unique and stable.
  {
    const sections = getArticleSections('## !!!\n\nA.\n\n## ???\n\nB.\n');
    assert.ok(sections.every((section) => section.id.length > 0), 'no empty ids');
    assert.equal(new Set(sections.map((section) => section.id)).size, 2, 'fallback ids unique');
    assert.deepEqual(
      getArticleSections('## !!!\n\nA.\n\n## ???\n\nB.\n').map((section) => section.id),
      sections.map((section) => section.id),
      'fallback ids deterministic',
    );
  }

  // Non-ASCII text: deterministic, non-empty, unique; order preserved.
  {
    const sections = getArticleSections('## Café Prices ×2\n\nA.\n\n## État, déjà vu?\n\nB.\n');
    assert.equal(sections.length, 2, 'non-ascii headings extracted');
    assert.ok(sections.every((section) => section.id.length > 0), 'non-ascii ids non-empty');
    assert.equal(new Set(sections.map((section) => section.id)).size, 2, 'non-ascii ids unique');
    assert.deepEqual(
      sections.map((section) => section.title),
      ['Café Prices ×2', 'État, déjà vu?'],
      'titles keep original text',
    );
  }

  // Inline Markdown in headings resolves to plain visible text.
  assert.deepEqual(
    getArticleSections('## The **bold** `code` move\n').map((section) => section.title),
    ['The bold code move'],
    'inline formatting stripped from titles',
  );

  // H3+ headings and fenced code blocks are not sections.
  assert.deepEqual(
    getArticleSections('## Keep\n\n```md\n## Not a section\n```\n\n### Also not one\n'),
    [{ id: 'keep', title: 'Keep', sourceLine: 1 }],
    'only h2 outside fences',
  );

  // The corpus files use CRLF line endings; ids must match either way.
  assert.deepEqual(
    getArticleSections('# Title\r\n\r\n## First Section\r\n\r\n## Second Section\r\n'),
    [
      { id: 'first-section', title: 'First Section', sourceLine: 3 },
      { id: 'second-section', title: 'Second Section', sourceLine: 5 },
    ],
    'crlf headings',
  );

  // Reading-progress threshold: hidden below 8 minutes, shown at 8+.
  assert.equal(shouldShowReadingProgress(7), false, 'no progress at 7 minutes');
  assert.equal(shouldShowReadingProgress(7.9), false, 'no progress below 8 minutes');
  assert.equal(shouldShowReadingProgress(8), true, 'progress at 8 minutes');
  assert.equal(shouldShowReadingProgress(13), true, 'progress above 8 minutes');

  // Task 2.3 Step 2 (TDD): inline-subscribe insertion policy does not exist
  // yet, so this block must FAIL (missing export) until Step 4 lands.
  const { getInlineSubscribeSourceLine } = await vite.ssrLoadModule(
    '/src/content/articleSections.ts',
  );

  // No insertion below 8 minutes, even with sections present.
  const fourSections = getArticleSections(
    '## One\n\nA.\n\n## Two\n\nB.\n\n## Three\n\nC.\n\n## Four\n\nD.\n',
  );
  assert.equal(fourSections.length, 4, 'four-section fixture');
  assert.equal(
    getInlineSubscribeSourceLine(fourSections, 7),
    null,
    'no inline subscribe at 7 minutes',
  );

  // Exactly one midpoint insertion at 8 minutes or longer: the single
  // returned source line is the middle section's line.
  const inlineLine = getInlineSubscribeSourceLine(fourSections, 8);
  assert.equal(typeof inlineLine, 'number', 'one insertion line at 8 minutes');
  assert.equal(
    inlineLine,
    fourSections[Math.floor(fourSections.length / 2)].sourceLine,
    'insertion at the midpoint section',
  );
  assert.equal(
    getInlineSubscribeSourceLine(fourSections, 13),
    inlineLine,
    'same midpoint above 8 minutes',
  );

  // One section at 8+ minutes: the single insertion lands on that section.
  const oneSection = getArticleSections('## Only\n\nA.\n');
  assert.equal(
    getInlineSubscribeSourceLine(oneSection, 8),
    oneSection[0].sourceLine,
    'single section insertion',
  );

  // No sections at 8+ minutes: nowhere to anchor, no insertion.
  assert.equal(
    getInlineSubscribeSourceLine([], 13),
    null,
    'no inline subscribe without sections',
  );

  console.log('article-sections fixtures: all assertions passed');
} finally {
  await vite.close();
}
