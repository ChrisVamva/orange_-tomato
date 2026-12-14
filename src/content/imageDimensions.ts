/**
 * Intrinsic dimensions for content images (P2: CLS fix).
 *
 * Measured 2026-11-11 from the delivered files in `public/` with PIL — never
 * guess or re-derive these from titles. Keys are the exact `src` strings as
 * written in `src/content/*.md` (URL-encoded) or the `FRONTLINE_SINGLES`
 * values in `articles.ts`.
 *
 * Vector diagrams (`public/diagrams/*.svg`) are intentionally absent: they
 * are CSS-sized inside `.ot-diagram-wrap` and scale from their viewBox.
 * Add a new record here whenever a new raster image ships.
 */

export interface ImageDims {
  width: number;
  height: number;
}

/** Frontline card images, keyed by article slug (matches FRONTLINE_SINGLES). */
export const FRONTLINE_DIMS: Record<string, ImageDims> = {
  'when-systems-fail': { width: 688, height: 459 },
  'what-the-agent-remembers': { width: 1536, height: 1024 },
  'what-did-the-score-mean': { width: 1920, height: 1280 },
  'who-authorized-the-agent': { width: 1248, height: 832 },
};

/** Standard-post home-card covers, keyed by article slug. */
export const POST_COVER_DIMS: Record<string, ImageDims> = {
  'recursive-flint-laptop-coding-model': { width: 688, height: 459 },
  'deepseek-deepinfer-open-source': { width: 688, height: 459 },
  'openai-aurora-image-models': { width: 688, height: 459 },
  'ai-yield-cost-per-verified-outcome': { width: 688, height: 459 },
  'mka-benchmark-graded-deliverables': { width: 688, height: 459 },
  'cross-tenant-kv-cache-isolation': { width: 688, height: 459 },
  'rsia-agent-training-free-improvement': { width: 576, height: 384 },
  'branching-brain-shared-gpu-state': { width: 1536, height: 1024 },
  'openhands-agent-control-plane': { width: 1264, height: 843 },
  'letta-persistent-agents-memory': { width: 928, height: 1152 },
  'benchleaking-benchmark-contamination': { width: 928, height: 1152 },
  'jcode-cost-of-parallel-agents': { width: 448, height: 298 },
  'prime-agent-self-improving-rlm-harness': { width: 448, height: 298 },
  'kitesurf-browser-without-a-container': { width: 1536, height: 1024 },
  'harness-tax-audit': { width: 1536, height: 1024 },
  'amazon-ergo-open-weights-audit': { width: 1264, height: 848 },
  'minimax-m4-pre-release-audit': { width: 1264, height: 848 },
  'mid-tier-value-map': { width: 1264, height: 848 },
  'context-compression-audit': { width: 1536, height: 1024 },
  'free-tier-depreciation': { width: 1280, height: 853 },
  'dime-tier-map': { width: 1536, height: 1024 },
  'gemini-argon-reroute': { width: 1536, height: 1024 },
  'anthropic-unhobbling': { width: 1536, height: 1024 },
  'agent-sandbox-escape-propensity': { width: 688, height: 459 },
  'save-agentic-video-reasoning': { width: 1376, height: 768 },
  'm365-connector-write-defaults': { width: 1536, height: 1024 },
  '2026-model-releases-year-end': { width: 1536, height: 1024 },
  'zyphra-zaya-diffusion-decoding': { width: 1248, height: 832 },
  'f5-ai-guardrails-zero-days': { width: 1344, height: 756 },
  'claude-code-auto-mode-tightening': { width: 864, height: 1152 },
  'claude-code-sandbox-mcp-session': { width: 2310, height: 1100 },
  'mlflow-trace-cross-experiment-leak': { width: 2310, height: 1100 },
  'pydantic-ai-code-mode-ssrf': { width: 2310, height: 1100 },
  'gpt-6-3-astra-price-parity-audit': { width: 1200, height: 630 },
  'minimax-mim-tiering-audit': { width: 1200, height: 630 },
  'surge-effort-vs-harness': { width: 1600, height: 900 },
};

