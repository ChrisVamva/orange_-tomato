import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const registryPath = join(root, 'src/content/diagramCovers.ts');
const source = readFileSync(registryPath, 'utf8');

const PILOT_SLUG = 'looped-transformers-inkling2';
const YEAR_END_SLUG = '2026-model-releases-year-end';

// Year-end cover slot stays an image forever (approved design): never in the registry.
assert.equal(source.includes(`'${YEAR_END_SLUG}':`), false, 'year-end slug absent from registry');
assert.equal(source.includes(`"${YEAR_END_SLUG}":`), false, 'year-end slug absent from registry (double quotes)');

// Pilot entry present; extract its block for stat checks.
const pilotStart = source.indexOf(`'${PILOT_SLUG}':`);
assert.notEqual(pilotStart, -1, 'pilot entry present in registry');
const block = source.slice(pilotStart, source.indexOf('\n};', pilotStart));

// 1-3 stats per entry (cover tier density cap).
const statCount = (block.match(/value:/g) ?? []).length;
assert.ok(statCount >= 1 && statCount <= 3, `pilot stats count ${statCount} within 1-3`);

// Pilot stat values match the quote-locked inputs (Task 1 fixture values).
for (const expected of ['+38%', '24 → ~48', '152K', '110K', '~20GB', '32GB']) {
  assert.ok(block.includes(expected), `pilot block contains quote-locked value ${expected}`);
}

// Quarantined figure never appears in a diagram cover.
assert.equal(block.includes('79.2'), false, 'quarantined 79.2% absent from pilot cover');

// og derivative exists under public/images/artwork/.
const ogMatch = block.match(/ogImage:\s*'([^']+)'/);
assert.ok(ogMatch, 'pilot entry declares ogImage');
assert.ok(ogMatch[1].startsWith('/images/artwork/'), 'ogImage under /images/artwork/');
assert.ok(existsSync(join(root, 'public', ogMatch[1])), `og file exists: ${ogMatch[1]}`);

// Alt text present and non-empty.
const altMatch = block.match(/alt:\s*'([^']+)'/);
assert.ok(altMatch && altMatch[1].trim().length > 0, 'pilot alt non-empty');

console.log(`diagram-covers.test.mjs PASS (${PILOT_SLUG}, ${statCount} stats, og ${ogMatch[1]})`);
