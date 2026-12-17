import { FRONTLINE_SINGLES, getArticle, getTags, tagSlug, AUTHOR_BIO, AUTHOR_NAME } from '../content/articles';
import { getHub } from '../content/topics';
import { START_HERE_INTRO } from '../content/start-here';
import { DIAGRAM_COVERS } from '../content/diagramCovers';

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  indexable: boolean;
  imageUrl?: string;
  /** Schema.org structured data (JSON-LD), serialized as a script tag when present. */
  jsonLd?: Record<string, unknown>;
}

const SITE_ORIGIN = 'https://orange-tomato.com';
const BRAND_IMAGE = '/Logo/orange-tomato-orbit-mark-og.webp';
export const POSTS_DESCRIPTION =
  "Orange Tomato publishes finished, evidence-grounded deep-dives about AI and agent systems. Every number traceable. What can't be verified, said so.";
const DEEP_DIVES_DESCRIPTION =
  'Deep Dives are the long standalone pieces: 5,000–8,000-word theme reports, every number traceable.';
const ABOUT_IMAGE = '/ABOUT/about-orange-tomato-miri-wide-logo.webp';

/** D2 (2026-11-28): social crawlers get the 1200×630 share derivative, not the 688 px card. */
/** Task 2.2 (2026-12-08): every approved C1 export wired under its ledger SHA; flint/aurora/deepseek keep the FRONTLINE_SINGLES → BRAND_IMAGE fallback. */
const SHARE_IMAGES: Record<string, string> = {
  'october-2026-model-releases': '/images/artwork/october-2026-model-releases-share.webp',
  'mka-benchmark-graded-deliverables': '/images/artwork/mka-benchmark-graded-deliverables-share.webp',
  'agent-sandbox-escape-propensity': '/images/artwork/agent-sandbox-escape-propensity-share.webp',
  'cross-tenant-kv-cache-isolation': '/images/artwork/cross-tenant-kv-cache-isolation-share.webp',
  'ai-yield-cost-per-verified-outcome': '/images/artwork/ai-yield-cost-per-verified-outcome-share.webp',
  'agent-runtime-state-and-recovery': '/images/artwork/agent-runtime-state-and-recovery-share.webp',
  'openhands-agent-control-plane': '/images/artwork/openhands-agent-control-plane-share.webp',
  'kitesurf-browser-without-a-container': '/images/artwork/kitesurf-browser-without-a-container-share.webp',
  'jcode-cost-of-parallel-agents': '/images/artwork/jcode-cost-of-parallel-agents-share.webp',
  'prime-agent-self-improving-rlm-harness': '/images/artwork/prime-agent-self-improving-rlm-harness-share.webp',
  'rsia-agent-training-free-improvement': '/images/artwork/rsia-agent-training-free-improvement-share.webp',
  'harness-tax-audit': '/images/artwork/harness-tax-audit-share.webp',
  'agent-tooling-attack-surface': '/images/artwork/agent-tooling-attack-surface-share.webp',
  'minimax-m4-pre-release-audit': '/images/artwork/minimax-m4-pre-release-audit-share.webp',
  'mid-tier-value-map': '/images/artwork/mid-tier-value-map-share.webp',
  'amazon-ergo-open-weights-audit': '/images/artwork/amazon-ergo-open-weights-audit-share.webp',
  'letta-persistent-agents-memory': '/images/artwork/letta-persistent-agents-memory-share.webp',
  'benchleaking-benchmark-contamination': '/images/artwork/benchleaking-benchmark-contamination-share.webp',
  'save-agentic-video-reasoning': '/images/artwork/save-agentic-video-reasoning-share.webp',
  'branching-brain-shared-gpu-state': '/images/artwork/branching-brain-shared-gpu-state-share.webp',
  'shell-decides-approval-screens': '/images/artwork/shell-decides-approval-screens-share.webp',
  'context-compression-audit': '/images/artwork/context-compression-audit-share.webp',
  'free-tier-depreciation': '/images/artwork/free-tier-depreciation-share.webp',
  'dime-tier-map': '/images/artwork/dime-tier-map-share.webp',
  'gemini-argon-reroute': '/images/artwork/gemini-argon-reroute-share.webp',
  'zyphra-zaya-diffusion-decoding': '/images/artwork/zyphra-zaya-diffusion-decoding-share.webp',
  'claude-code-sandbox-mcp-session': '/images/artwork/claude-code-sandbox-mcp-session-cover-og.webp',
  'mlflow-trace-cross-experiment-leak': '/images/artwork/mlflow-trace-cross-experiment-leak-cover-og.webp',
  'pydantic-ai-code-mode-ssrf': '/images/artwork/pydantic-ai-code-mode-ssrf-cover-og.webp',
  'gpt-6-3-astra-price-parity-audit': '/images/artwork/gpt-6-3-astra-price-parity-audit-cover-og.webp',
  'minimax-mim-tiering-audit': '/images/artwork/minimax-mim-tiering-audit-cover-og.webp',
  'surge-effort-vs-harness': '/images/artwork/surge-effort-vs-harness-cover-og.webp',
  'freehand-least-deciding-harness': '/images/artwork/freehand-least-deciding-harness-cover-og.webp',
  'muse-video-2-leaderboard-audit': '/images/artwork/muse-video-2-leaderboard-audit-diagram-cover-og.webp',
  'deepseek-flash-1214-silent-swap': '/images/artwork/deepseek-flash-1214-silent-swap-share.webp',
  'nextcloud-mcp-lan-trust-wave': '/images/artwork/nextcloud-mcp-lan-trust-wave-share.webp',
  'codex-0-178-goal-verification-burden': '/images/artwork/codex-0-178-goal-verification-burden-share.webp',
  'mcp-server-trust-surface-wave': '/images/artwork/mcp-server-trust-surface-wave-share.webp',
};


