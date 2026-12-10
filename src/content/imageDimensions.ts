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
  'anthropic-unhobbling': { width: 1536, height: 1024 },
  'gemini-argon-reroute': { width: 1536, height: 1024 },
};

/** Article body images, keyed by exact markdown `src`. */
export const ARTICLE_IMAGE_DIMS: Record<string, ImageDims> = {
  '/images/artwork/when-systems-fail-comic-1.webp': { width: 1200, height: 800 },
  '/images/artwork/when-systems-fail-comic-2.webp': { width: 1200, height: 800 },
  '/images/artwork/when-systems-fail-notebook-overview.webp': { width: 375, height: 4578 },
  '/images/artwork/recursive-flint-laptop-coding-model-lead.webp': { width: 1264, height: 846 },
  '/images/artwork/deepseek-deepinfer-open-source-lead.webp': { width: 1568, height: 1200 },
  '/images/artwork/openai-aurora-image-models-lead.webp': { width: 1000, height: 667 },
  '/images/artwork/ai-yield-cost-per-verified-outcome-lead.webp': { width: 1400, height: 934 },
  '/images/artwork/mka-benchmark-graded-deliverables-lead.webp': { width: 1200, height: 800 },
  '/images/artwork/october-2026-model-releases-comic-1.webp': { width: 1200, height: 800 },
  '/images/artwork/october-2026-model-releases-comic-2.webp': { width: 1200, height: 800 },
  '/images/artwork/agent-runtime-state-and-recovery-comic-1.webp': { width: 1536, height: 1024 },
  '/images/artwork/agent-runtime-state-and-recovery-comic-2.webp': { width: 1536, height: 1024 },
  '/images/artwork/cross-tenant-kv-cache-isolation-lead.webp': { width: 1400, height: 933 },
  '/images/artwork/rsia-agent-training-free-improvement-lead.webp': { width: 1264, height: 848 },
  '/images/artwork/branching-brain-shared-gpu-state-lead.webp': { width: 1535, height: 1024 },
  '/images/artwork/openhands-agent-control-plane-lead.webp': { width: 1264, height: 843 },
  '/images/artwork/letta-persistent-agents-memory-lead.webp': { width: 1280, height: 853 },
  '/images/artwork/benchleaking-benchmark-contamination-lead.webp': { width: 1264, height: 848 },
  '/images/artwork/jcode-cost-of-parallel-agents-lead.webp': { width: 1152, height: 768 },
  '/images/artwork/prime-agent-self-improving-rlm-harness-lead.webp': { width: 1152, height: 768 },
  '/images/artwork/kitesurf-browser-without-a-container-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/harness-tax-audit-lead.webp': { width: 1535, height: 1024 },
  '/images/artwork/amazon-ergo-open-weights-audit-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/minimax-m4-pre-release-audit-lead.webp': { width: 1264, height: 848 },
  '/images/artwork/mid-tier-value-map-lead.webp': { width: 1264, height: 848 },
  '/images/artwork/context-compression-audit-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/shell-decides-approval-screens-comic-1.webp': { width: 1536, height: 1024 },
  '/images/artwork/shell-decides-approval-screens-comic-2.webp': { width: 1536, height: 1024 },
  '/images/artwork/free-tier-depreciation-lead.webp': { width: 1280, height: 853 },
  '/images/artwork/dime-tier-map-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/anthropic-unhobbling-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/gemini-argon-reroute-lead.webp': { width: 1536, height: 1024 },
};
