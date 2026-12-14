// Stable section anchors for article H2 headings (Task 1.2).
//
// Pure string helpers with no browser dependencies, so the prerendered HTML
// and the hydrated client compute byte-identical ids from the same Markdown.

export interface ArticleSection {
  id: string;
  title: string;
  sourceLine: number;
}

// An article earns a reading-progress indicator at 8 minutes and above.
export function shouldShowReadingProgress(readTimeMinutes: number): boolean {
  return readTimeMinutes >= 8;
}

// An article earns one inline subscribe moment at 8 minutes and above,
// anchored near the midpoint of its H2 sections: the 1-based source line of
// the middle section, or null when there is nothing useful to anchor to
// (below the threshold, zero sections, or a single section — typically a
// Sources-only essay with no body sections, where anchoring above Sources
// would misplace the moment). A single returned line means exactly one
// insertion by construction.
export function getInlineSubscribeSourceLine(
  sections: ArticleSection[],
  readTimeMinutes: number,
): number | null {
  if (readTimeMinutes < 8 || sections.length <= 1) {
    return null;
  }
  return sections[Math.floor(sections.length / 2)].sourceLine;
}

const FENCE_PATTERN = /^ {0,3}(`{3,}|~{3,})/;
const H2_PATTERN = /^ {0,3}##(?!#)[ \t]+(.*?)(?:[ \t]+#+)?[ \t]*$/;

// Strip inline Markdown so the TOC shows the same visible text the heading
// renders: images/links keep their label, code spans keep their content,
// emphasis/HTML tags are removed.
function headingToPlainText(heading: string): string {
  return heading
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<([^>]+)>([^<]*)<\/[^>]+>/g, '$2')
    .replace(/<[^>]*>/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/\\([\\`*_{}[\]()#+\-.!])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

// Deterministic slug: lowercase, Unicode letters/numbers kept, every other
// run becomes one hyphen. Empty results fall back to "section" so
// punctuation-only headings still get a stable, non-empty anchor.
export function slugifyHeading(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
  return slug.length > 0 ? slug : 'section';
}

// Top-level H2 sections in source order. Fenced code blocks and H3+ headings
// are skipped; the H1 title is not a section. Duplicate slugs keep the bare
// slug on first occurrence, then -2, -3, … — stable across runs.
export function getArticleSections(content: string): ArticleSection[] {
  const sections: ArticleSection[] = [];
  const slugCounts = new Map<string, number>();
  let inFence = false;

  const lines = content.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (FENCE_PATTERN.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = H2_PATTERN.exec(line);
    if (!match) continue;
    const title = headingToPlainText(match[1]);
    if (title.length === 0) continue;

    const base = slugifyHeading(title);
    const seen = slugCounts.get(base) ?? 0;
    slugCounts.set(base, seen + 1);
    sections.push({
      id: seen === 0 ? base : `${base}-${seen + 1}`,
      title,
      sourceLine: index + 1,
    });
  }

  return sections;
}