function absoluteUrl(path: string): string {
  return new URL(path, SITE_ORIGIN).href;
}

function canonicalPath(pathname: string): string {
  const path = pathname.replace(/\/+$/, '');
  return `${path || ''}/`;
}

function metadata(
  pathname: string,
  title: string,
  description: string,
  indexable = true,
  imagePath = BRAND_IMAGE,
): SeoMetadata {
  return {
    title,
    description,
    canonicalUrl: absoluteUrl(canonicalPath(pathname)),
    indexable,
    imageUrl: absoluteUrl(imagePath),
  };
}

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/**
 * Schema.org `WebSite` + `Organization` structured data for the homepage,
 * emitted as a single `@graph` through the existing `SeoMetadata.jsonLd`
 * serializer path. `sameAs` lists only the official social URL the site
 * itself publishes (the Method page's "me on X" contact link).
 */
function buildHomepageJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'Orange Tomato',
        url: SITE_ORIGIN,
      },
      {
        '@type': 'Organization',
        name: 'Orange Tomato',
        url: SITE_ORIGIN,
        sameAs: ['https://x.com/infosted'],
      },
    ],
  };
}
/**
 * Schema.org `Article` structured data for an article page. Uses the same
 * byline author name and the manifest's publication timestamp (falls back to
 * the date-only field), so the structured data and the visible page agree.
 */
function buildArticleJsonLd(input: {
  title: string;
  description: string;
  canonicalUrl: string;
  imageUrl?: string;
  datePublished: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    image: input.imageUrl,
    datePublished: input.datePublished,
    author: { '@type': 'Person', name: AUTHOR_NAME },
    publisher: { '@type': 'Organization', name: 'Orange Tomato', url: SITE_ORIGIN },
    mainEntityOfPage: { '@type': 'WebPage', '@id': input.canonicalUrl },
    url: input.canonicalUrl,
  };
}

