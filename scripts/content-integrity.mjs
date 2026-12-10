// Content-integrity validators: narrow, documented, dependency-free.
//
// Mojibake signatures (UTF-8 bytes misread as Windows-1252, plus the
// Unicode replacement character). Bare U+00C3 (Ã) and the U+00E2+U+20AC
// (â€) sequence are near-certain double-encoding markers in this
// English-language corpus; legitimate non-ASCII (×, —, ', é) never
// contains them, so valid copy passes untouched.

const MOJIBAKE_PATTERN = /Ã|â€|�/;

export function hasKnownMojibake(text) {
  return MOJIBAKE_PATTERN.test(text);
}

// Updates 1.1 leakage finders (Phase A, Task A1). Each returns the matched
// strings found in a text. Patterns are deliberately narrow — legitimate
// adjacent words (bare "provenance", lowercase "judgment question", a
// spaced quoted CJK phrase, "stage" in ordinary prose) must pass; see
// content-integrity.test.mjs for the fixtures that pin this behaviour.

const BRACKET_ID_PATTERN =
  /\[[A-Z]{1,3}-?\d+(?:[–-][A-Z]{1,3}-?\d+)?(?:,\s*[A-Z]{1,3}-?\d+(?:[–-][A-Z]{1,3}-?\d+)?)*(?:-source)?\]/g;

export function findBracketIds(text) {
  return [...text.matchAll(BRACKET_ID_PATTERN)].map((m) => m[0]);
}

const PIPELINE_PATTERNS = [
  /\bStage \d+\b/,
  /Judgment Q\d+ resolved/,
  /## Judgment questions for Stage/,
  /Chris called .* at Stage/,
  /vault corpus/,
  /Reporting Center\//,
  /Reasearh workflow\//,
  /AA sessions\//,
  /claim map C\d/,
  /tiered provenance S\d/,
  /run package:/,
];

export function findPipelineVocabulary(text) {
  const found = [];
  for (const pattern of PIPELINE_PATTERNS) {
    for (const m of text.matchAll(new RegExp(pattern.source, 'g'))) {
      if (!found.includes(m[0])) found.push(m[0]);
    }
  }
  return found;
}

export function findStrayArtifacts(text) {
  return text
    .split('\n')
    .filter((line) => line.trim() === '+')
    .map((line) => line.trim());
}

const FUSED_CJK_PATTERN = /[A-Za-z][\u3400-\u9FFF]|[\u3400-\u9FFF][A-Za-z]/g;

export function findNonAsciiLeakage(text) {
  return [...text.matchAll(FUSED_CJK_PATTERN)].map((m) => m[0]);
}

const ORPHAN_PERIOD_PATTERN = /\s\.(?=\s|$)/gm;

export function findPunctuationOrphans(text) {
  return [...text.matchAll(ORPHAN_PERIOD_PATTERN)].map((m) => m[0].trim());
}

// A leading YAML frontmatter block: an opening `---` line, at least one
// `key: value` line, and a closing `---` line. Ordinary Markdown starting
// with `#` (or unclosed dashes) does not match.
export function hasYamlFrontmatter(text) {
  const lines = text.replace(/^\uFEFF/, '').split('\n');
  if (lines[0].trim() !== '---') return false;
  let sawKey = false;
  const limit = Math.min(lines.length, 51);
  for (let i = 1; i < limit; i++) {
    const line = lines[i].trim();
    if (line === '---') return sawKey;
    if (/^[A-Za-z0-9_-]+\s*:/.test(line)) sawKey = true;
  }
  return false;
}
