import assert from 'node:assert/strict';
import { hasKnownMojibake, hasYamlFrontmatter } from './content-integrity.mjs';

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

console.log('content-integrity fixtures: all assertions passed');
