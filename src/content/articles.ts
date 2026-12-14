import flintContent from './recursive-flint-laptop-coding-model.md?raw';
import auroraContent from './openai-aurora-image-models.md?raw';
import deepseekContent from './deepseek-deepinfer-open-source.md?raw';
import yieldContent from './ai-yield-cost-per-verified-outcome.md?raw';
import mkaContent from './mka-benchmark-graded-deliverables.md?raw';
import sandboxContent from './agent-sandbox-escape-propensity.md?raw';
import kvCacheContent from './cross-tenant-kv-cache-isolation.md?raw';
import saveVideoContent from './save-agentic-video-reasoning.md?raw';
import rsiaAgentContent from './rsia-agent-training-free-improvement.md?raw';
import branchingContent from './branching-brain-shared-gpu-state.md?raw';
import controlPlaneContent from './openhands-agent-control-plane.md?raw';
import lettaContent from './letta-persistent-agents-memory.md?raw';
import benchleakingContent from './benchleaking-benchmark-contamination.md?raw';
import jcodeContent from './jcode-cost-of-parallel-agents.md?raw';
import primeAgentContent from './prime-agent-self-improving-rlm-harness.md?raw';
import kitesurfContent from './kitesurf-browser-without-a-container.md?raw';
import harnessTaxContent from './harness-tax-audit.md?raw';
import ergoContent from './amazon-ergo-open-weights-audit.md?raw';
import m4Content from './minimax-m4-pre-release-audit.md?raw';
import midTierContent from './mid-tier-value-map.md?raw';
import compressContent from './context-compression-audit.md?raw';
import freeTierContent from './free-tier-depreciation.md?raw';
import unhobblingContent from './anthropic-unhobbling.md?raw';
import dimeContent from './dime-tier-map.md?raw';
import argonRerouteContent from './gemini-argon-reroute.md?raw';
import m365Content from './m365-connector-write-defaults.md?raw';
import modelReleasesContent from './2026-model-releases-year-end.md?raw';
import first100Content from './first-100-verified-claims.md?raw';
import zayaContent from './zyphra-zaya-diffusion-decoding.md?raw';
import f5Content from './f5-ai-guardrails-zero-days.md?raw';
import manifest from './manifest.json';
import claudeCodeAutoModeTighteningContent from "./claude-code-auto-mode-tightening.md?raw";
import permissionedRealityContent from './permissioned-reality.md?raw';
import claudeCodeSandboxMcpSessionContent from "./claude-code-sandbox-mcp-session.md?raw";
import mlflowTraceCrossExperimentLeakContent from "./mlflow-trace-cross-experiment-leak.md?raw";
import pydanticAiCodeModeSsrfContent from "./pydantic-ai-code-mode-ssrf.md?raw";
import cohereTranscribe2Content from './cohere-transcribe-2-open-asr-audit.md?raw';
import gpt63AstraContent from './gpt-6-3-astra-price-parity-audit.md?raw';
import minimaxMimContent from './minimax-mim-tiering-audit.md?raw';
import surgeEffortContent from './surge-effort-vs-harness.md?raw';

/** Site author name, used by the byline and by structured data (JSON-LD). */
export const AUTHOR_NAME = 'Chris Vam';

/** Author bio, used by the end-of-article author card and the About page meta description. */
export const AUTHOR_BIO = 'I’m Chris. I report on AI tools and agentic systems — what they are, what they actually do, and where they break — so people can build with them on their own terms.';

export interface ArticleMeta {
  slug: string;
  /** Page title, including the site suffix. */
  title: string;
  /** Search engine optimized title (<= 60 chars including suffix). Falls back to title if omitted. */
  seoTitle?: string;
  /** Publication date, ISO format (yyyy-mm-dd). */
  date: string;
  /** Exact publication timestamp (ISO 8601 UTC), used for chronological ordering. */
  publishedAt?: string;
  /** Last substantive content edit (ISO 8601 UTC); drives sitemap lastmod and the byline's updated date. Omit when the page has not changed since publication. */
  updatedAt?: string;
  /** Reader-facing one-sentence summary, also used as the meta description. */
  excerpt: string;
  /** Search engine optimized description (130-155 chars). Falls back to excerpt if omitted. */
  seoDescription?: string;
  /** Tags from the site's controlled vocabulary. */
  tags: string[];
  /**
   * Content kind. Absent or "article" = a post in the primary Posts stream;
   * "deep-dive" = a Deep Dive: the long piece in the DEEP DIVES stream that
   * absorbs connected articles (see the vault's Deep Dive Process);
   * "essay" = the long consequence piece in the `/essays/` stream. Essays
   * keep the ordinary article URL shape; only the stream and callout rule change.
   */
  kind?: 'article' | 'deep-dive' | 'essay';
  /**
   * Hand-curated "Keep reading" recommendations for the article page, in
   * priority order. Editorial data kept separate from article claims and
   * source attribution. Slugs must be live canonical routes; the rendering
   * layer skips retired, missing, duplicate, or self references defensively.
   */
  keepReading?: { slug: string; reason: string }[];
  /**
   * Evidence-backed "Earlier coverage" timeline, oldest-first by date
   * (source order wins for same-day events). Add only events supported by
   * dated public updates, corrections, or earlier related coverage named in
   * the article body — never infer history from `updatedAt` alone. Omit
   * entirely when nothing qualifies; the rendering layer shows no block.
   */
  coverageHistory?: CoverageEvent[];
}

