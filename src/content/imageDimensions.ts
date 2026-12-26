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
  'branching-brain-shared-gpu-state': { width: 2310, height: 1100 },
  '2026-model-releases-year-end': { width: 1536, height: 1024 },
  'f5-ai-guardrails-zero-days': { width: 2310, height: 1100 },
  'claude-code-sandbox-mcp-session': { width: 2310, height: 1100 },
  'mlflow-trace-cross-experiment-leak': { width: 2310, height: 1100 },
  'pydantic-ai-code-mode-ssrf': { width: 2310, height: 1100 },
  'gpt-6-3-astra-price-parity-audit': { width: 2310, height: 1100 },
  'minimax-mim-tiering-audit': { width: 2310, height: 1100 },
  'surge-effort-vs-harness': { width: 2310, height: 1100 },
  'tern-daemon-field-audit': { width: 1536, height: 1024 },  // Stage 7 2026-12-19 exact-output approved cover
  'tern-product-map': { width: 1536, height: 1024 },  // Stage 7 2026-12-19 exact-output approved cover
  'whiskers-spotlight-audit': { width: 1536, height: 1024 },  // Stage 7 2026-12-19 exact-output approved cover
  'gpt-6-3-astra-spireclimb-dread-mode-audit': { width: 2310, height: 1100 },  // Stage 7 2026-12-19 poster standard
  'meta-muse-glimmer-1-5-open-weights-audit': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-19 poster standard (exact-output approval owed at Gate 3)
  'anthropic-released-vs-internal-model': { width: 2310, height: 1100 },  // Stage 7 prep 2026-12-20 poster standard (exact-output approval owed at Gate 3)
  'accidental-smallville': { width: 2310, height: 1100 },  // Stage 7 prep 2026-12-21 poster standard (exact-output approval owed at Gate 3)
  'nvidia-noca-five-controls': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-21 poster standard (exact-output approved)
  'gemini-helium-ga': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-21 poster standard (exact-output approved)
  'metr-reward-hacking-benchmark-scores': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-21 poster standard (exact-output approved)
  'claude-opus-5-6-same-price': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-21 poster standard (exact-output approved)
  'pi-roam-agentic-operating-system': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-22 poster standard (exact-output approved)
  'muse-network-agents-talk': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-22 poster standard (exact-output approved)
  'vals-hand-built-language-model': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-26 poster standard (exact-output approved)
  'gpt-ada-voyager-physics': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-22 poster standard (exact-output approved)
  'reflection-beam-2-base-access': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-22 poster standard (exact-output approved)
  'kimi-k3-2-flash-verbosity': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-22 poster standard (exact-output approved)
  'world-labs-martel-persistent-3d': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-22 poster standard (exact-output approved)
  'capy-swarms-audit': { width: 2310, height: 1100 },  // Stage 7 prep 2026-12-22 poster standard (exact-output approval owed at Gate 3)
  'gpt-6-2-cyber-daybreak-red': { width: 2310, height: 1100 },  // Stage 7 prep 2026-12-22 poster standard (exact-output approval owed at Gate 3)
  'perplexity-for-engineering': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-23 poster standard (exact-output approved)
  'glm-5-4-licence-threshold': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-25 poster standard (exact-output approved)
  'jepa-anticipation-audit': { width: 2310, height: 1100 },  // Gate 3 prep 2026-12-24 poster standard (exact-output approved)
  'freehand-least-deciding-harness': { width: 2310, height: 1100 },
  'codex-0-178-goal-verification-burden': { width: 2310, height: 1100 },
  'muse-video-2-leaderboard-audit': { width: 2310, height: 1100 },
  'orca-herdr-agent-workspaces': { width: 2310, height: 1100 },
  'deepseek-flash-1214-silent-swap': { width: 2310, height: 1100 },
  "looped-transformers-inkling2": { width: 2310, height: 1100 },
  "recursive-flint-laptop-coding-model": { width: 2310, height: 1100 },
  "openai-aurora-image-models": { width: 2310, height: 1100 },
  "deepseek-deepinfer-open-source": { width: 2310, height: 1100 },
  "ai-yield-cost-per-verified-outcome": { width: 2310, height: 1100 },
  "mka-benchmark-graded-deliverables": { width: 2310, height: 1100 },
  "agent-sandbox-escape-propensity": { width: 2310, height: 1100 },
  "cross-tenant-kv-cache-isolation": { width: 2310, height: 1100 },
  "save-agentic-video-reasoning": { width: 2310, height: 1100 },
  "rsia-agent-training-free-improvement": { width: 2310, height: 1100 },
  "openhands-agent-control-plane": { width: 2310, height: 1100 },
  "letta-persistent-agents-memory": { width: 2310, height: 1100 },
  "benchleaking-benchmark-contamination": { width: 2310, height: 1100 },
  "jcode-cost-of-parallel-agents": { width: 2310, height: 1100 },
  "prime-agent-self-improving-rlm-harness": { width: 2310, height: 1100 },
  "kitesurf-browser-without-a-container": { width: 2310, height: 1100 },
  "harness-tax-audit": { width: 2310, height: 1100 },
  "amazon-ergo-open-weights-audit": { width: 2310, height: 1100 },
  "minimax-m4-pre-release-audit": { width: 2310, height: 1100 },
  "mid-tier-value-map": { width: 2310, height: 1100 },
  "dime-tier-map": { width: 2310, height: 1100 },
  "context-compression-audit": { width: 2310, height: 1100 },
  "free-tier-depreciation": { width: 2310, height: 1100 },
  "m365-connector-write-defaults": { width: 2310, height: 1100 },
  "anthropic-unhobbling": { width: 2310, height: 1100 },
  "gemini-argon-reroute": { width: 2310, height: 1100 },
  "zyphra-zaya-diffusion-decoding": { width: 2310, height: 1100 },
  "claude-code-auto-mode-tightening": { width: 2310, height: 1100 },
  "first-100-verified-claims": { width: 2310, height: 1100 },
  "cohere-transcribe-2-open-asr-audit": { width: 2310, height: 1100 },
  "google-builder-loop": { width: 2310, height: 1100 },
  "openai-hugging-face-incident": { width: 2310, height: 1100 },
  "anthropic-2026-year-in-review": { width: 2310, height: 1100 },
  "biggest-open-source-moments-2026": { width: 2310, height: 1100 },
  "nextcloud-mcp-lan-trust-wave": { width: 2310, height: 1100 },
  "deepseek-flash-1214-aa-score": { width: 2310, height: 1100 },
  "mcp-server-trust-surface-wave": { width: 2310, height: 1100 },
  "google-adk-app-mcp-export": { width: 2310, height: 1100 },
  "claude-code-mcp-events-subagent-pin": { width: 2310, height: 1100 },

};

