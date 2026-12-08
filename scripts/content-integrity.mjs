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