/**
 * One entry in an article's "Earlier coverage" timeline: a dated public
 * update, correction, or earlier related piece. Provenance lives in the
 * release packet, not here — this stays reader-facing data only.
 */
export interface CoverageEvent {
  /** Event date, ISO format (yyyy-mm-dd). */
  date: string;
  /** Short reader-facing label naming the update, correction, or coverage. */
  label: string;
  /** Canonical root-relative link to the earlier page; plain text when omitted. */
  href?: string;
}

export interface ArticleEntry {
  meta: ArticleMeta;
  /** Raw Markdown body imported at build time. */
  content: string;
  /** Estimated reading time in minutes (computed from word count). */
  readTimeMinutes: number;
}

const WORDS_PER_MINUTE = 200;

function estimateReadTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/**
 * Markdown bodies keyed by article slug. The manifest (manifest.json) is the
 * single addition point for a new article; content files live alongside it.
 */
const contentBySlug: Record<string, string> = {
  'recursive-flint-laptop-coding-model': flintContent,
  'openai-aurora-image-models': auroraContent,
  'deepseek-deepinfer-open-source': deepseekContent,
  'ai-yield-cost-per-verified-outcome': yieldContent,
  'mka-benchmark-graded-deliverables': mkaContent,
  'agent-sandbox-escape-propensity': sandboxContent,
  'cross-tenant-kv-cache-isolation': kvCacheContent,
  'save-agentic-video-reasoning': saveVideoContent,
  'rsia-agent-training-free-improvement': rsiaAgentContent,
  'branching-brain-shared-gpu-state': branchingContent,
  'openhands-agent-control-plane': controlPlaneContent,
  'letta-persistent-agents-memory': lettaContent,
  'benchleaking-benchmark-contamination': benchleakingContent,
  'jcode-cost-of-parallel-agents': jcodeContent,
  'prime-agent-self-improving-rlm-harness': primeAgentContent,
  'kitesurf-browser-without-a-container': kitesurfContent,
  'harness-tax-audit': harnessTaxContent,
  'amazon-ergo-open-weights-audit': ergoContent,
  'minimax-m4-pre-release-audit': m4Content,
  'mid-tier-value-map': midTierContent,
  'context-compression-audit': compressContent,
  'free-tier-depreciation': freeTierContent,
  'anthropic-unhobbling': unhobblingContent,
  'dime-tier-map': dimeContent,
  'gemini-argon-reroute': argonRerouteContent,
  'm365-connector-write-defaults': m365Content,
  '2026-model-releases-year-end': modelReleasesContent,
  'first-100-verified-claims': first100Content,
  'zyphra-zaya-diffusion-decoding': zayaContent,
  'f5-ai-guardrails-zero-days': f5Content,
  "claude-code-auto-mode-tightening": claudeCodeAutoModeTighteningContent,
  'permissioned-reality': permissionedRealityContent,
  "claude-code-sandbox-mcp-session": claudeCodeSandboxMcpSessionContent,
  "mlflow-trace-cross-experiment-leak": mlflowTraceCrossExperimentLeakContent,
  "pydantic-ai-code-mode-ssrf": pydanticAiCodeModeSsrfContent,
  'cohere-transcribe-2-open-asr-audit': cohereTranscribe2Content,
  'gpt-6-3-astra-price-parity-audit': gpt63AstraContent,
  'minimax-mim-tiering-audit': minimaxMimContent,
  'surge-effort-vs-harness': surgeEffortContent,
};