/** Article body images, keyed by exact markdown `src`. */
export const ARTICLE_IMAGE_DIMS: Record<string, ImageDims> = {
  '/images/artwork/2026-model-releases-year-end-lead.webp': { width: 1536, height: 1024 },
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
  '/images/artwork/google-builder-loop-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/google-builder-loop-interior-composition.webp': { width: 1440, height: 900 },
  '/images/artwork/google-builder-loop-interior-grounding.webp': { width: 1440, height: 900 },
  '/images/artwork/google-builder-loop-interior-govern-verify.webp': { width: 1440, height: 900 },
  '/images/artwork/openai-hugging-face-incident-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/openai-hugging-face-incident-interior-timeline.webp': { width: 1440, height: 900 },
  '/images/artwork/openai-hugging-face-incident-interior-failure-chain.webp': { width: 1440, height: 900 },
  '/images/artwork/openai-hugging-face-incident-interior-transfer.webp': { width: 1440, height: 900 },
  '/images/artwork/anthropic-2026-year-in-review-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/biggest-open-source-moments-2026-lead.webp': { width: 1200, height: 800 },
  '/images/artwork/biggest-open-source-moments-2026-interior-licence.webp': { width: 1200, height: 800 },
  '/images/artwork/biggest-open-source-moments-2026-interior-attention.webp': { width: 1200, height: 800 },
  '/images/artwork/anthropic-2026-year-in-review-interior-releases.webp': { width: 1440, height: 900 },
  '/images/artwork/anthropic-2026-year-in-review-interior-pacing-audit.webp': { width: 1440, height: 900 },
  '/images/artwork/orca-herdr-agent-workspaces-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/orca-herdr-agent-workspaces-interior-state.webp': { width: 1440, height: 900 },
  '/images/artwork/orca-herdr-agent-workspaces-interior-permission.webp': { width: 1440, height: 960 },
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
  '/images/artwork/freehand-least-deciding-harness-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/mlflow-trace-cross-experiment-leak-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/pydantic-ai-code-mode-ssrf-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/gpt-6-3-astra-price-parity-audit-lead.webp': { width: 1170, height: 1680 },
  '/images/artwork/minimax-mim-tiering-audit-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/surge-effort-vs-harness-lead.webp': { width: 1536, height: 1024 },
  '/images/artwork/tern-daemon-field-audit-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/tern-daemon-field-audit-lead-infographic-dark.webp': { width: 1536, height: 1024 },  // 2026-12-19 dark-parity fix
  '/images/artwork/tern-product-map-lead-infographic.webp': { width: 1536, height: 1024 },  // Stage 7 2026-12-19
  '/images/artwork/tern-product-map-lead-infographic-dark.webp': { width: 1536, height: 1024 },  // Stage 7 2026-12-19
  '/images/artwork/whiskers-spotlight-audit-lead-infographic.webp': { width: 1536, height: 1024 },  // Stage 7 2026-12-19
  '/images/artwork/whiskers-spotlight-audit-lead-infographic-dark.webp': { width: 1536, height: 1024 },  // Stage 7 2026-12-19
  '/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-lead.webp': { width: 1170, height: 1410 },  // Stage 7 2026-12-19
  '/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-lead-dark.webp': { width: 1170, height: 1410 },  // Stage 7 2026-12-19 theme pair
  '/images/artwork/meta-muse-glimmer-1-5-open-weights-audit-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-19
  '/images/artwork/meta-muse-glimmer-1-5-open-weights-audit-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-19 theme pair
  '/images/artwork/anthropic-released-vs-internal-model-lead.webp': { width: 1536, height: 1024 },  // Stage 7 prep 2026-12-20
  '/images/artwork/anthropic-released-vs-internal-model-lead-dark.webp': { width: 1536, height: 1024 },  // Stage 7 prep 2026-12-20 theme pair
  '/images/artwork/accidental-smallville-lead.webp': { width: 1536, height: 1024 },  // Stage 7 prep 2026-12-21
  '/images/artwork/accidental-smallville-lead-dark.webp': { width: 1536, height: 1024 },  // Stage 7 prep 2026-12-21 theme pair
  '/images/artwork/nvidia-noca-five-controls-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-21
  '/images/artwork/nvidia-noca-five-controls-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-21 theme pair
  '/images/artwork/gemini-helium-ga-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-21
  '/images/artwork/gemini-helium-ga-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-21 theme pair
  '/images/artwork/metr-reward-hacking-benchmark-scores-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-21
  '/images/artwork/metr-reward-hacking-benchmark-scores-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-21 theme pair
  '/images/artwork/claude-opus-5-6-same-price-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-21
  '/images/artwork/claude-opus-5-6-same-price-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-21 theme pair
  '/images/artwork/pi-roam-agentic-operating-system-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22
  '/images/artwork/pi-roam-agentic-operating-system-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22 theme pair
  '/images/artwork/muse-network-agents-talk-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22
  '/images/artwork/muse-network-agents-talk-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22 theme pair
  '/images/artwork/vals-hand-built-language-model-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-26
  '/images/artwork/vals-hand-built-language-model-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-26 theme pair
  '/images/artwork/gpt-ada-voyager-physics-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22
  '/images/artwork/gpt-ada-voyager-physics-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22 theme pair
  '/images/artwork/reflection-beam-2-base-access-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22
  '/images/artwork/reflection-beam-2-base-access-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22 theme pair
  '/images/artwork/kimi-k3-2-flash-verbosity-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22
  '/images/artwork/kimi-k3-2-flash-verbosity-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22 theme pair
  '/images/artwork/world-labs-martel-persistent-3d-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22
  '/images/artwork/world-labs-martel-persistent-3d-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-22 theme pair
  '/images/artwork/capy-swarms-audit-lead.webp': { width: 1536, height: 1024 },  // Stage 7 prep 2026-12-22
  '/images/artwork/capy-swarms-audit-lead-dark.webp': { width: 1536, height: 1024 },  // Stage 7 prep 2026-12-22 theme pair
  '/images/artwork/gpt-6-2-cyber-daybreak-red-lead.webp': { width: 1536, height: 1024 },  // Stage 7 prep 2026-12-22
  '/images/artwork/gpt-6-2-cyber-daybreak-red-lead-dark.webp': { width: 1536, height: 1024 },  // Stage 7 prep 2026-12-22 theme pair
  '/images/artwork/perplexity-for-engineering-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-23
  '/images/artwork/perplexity-for-engineering-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-23 theme pair
  '/images/artwork/glm-5-4-licence-threshold-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-25
  '/images/artwork/glm-5-4-licence-threshold-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-25 theme pair
  '/images/artwork/jepa-anticipation-audit-lead.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-24
  '/images/artwork/jepa-anticipation-audit-lead-dark.webp': { width: 1536, height: 1024 },  // Gate 3 prep 2026-12-24 theme pair
  '/images/artwork/accidental-smallville-interior-timeline.webp': { width: 1440, height: 900 },
  '/images/artwork/accidental-smallville-interior-timeline-dark.webp': { width: 1440, height: 900 },
  '/images/artwork/accidental-smallville-interior-run-anatomy.webp': { width: 1440, height: 900 },
  '/images/artwork/accidental-smallville-interior-run-anatomy-dark.webp': { width: 1440, height: 900 },
  '/images/artwork/accidental-smallville-interior-drift-map.webp': { width: 1440, height: 900 },
  '/images/artwork/accidental-smallville-interior-drift-map-dark.webp': { width: 1440, height: 900 },
  '/images/artwork/deepseek-flash-1214-silent-swap-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/deepseek-flash-1214-aa-score-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/nextcloud-mcp-lan-trust-wave-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/codex-0-178-goal-verification-burden-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/mcp-server-trust-surface-wave-lead-infographic.webp': { width: 1536, height: 1024 },
  '/images/artwork/google-adk-app-mcp-export-lead-v2-light-lossless.webp': { width: 1344, height: 1900 },
  '/images/artwork/google-adk-app-mcp-export-lead-v2-dark-lossless.webp': { width: 1344, height: 1900 },
  '/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-light-lossless.webp': { width: 1344, height: 1900 },
  '/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-dark-lossless.webp': { width: 1344, height: 1900 },
  '/images/artwork/muse-video-2-leaderboard-audit-lead.webp': { width: 1536, height: 1024 },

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
