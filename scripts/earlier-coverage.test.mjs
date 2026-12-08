import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

// Task 2.1 Step 1 (TDD): the EarlierCoverage component does not exist yet,
// so this file must FAIL (module unavailable / not implemented) until the
// component lands.
const vite = await createServer({
  configFile: './vite.config.ts',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});
let coverageModule = {};
let coverageLoadError;
try {
  coverageModule = await vite.ssrLoadModule('/src/components/EarlierCoverage.tsx');
} catch (error) {
  coverageLoadError = error;
}
const { EarlierCoverage } = coverageModule;

after(async () => {
  await vite.close();
});

function render(events) {
  assert.equal(
    typeof EarlierCoverage,
    'function',
    coverageLoadError
      ? `EarlierCoverage module is unavailable: ${coverageLoadError.message}`
      : 'EarlierCoverage is not implemented',
  );
  return renderToStaticMarkup(createElement(EarlierCoverage, { events }));
}

test('an empty event list renders nothing', () => {
  assert.equal(render([]), '', 'empty list renders no component');
});

test('a populated list displays oldest-first, preserving source order for same-day events', () => {
  const events = [
    { date: '2026-11-23', label: 'Later update' },
    { date: '2026-10-26', label: 'October roundup', href: '/articles/october-2026-model-releases/' },
    { date: '2026-10-26', label: 'Same-day note' },
  ];
  const html = render(events);
  const roundupAt = html.indexOf('October roundup');
  const noteAt = html.indexOf('Same-day note');
  const laterAt = html.indexOf('Later update');
  assert.ok(roundupAt !== -1 && noteAt !== -1 && laterAt !== -1, 'all events render');
  assert.ok(roundupAt < noteAt, 'same-day events keep source order');
  assert.ok(noteAt < laterAt, 'older dates display first');
});

test('a populated list exposes a canonical internal link', () => {
  const html = render([
    { date: '2026-10-26', label: 'October roundup', href: '/articles/october-2026-model-releases/' },
  ]);
  assert.match(
    html,
    /<a[^>]*href="\/articles\/october-2026-model-releases\/"[^>]*>October roundup<\/a>/,
    'internal href renders as a canonical root-relative link',
  );
});

test('events without an href render as text, not a link', () => {
  const html = render([{ date: '2026-11-22', label: 'A noted correction' }]);
  assert.match(html, /A noted correction/, 'label renders');
  assert.doesNotMatch(html, /<a\b/, 'no link without an href');
});

test('event dates render as human-readable text on a machine-readable time element', () => {
  const html = render([{ date: '2026-10-26', label: 'October roundup' }]);
  assert.match(html, /<time[^>]*dateTime="2026-10-26"[^>]*>/, 'machine-readable date');
  assert.match(html, /October 26, 2026/, 'human-readable date');
});
