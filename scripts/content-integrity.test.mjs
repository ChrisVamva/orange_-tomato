import assert from 'node:assert/strict';
import {
  findBracketIds,
  findNonAsciiLeakage,
  findPipelineVocabulary,
  findPunctuationOrphans,
  findStrayArtifacts,
  hasKnownMojibake,
  hasYamlFrontmatter,
} from './content-integrity.mjs';

// hasKnownMojibake: reject corruption markers …
assert.equal(hasKnownMojibake('cafÃ© au lait'), true, 'double-encoded Ã©');
assert.equal(hasKnownMojibake('itâ€™s live'), true, 'â€ sequence');
assert.equal(hasKnownMojibake('an em dash â€” here'), true, 'â€ sequence');
assert.equal(hasKnownMojibake('bad � char'), true, 'U+FFFD replacement character');

// … but pass valid UTF-8, including the corpus's normal non-ASCII.
assert.equal(hasKnownMojibake('Kitesurf is 10× lighter — it’s fine'), false, 'valid ×/—/’');
assert.equal(hasKnownMojibake('plain ascii body text'), false, 'plain ascii');
assert.equal(hasKnownMojibake('Café déjà vu naïve'), false, 'valid accented Latin');

// hasYamlFrontmatter: detect a leading YAML block …
assert.equal(hasYamlFrontmatter('---\ntitle: Kitesurf\nstatus: final\n---\n\n# Heading'), true, 'leading YAML block');
assert.equal(hasYamlFrontmatter('---\ntitle: Only opener, no closer\n\n# Heading'), false, 'unclosed dashes are not frontmatter');

// … but pass ordinary Markdown.
assert.equal(hasYamlFrontmatter('# Kitesurf Is 10× Lighter\n\nBody text.'), false, 'ordinary Markdown');
assert.equal(hasYamlFrontmatter('Intro text\n---\ntitle: x\n---\n'), false, 'non-leading dashes');

// findBracketIds: internal claim/evidence IDs in prose must not render …
assert.deepEqual(findBracketIds('the write defaults [C1] today'), ['[C1]'], 'single claim ID');
assert.deepEqual(findBracketIds('flagged U1 [D3, D7] in review'), ['[D3, D7]'], 'comma-list IDs');
assert.deepEqual(findBracketIds('memory [C-01] and [U-12]'), ['[C-01]', '[U-12]'], 'hyphenated IDs');
assert.deepEqual(findBracketIds('[P-01] harness'), ['[P-01]'], 'P-series ID');
// … but ordinary bracketed prose passes.
assert.deepEqual(findBracketIds('a [short] note and [1] footnote-free text'), [], 'ordinary brackets pass');
assert.deepEqual(findBracketIds('rows [C-01–C-03] and [U2–U3]'), ['[C-01–C-03]', '[U2–U3]'], 'ID ranges');
assert.deepEqual(findBracketIds('flagged [D6, U2–U3] open'), ['[D6, U2–U3]'], 'comma-list with range');
assert.deepEqual(findBracketIds('see [C3-source] tag'), ['[C3-source]'], '-source suffix ID');
assert.deepEqual(findBracketIds('[Infographic: scored about 41 at $0.07 in 2025]'), [], 'graphic alt block passes');
assert.deepEqual(findBracketIds('[Two-panel graphic: 87% less]'), [], 'two-panel graphic alt passes');

// findPipelineVocabulary: process leakage (stages, judgment logs, vault paths) …
assert.ok(findPipelineVocabulary('called that way at Stage 5 (map)').length > 0, 'Stage N');
assert.ok(findPipelineVocabulary('*[Judgment Q3 resolved 2026-12-09: Chris chose reading (b)]*').length > 0, 'Judgment Q resolved log');
assert.ok(findPipelineVocabulary('[Judgment Q1 and Q2 resolved 2026-12-01: Chris chose Q1 reading (b)]').length > 0, 'multi-question Judgment log (Phase A residual form)');
assert.ok(findPipelineVocabulary('## Judgment questions for Stage 5').length > 0, 'Stage 5 heading');
assert.ok(findPipelineVocabulary('The vault corpus: `Reasearh workflow/AA sessions/x.md`').length > 0, 'vault corpus path');
assert.ok(findPipelineVocabulary('`Reporting Center/Pi/outputs/aa-model-comparison/`').length > 0, 'Reporting Center path');
assert.ok(findPipelineVocabulary('claim map C1–C7, tiered provenance S1–S10').length > 0, 'claim map / tiered provenance');
// … but legitimate uses of adjacent words pass.
assert.deepEqual(findPipelineVocabulary('C2PA provenance commitments matter'), [], 'bare provenance word passes');
assert.deepEqual(findPipelineVocabulary('that is a judgment question, not a fact'), [], 'lowercase judgment question prose passes');
assert.deepEqual(findPipelineVocabulary('the vendor questionnaire asks for logs'), [], 'vendor questionnaire passes');

// findStrayArtifacts: a line containing only '+' …
assert.equal(findStrayArtifacts('intro\n+\ntext\n+\ntable').length, 2, 'lone-plus lines');
// … but table uses pass.
assert.deepEqual(findStrayArtifacts('| 90%+ | vendor-claimed + recomputed |'), [], 'plus inside table passes');

// findNonAsciiLeakage: fused Latin<->CJK adjacency …
assert.ok(findNonAsciiLeakage('put the口径 problem in one line').length > 0, 'fused the口径');
// … but a quoted standalone CJK phrase passes.
assert.deepEqual(findNonAsciiLeakage('announcement 全面开源 wording (relays only)'), [], 'spaced quoted CJK passes');
assert.deepEqual(findNonAsciiLeakage('all-creatures 10× lighter — Café'), [], 'ordinary non-ASCII passes');

// findPunctuationOrphans: space before sentence-final period …
assert.equal(findPunctuationOrphans('as it reads . Next sentence').length, 1, 'space-period before space');
assert.equal(findPunctuationOrphans('dated 2026-12-10 .\nNext para').length, 1, 'space-period before newline');
// … but ordinary periods and decimals pass.
assert.deepEqual(findPunctuationOrphans('It reads. Next: 3.3 MB at 99.4%.'), [], 'ordinary periods and decimals pass');

console.log('content-integrity fixtures: all assertions passed');