/** Article body images, keyed by exact markdown `src`. */
export const ARTICLE_IMAGE_DIMS: Record<string, ImageDims> = {
  '/images/artwork/context-compression-audit-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/free-tier-depreciation-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/dime-tier-map-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/gemini-argon-reroute-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/anthropic-unhobbling-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/ai-yield-cost-per-verified-outcome-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/harness-tax-audit-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/recursive-flint-laptop-coding-model-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/openai-aurora-image-models-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/deepseek-deepinfer-open-source-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/zyphra-zaya-diffusion-decoding-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/f5-ai-guardrails-zero-days-lead.webp': { width: 1344, height: 756 },
  '/images/artwork/claude-code-auto-mode-tightening-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/minimax-m4-pre-release-audit-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/amazon-ergo-open-weights-audit-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/cohere-transcribe-2-open-asr-audit-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/mka-benchmark-graded-deliverables-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/agent-sandbox-escape-propensity-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/benchleaking-benchmark-contamination-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/branching-brain-shared-gpu-state-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/cross-tenant-kv-cache-isolation-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/openhands-agent-control-plane-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/rsia-agent-training-free-improvement-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/jcode-cost-of-parallel-agents-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/kitesurf-browser-without-a-container-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/letta-persistent-agents-memory-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/mid-tier-value-map-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/prime-agent-self-improving-rlm-harness-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/claude-code-sandbox-mcp-session-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/mlflow-trace-cross-experiment-leak-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/pydantic-ai-code-mode-ssrf-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/gpt-6-3-astra-price-parity-audit-lead.webp': { width: 1170, height: 1680 },
  '/images/artwork/minimax-mim-tiering-audit-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/surge-effort-vs-harness-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/save-agentic-video-reasoning-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/when-systems-fail-comic-1.webp': { width: 1200, height: 800 },
  '/images/artwork/when-systems-fail-comic-2.webp': { width: 1200, height: 800 },
  '/images/artwork/when-systems-fail-notebook-overview.webp': { width: 375, height: 4578 },
  '/images/artwork/october-2026-model-releases-comic-1.webp': { width: 1200, height: 800 },
  '/images/artwork/october-2026-model-releases-comic-2.webp': { width: 1200, height: 800 },
  '/images/artwork/agent-runtime-state-and-recovery-comic-1.webp': { width: 1536, height: 1024 },
  '/images/artwork/agent-runtime-state-and-recovery-comic-2.webp': { width: 1536, height: 1024 },
  '/images/artwork/shell-decides-approval-screens-comic-1.webp': { width: 1536, height: 1024 },
  '/images/artwork/shell-decides-approval-screens-comic-2.webp': { width: 1536, height: 1024 },
  '/images/artwork/m365-connector-write-defaults-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/agent-tooling-attack-surface-comic-1.webp': { width: 1536, height: 1024 },
  '/images/artwork/agent-tooling-attack-surface-comic-2.webp': { width: 1264, height: 848 },
};

/**
 * C2 responsive images (Chris-approved table 2026-12-11,
 * `.superpowers/sdd/m1m2c2d2/task-4-step1-table.md` sections C/D/E):
 * derivatives are `<stem>-<width>w.webp` beside the source (generated by
 * `scripts/generate-responsive-derivatives.py`); the original stays the
 * largest candidate and the `src`. Sizes strings mirror the verifier's
 * registry in `scripts/verify-seo-output.mjs` and DESIGN.md "Responsive
 * images (C2)".
 */
export const CARD_SIZES = '(max-width: 639px) calc(100vw - 52px), (max-width: 1215px) calc((100vw - 124px) / 3), 364px';
export const FEATURED_SIZES = '(max-width: 639px) calc(100vw - 52px), (max-width: 1215px) calc(100vw - 68px), 1148px';
export const ARTICLE_SIZES = '(max-width: 640px) calc(100vw - 37px), (max-width: 719px) calc(100vw - 48px), 672px';
export const ABOUT_SIZES = '(max-width: 639px) calc(100vw - 56px), (max-width: 767px) calc(100vw - 72px), 696px';

/**
 * Build an ascending width-descriptor srcset for a WebP `src`: derivative
 * rungs strictly below `nativeWidth` (never upscale), then the original at
 * native width. Returns undefined when no rung applies (native-only assets
 * such as the 448w covers emit no srcset/sizes) or for non-WebP sources.
 */
export function responsiveSrcset(src: string, nativeWidth: number, rungs: readonly number[]): string | undefined {
  if (!/\.webp$/i.test(src)) return undefined;
  const below = [...new Set(rungs)].filter((w) => w < nativeWidth).sort((a, b) => a - b);
  if (below.length === 0) return undefined;
  const stem = src.slice(0, -'.webp'.length);
  return [...below.map((w) => `${stem}-${w}w.webp ${w}w`), `${src} ${nativeWidth}w`].join(', ');
}