const entries = (manifest.articles as ArticleMeta[]).map((meta) => {
  const content = contentBySlug[meta.slug] ?? '';
  // Build-time invariant (canonical gate: scripts/content-integrity.mjs):
  // article bodies must never start with YAML frontmatter — the manifest
  // owns reader-facing metadata. Reject loudly with the slug rather than
  // silently stripping a future content mistake.
  const [firstLine, ...rest] = content.replace(/^\uFEFF/, '').split('\n');
  const closing = rest.slice(0, 50).findIndex((line) => line.trim() === '---');
  if (
    firstLine.trim() === '---' &&
    closing !== -1 &&
    rest.slice(0, closing).some((line) => /^[A-Za-z0-9_-]+\s*:/.test(line.trim()))
  ) {
    throw new Error(
      `Article body for slug "${meta.slug}" starts with YAML frontmatter; remove the header from src/content/${meta.slug}.md (manifest owns metadata).`,
    );
  }
  return { meta, content };
});

export const ARTICLES: ArticleEntry[] = entries
  .map((entry) => ({
    ...entry,
    readTimeMinutes: estimateReadTime(entry.content),
  }))
  // Newest first by exact publication timestamp; ties broken by title for a stable order.
  .sort((a, b) => {
    const at = Date.parse(a.meta.publishedAt ?? `${a.meta.date}T00:00:00Z`);
    const bt = Date.parse(b.meta.publishedAt ?? `${b.meta.date}T00:00:00Z`);
    if (at !== bt) return bt - at;
    return a.meta.title.localeCompare(b.meta.title);
  });

export function getArticle(slug: string | undefined): ArticleEntry | undefined {
  return ARTICLES.find((entry) => entry.meta.slug === slug);
}

/** Entries tagged `kind: "deep-dive"`, newest first (no dedicated section). */
export const DEEP_DIVES: ArticleEntry[] = ARTICLES.filter((entry) => entry.meta.kind === 'deep-dive');

/** Entries tagged `kind: "essay"`, newest first (the `/essays/` stream). */
export const ESSAYS: ArticleEntry[] = ARTICLES.filter((entry) => entry.meta.kind === 'essay');

/**
 * Card images (kept under their original "Frontline Singles" name): the
 * dominant single image per deep-dive entry. Files live in `public/images/`;
 * paths are URL-encoded. The mapping is verified against the approved
 * deliveries — never guess it from titles.
 */
export const FRONTLINE_SINGLES: Record<string, string> = {};

/** Alt text for the Frontline Singles, written from their prompt scenes. */
export const FRONTLINE_ALT: Record<string, string> = {};

/** Approved artwork covers for current standard-post home cards. */
export const POST_COVERS: Record<string, string> = {
  'recursive-flint-laptop-coding-model': '/images/artwork/recursive-flint-laptop-coding-model-cover.webp',
  'deepseek-deepinfer-open-source': '/images/artwork/deepseek-deepinfer-open-source-cover.webp',
  'openai-aurora-image-models': '/images/artwork/openai-aurora-image-models-cover.webp',
  'ai-yield-cost-per-verified-outcome': '/images/artwork/ai-yield-cost-per-verified-outcome-cover.webp',
  'mka-benchmark-graded-deliverables': '/images/artwork/mka-benchmark-graded-deliverables-cover.webp',
  'agent-sandbox-escape-propensity': '/images/artwork/agent-sandbox-escape-propensity-cover.webp',
  'cross-tenant-kv-cache-isolation': '/images/artwork/cross-tenant-kv-cache-isolation-cover.webp',
  'save-agentic-video-reasoning': '/images/artwork/save-agentic-video-reasoning-cover.webp',
  'rsia-agent-training-free-improvement': '/images/artwork/rsia-agent-training-free-improvement-cover.webp',
  'branching-brain-shared-gpu-state': '/images/artwork/branching-brain-shared-gpu-state-cover.webp',
  'openhands-agent-control-plane': '/images/artwork/openhands-agent-control-plane-cover.webp',
  'letta-persistent-agents-memory': '/images/artwork/letta-persistent-agents-memory-cover.webp',
  'benchleaking-benchmark-contamination': '/images/artwork/benchleaking-benchmark-contamination-cover.webp',
  'jcode-cost-of-parallel-agents': '/images/artwork/jcode-cost-of-parallel-agents-cover.webp',
  'prime-agent-self-improving-rlm-harness': '/images/artwork/prime-agent-self-improving-rlm-harness-cover.webp',
  'kitesurf-browser-without-a-container': '/images/artwork/kitesurf-browser-without-a-container-cover.webp',
  'harness-tax-audit': '/images/artwork/harness-tax-audit-cover.webp',
  'amazon-ergo-open-weights-audit': '/images/artwork/amazon-ergo-open-weights-audit-cover.webp',
  'minimax-m4-pre-release-audit': '/images/artwork/minimax-m4-pre-release-audit-cover.webp',
  'mid-tier-value-map': '/images/artwork/mid-tier-value-map-cover.webp',
  'context-compression-audit': '/images/artwork/context-compression-audit-cover.webp',
  'free-tier-depreciation': '/images/artwork/free-tier-depreciation-cover.webp',
  'anthropic-unhobbling': '/images/artwork/anthropic-unhobbling-cover.webp',
  'dime-tier-map': '/images/artwork/dime-tier-map-cover.webp',
  'gemini-argon-reroute': '/images/artwork/gemini-argon-reroute-cover.webp',
  'm365-connector-write-defaults': '/images/artwork/m365-connector-write-defaults-cover.webp',
  '2026-model-releases-year-end': '/images/artwork/2026-model-releases-year-end-cover.webp',
  'zyphra-zaya-diffusion-decoding': '/images/artwork/zyphra-zaya-diffusion-decoding-cover.webp',
  'f5-ai-guardrails-zero-days': '/images/artwork/f5-ai-guardrails-zero-days-cover.webp',
  "claude-code-auto-mode-tightening": "/images/artwork/claude-code-auto-mode-tightening-cover.webp",
  "claude-code-sandbox-mcp-session": "/images/artwork/claude-code-sandbox-mcp-session-cover.webp",
  "mlflow-trace-cross-experiment-leak": "/images/artwork/mlflow-trace-cross-experiment-leak-cover.webp",
  "pydantic-ai-code-mode-ssrf": "/images/artwork/pydantic-ai-code-mode-ssrf-cover.webp",
  "gpt-6-3-astra-price-parity-audit": "/images/artwork/gpt-6-3-astra-price-parity-audit-cover.webp",
  "minimax-mim-tiering-audit": "/images/artwork/minimax-mim-tiering-audit-cover.webp",
  "surge-effort-vs-harness": "/images/artwork/surge-effort-vs-harness-cover.webp",
};