export function resolveSeoMetadata(pathname: string): SeoMetadata {
  const parsedUrl = new URL(pathname, SITE_ORIGIN);
  const path = parsedUrl.pathname.replace(/\/+$/, '') || '/';

  if (path === '/') {
    return {
      ...metadata(path, 'Orange Tomato — AI Agent Roadmap', POSTS_DESCRIPTION),
      jsonLd: buildHomepageJsonLd(),
    };
  }
  if (path === '/articles' || path.startsWith('/articles/')) {
    const slug = path.startsWith('/articles/') ? decodeSegment(path.slice('/articles/'.length)) : '';
    const entry = getArticle(slug);
    if (entry) {
      const title = entry.meta.seoTitle ?? entry.meta.title;
      const description = entry.meta.seoDescription ?? entry.meta.excerpt;
      const base = metadata(path, title, description, true, DIAGRAM_COVERS[slug]?.ogImage ?? SHARE_IMAGES[slug] ?? FRONTLINE_SINGLES[slug] ?? BRAND_IMAGE);
      return {
        ...base,
        jsonLd: buildArticleJsonLd({
          title,
          description,
          canonicalUrl: base.canonicalUrl,
          imageUrl: base.imageUrl,
          datePublished: entry.meta.publishedAt ?? entry.meta.date,
        }),
      };
    }
    return metadata(path, 'Article not found | Orange Tomato', 'The article you are looking for does not exist or has moved.', false);
  }

  if (path === '/archive') {
    return metadata(path, 'Archive | Orange Tomato', 'Browse every Orange Tomato article in chronological order.');
  }
  if (path === '/deep-dives') {
    return metadata(path, 'Deep Dives | Orange Tomato', DEEP_DIVES_DESCRIPTION);
  }
  if (path === '/search') {
    return metadata(path, 'Search | Orange Tomato', 'Search published Orange Tomato articles about AI and agent systems.', false);
  }
  if (path === '/tags') {
    return metadata(path, 'Tags | Orange Tomato', 'Browse topics covered by Orange Tomato’s evidence-grounded articles.');
  }
  if (path.startsWith('/tags/')) {
    const tagPath = decodeSegment(path.slice('/tags/'.length));
    const tagEntry = getTags().find(({ tag }) => tagSlug(tag) === tagPath);
    const tag = tagEntry?.tag ?? tagPath;
    const count = tagEntry?.count ?? 0;
    return metadata(
      path,
      `${tag} | Orange Tomato`,
      count ? `Read Orange Tomato articles tagged ${tag}.` : `No published Orange Tomato articles currently use the “${tag}” tag.`,
      count >= 2,
    );
  }
  if (path === '/topics') {
    return metadata(path, 'Topics | Orange Tomato', 'Browse the Orange Tomato topic hubs.');
  }
  if (path.startsWith('/topics/')) {
    const hubPath = decodeSegment(path.slice('/topics/'.length));
    const hub = getHub(hubPath);
    if (hub) {
      return metadata(path, `${hub.title} | Orange Tomato`, hub.intro, true);
    }
    return metadata(path, 'Topic not found | Orange Tomato', 'The topic hub you are looking for does not exist or has moved.', false);
  }
  if (path === '/about') {
    return metadata(path, 'About | Orange Tomato', AUTHOR_BIO, true, ABOUT_IMAGE);
  }
  if (path === '/about/disclosure') {
    return metadata(path, 'Reader Disclosure & Editorial Independence | Orange Tomato', 'This page explains how that works, what you can expect from me, and the strict rules that keep the reporting honest.');
  }
  if (path === '/method') {
    return metadata(path, 'Method | Orange Tomato', 'This page describes how I do that work, how I fix it when I get something wrong, and how commercial relationships fit in.');
  }
  if (path === '/subscribe') {
    return metadata(path, 'Subscribe | Orange Tomato', 'New deep dives, by email — evidence-grounded reporting on AI and agent systems, every number traceable.');
  }
  if (path === '/start-here') {
    return metadata(path, 'Start here | Orange Tomato', START_HERE_INTRO);
  }

  return metadata(
    path,
    'Page not found | Orange Tomato',
    'The page you are looking for does not exist or has moved.',
    false,
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Make a serialized JSON-LD string safe to embed inside a <script> element:
 * escape the characters that could terminate the script tag or be re-parsed
 * as markup (`<`, `>`, `&` become safe Unicode escapes).
 */
function escapeJsonLd(value: string): string {
  return value.replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export function serializeSeoMetadata(metadata: SeoMetadata): string {
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const canonicalUrl = escapeHtml(metadata.canonicalUrl);
  const imageTags = metadata.imageUrl
    ? `\n    <meta property="og:image" content="${escapeHtml(metadata.imageUrl)}" />\n    <meta name="twitter:image" content="${escapeHtml(metadata.imageUrl)}" />`
    : '';
  const rssLink = `\n    <link rel="alternate" type="application/rss+xml" title="Orange Tomato" href="${SITE_ORIGIN}/rss.xml" />`;
  const jsonLd = metadata.jsonLd
    ? `\n    <script type="application/ld+json" data-ot-jsonld>${escapeJsonLd(JSON.stringify(metadata.jsonLd))}</script>`
    : '';

  return `    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta name="robots" content="${metadata.indexable ? 'index,follow' : 'noindex,follow'}" />${rssLink}
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />${imageTags}
    <meta name="twitter:card" content="${metadata.imageUrl ? 'summary_large_image' : 'summary'}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />${jsonLd}`;
}