/** Concise descriptions of the approved standard-post cover illustrations. */
export const POST_COVER_ALT: Record<string, string> = {
  'recursive-flint-laptop-coding-model':
    'A researcher and tomato-headed robot collaborate at a laptop beneath a chalkboard showing a Flint workflow.',
  'deepseek-deepinfer-open-source':
    'A tomato-headed robot presents a DeepInfer crate beside a ‘What’s Still Missing?’ board and a ‘Not Included’ stamp.',
  'openai-aurora-image-models':
    'A researcher and tomato-headed robot compare three image samples beneath a large question mark.',
  'ai-yield-cost-per-verified-outcome':
    'Orange Tomato and Miri the Researcher stand at a workbench of cost tokens — coin, rework loop, plug, server, and reviewed document — above a verified folder.',
  'mka-benchmark-graded-deliverables':
    'Orange Tomato and Miri the Researcher lean over a large floor-plan drawing with a magnifying glass in a drawing office.',
  'agent-sandbox-escape-propensity':
    'Orange Tomato places a marker flag on a low concrete boundary wall while Miri the Researcher records notes beside a blank signboard.',
  'cross-tenant-kv-cache-isolation':
    'Orange Tomato and Miri the Researcher compare strips of blank memory-page tiles at a workbench, server racks behind them.',
  'save-agentic-video-reasoning':
    'Orange Tomato and Miri the Researcher at a fork between watching a full filmstrip and inspecting one segment through a lens.',
  'rsia-agent-training-free-improvement':
    'Orange Tomato and Miri the Researcher examine a modular frozen-memory system.',
  'branching-brain-shared-gpu-state':
    'Orange Tomato and Miri the Researcher inspect one branch of a shared-memory trunk splitting into workers.',
  'openhands-agent-control-plane':
    'Orange Tomato and Miri the Researcher examine six benchmark-component tokens laid out on a workbench.',
  'letta-persistent-agents-memory':
    'Orange Tomato holding a paper folder beside Miri the Researcher at a small table with a wooden index-card cabinet, in a retro-futurist study.',
  'benchleaking-benchmark-contamination':
    'The Orange Tomato robot holding two colour-swatch cards beside Miri, in a two-page-book illustration.',
  'jcode-cost-of-parallel-agents':
    'Orange Tomato and Miri the Researcher examine a central server hub wired to many session terminals.',
  'prime-agent-self-improving-rlm-harness':
    'Orange Tomato and Miri the Researcher examine a glowing network hub with branching nodes.',
  'kitesurf-browser-without-a-container':
    'Orange Tomato holding a slim featherweight browser card with a DOM diagram; Miri points at it; a heavy fridge stands behind them.',
  'harness-tax-audit':
    'Orange Tomato and Miri the Researcher study an overhead conveyor ring carrying a toolbox, a bundle of scrolls, and a glass-cylinder device.',
  'amazon-ergo-open-weights-audit':
    'Orange Tomato lifts a glowing core from an open transit case holding three, while Miri the Researcher reads a blank tag tied to the handle.',
  'minimax-m4-pre-release-audit':
    'Retro halftone illustration: a tomato-headed robot fills a glass jug from a pump with a blank display while a woman with a clipboard looks on.',
  'mid-tier-value-map':
    'Orange Tomato and Miri the Researcher beside a three-step podium with the largest orb on the middle step.',
  'context-compression-audit':
    'Orange Tomato and Miri face three filter columns with differently positioned blank gauge needles fed by different parcel types.',
  'free-tier-depreciation':
    'Orange Tomato waters seedlings in a greenhouse cold-frame while Miri the Researcher reads a blank sheet beside two empty pots.',
  'dime-tier-map':
    'Orange Tomato and Miri the Researcher before a shelf wall of small drawers and cubbies holding identical blank tokens, two drawers open.',
  'm365-connector-write-defaults':
    'Orange Tomato and Miri the researcher with notebook standing before a tall four-panel permission gate — email, calendar, files and Teams panels, each with a glowing approval check badge.',
  'anthropic-unhobbling':
    'Miri examining a ring-shaped agent loop with a magnifier while Orange Tomato holds a blank audit checklist beside a workbench.',
  'gemini-argon-reroute':
    'Orange Tomato working a track-switch lever while Miri the Researcher observes with a notebook, where one rail line splits toward three blank signposts.',
  '2026-model-releases-year-end':
    'Orange Tomato and Miri the researcher before a wall of twelve month panels charting the 2026 model-release year.',
  'zyphra-zaya-diffusion-decoding':
    'Orange Tomato and Miri the Researcher at a workbench where a single engine drafts token blocks and verifies them in the same pass.',
  'f5-ai-guardrails-zero-days':
    'Isometric blueprint: a network-edge appliance with red alert trails beside a Kubernetes-operator scan sidecar firing a red arrow that shatters at an amber UNKNOWN boundary, with ghosted model-endpoint and training-data silhouettes beyond it.',
  "claude-code-auto-mode-tightening": "Orange Tomato and Miri the Researcher at a brass sandbox console, its barrier gate lowered across the command slot; token-chips wait at the gate while one is held under a review lamp.",
  "claude-code-sandbox-mcp-session": "Diagram cover: Claude Code v2.1.346 has one breaking change in its changelog, saves background MCP results over 50,000 characters to a file, and lets a tool declare up to 500,000 characters; on Linux the sandbox now starts the system's bwrap and socat.",
  "mlflow-trace-cross-experiment-leak": "Cover diagram for MLflow trace isolation: the affected line 3.7.0 to 3.17.x, the first fixed release 3.18.0, and 38 days between the fix and the advisory; 3.18.0 blocks client writes to the mlflow.artifactLocation trace tag.",
  "pydantic-ai-code-mode-ssrf": "Code diagram cover: a tool result became a file. Three numbers: 2.68.0, the first affected core release; 2.80.0, the core patch; 0.80.0, the harness patch. The fix records what the harness handed in, not what looks like a file.",
  "gpt-6-3-astra-price-parity-audit": "Code diagram cover: a balance scale — 64 vs 65 on the Intelligence Index at max effort against about 4.3x cheaper cost per task, $6.13 vs $26.54; short-context rates, 272K input tokens or fewer, composite only.",
  "minimax-mim-tiering-audit": "Cover: solid redaction blocks for the public M4 half of the tier face dashed empty cells for internal MIM — present artifacts against absent ones.",
  "surge-effort-vs-harness": "Cover: an effort dial set high at +11.3 for about 3.5x against a harness scaffold grid at 8x with no clear gain; equal budgets never run — the deciding cell left open.",
};

/**
 * Posts: the front-page news stream — every published piece with no `kind`
 * or `kind: "article"`, newest first. Deep Dives and Essays live in their
 * own streams.
 */
export const POSTS: ArticleEntry[] = ARTICLES.filter((entry) => entry.meta.kind === undefined || entry.meta.kind === 'article');

export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const entry of ARTICLES) {
    for (const tag of entry.meta.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => a.tag.localeCompare(b.tag));
}

/** URL-safe slug for a tag label, e.g. "privacy/control" → "privacy-control". */
export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Look up a display label from a tag slug; returns the slug itself if unknown. */
export function tagFromSlug(slug: string | undefined): string {
  if (!slug) return '';
  const found = getTags().find(({ tag }) => tagSlug(tag) === slug);
  return found ? found.tag : slug;
}
