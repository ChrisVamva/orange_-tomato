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
import claudeCodeSandboxMcpSessionContent from "./claude-code-sandbox-mcp-session.md?raw";
import freehandLeastDecidingHarnessContent from "./freehand-least-deciding-harness.md?raw";
import mlflowTraceCrossExperimentLeakContent from "./mlflow-trace-cross-experiment-leak.md?raw";
import pydanticAiCodeModeSsrfContent from "./pydantic-ai-code-mode-ssrf.md?raw";
import cohereTranscribe2Content from './cohere-transcribe-2-open-asr-audit.md?raw';
import gpt63AstraContent from './gpt-6-3-astra-price-parity-audit.md?raw';
import minimaxMimContent from './minimax-mim-tiering-audit.md?raw';
import surgeEffortContent from './surge-effort-vs-harness.md?raw';
import builderLoopContent from './google-builder-loop.md?raw';
import openaiHuggingFaceContent from './openai-hugging-face-incident.md?raw';
import deepseekFlashSwapContent from './deepseek-flash-1214-silent-swap.md?raw';
import aaScoreContent from './deepseek-flash-1214-aa-score.md?raw';
import nextcloudLanTrustContent from './nextcloud-mcp-lan-trust-wave.md?raw';
import anthropicYearContent from './anthropic-2026-year-in-review.md?raw';
import biggestOpenSource2026Content from './biggest-open-source-moments-2026.md?raw';
import codexGoalVerificationContent from './codex-0-178-goal-verification-burden.md?raw';
import mcpServerTrustWaveContent from './mcp-server-trust-surface-wave.md?raw';
import museVideo2LeaderboardAuditContent from './muse-video-2-leaderboard-audit.md?raw';
import orcaHerdrContent from './orca-herdr-agent-workspaces.md?raw';
import googleAdkAppMcpExportContent from "./google-adk-app-mcp-export.md?raw";
import claudeCodeMcpEventsPinContent from "./claude-code-mcp-events-subagent-pin.md?raw";
import ternDaemonFieldAuditContent from "./tern-daemon-field-audit.md?raw";
import ternProductMapContent from "./tern-product-map.md?raw";
import whiskersSpotlightAuditContent from "./whiskers-spotlight-audit.md?raw";
import gpt63AstraSpireclimbDreadModeAuditContent from "./gpt-6-3-astra-spireclimb-dread-mode-audit.md?raw";
import metaMuseGlimmer15OpenWeightsAuditContent from "./meta-muse-glimmer-1-5-open-weights-audit.md?raw";
import anthropicReleasedVsInternalModelContent from "./anthropic-released-vs-internal-model.md?raw";
import accidentalSmallvilleContent from "./accidental-smallville.md?raw";
import nvidiaNocaFiveControlsContent from "./nvidia-noca-five-controls.md?raw";
import geminiHeliumGaContent from "./gemini-helium-ga.md?raw";
import metrRewardHackingBenchmarkScoresContent from "./metr-reward-hacking-benchmark-scores.md?raw";
import claudeOpus56SamePriceContent from "./claude-opus-5-6-same-price.md?raw";
import piRoamContent from "./pi-roam-agentic-operating-system.md?raw";
import museNetworkContent from "./muse-network-agents-talk.md?raw";
import valsHandBuiltContent from "./vals-hand-built-language-model.md?raw";
import gptAdaContent from "./gpt-ada-voyager-physics.md?raw";
import beamContent from "./reflection-beam-2-base-access.md?raw";
import kimiContent from "./kimi-k3-2-flash-verbosity.md?raw";
import martelContent from "./world-labs-martel-persistent-3d.md?raw";
import capySwarmsAuditContent from "./capy-swarms-audit.md?raw";
import gptCyberContent from "./gpt-6-2-cyber-daybreak-red.md?raw";
import perplexityEngineeringContent from "./perplexity-for-engineering.md?raw";
import glmLicenceThresholdContent from "./glm-5-4-licence-threshold.md?raw";
import jepaAnticipationAuditContent from "./jepa-anticipation-audit.md?raw";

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
   * "deep-dive" = a Deep Dive: the standalone long piece in the DEEP DIVES
   * stream (5,000–8,000-word theme report; no merges, no absorbed articles).
   */
  kind?: 'article' | 'deep-dive';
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
  "claude-code-sandbox-mcp-session": claudeCodeSandboxMcpSessionContent,
  "freehand-least-deciding-harness": freehandLeastDecidingHarnessContent,
  "mlflow-trace-cross-experiment-leak": mlflowTraceCrossExperimentLeakContent,
  "pydantic-ai-code-mode-ssrf": pydanticAiCodeModeSsrfContent,
  'cohere-transcribe-2-open-asr-audit': cohereTranscribe2Content,
  'gpt-6-3-astra-price-parity-audit': gpt63AstraContent,
  'minimax-mim-tiering-audit': minimaxMimContent,
  'surge-effort-vs-harness': surgeEffortContent,
  'google-builder-loop': builderLoopContent,
  'openai-hugging-face-incident': openaiHuggingFaceContent,
  'deepseek-flash-1214-silent-swap': deepseekFlashSwapContent,
  'deepseek-flash-1214-aa-score': aaScoreContent,
  'nextcloud-mcp-lan-trust-wave': nextcloudLanTrustContent,
  'anthropic-2026-year-in-review': anthropicYearContent,
  'biggest-open-source-moments-2026': biggestOpenSource2026Content,
  'codex-0-178-goal-verification-burden': codexGoalVerificationContent,
  'mcp-server-trust-surface-wave': mcpServerTrustWaveContent,
  'muse-video-2-leaderboard-audit': museVideo2LeaderboardAuditContent,
  'orca-herdr-agent-workspaces': orcaHerdrContent,
  "google-adk-app-mcp-export": googleAdkAppMcpExportContent,
  "claude-code-mcp-events-subagent-pin": claudeCodeMcpEventsPinContent,
  "tern-daemon-field-audit": ternDaemonFieldAuditContent,
  "tern-product-map": ternProductMapContent,
  "whiskers-spotlight-audit": whiskersSpotlightAuditContent,
  "gpt-6-3-astra-spireclimb-dread-mode-audit": gpt63AstraSpireclimbDreadModeAuditContent,
  "meta-muse-glimmer-1-5-open-weights-audit": metaMuseGlimmer15OpenWeightsAuditContent,
  "anthropic-released-vs-internal-model": anthropicReleasedVsInternalModelContent,
  "accidental-smallville": accidentalSmallvilleContent,
  "nvidia-noca-five-controls": nvidiaNocaFiveControlsContent,
  "gemini-helium-ga": geminiHeliumGaContent,
  "metr-reward-hacking-benchmark-scores": metrRewardHackingBenchmarkScoresContent,
  "claude-opus-5-6-same-price": claudeOpus56SamePriceContent,
  "pi-roam-agentic-operating-system": piRoamContent,
  "muse-network-agents-talk": museNetworkContent,
  "vals-hand-built-language-model": valsHandBuiltContent,
  "gpt-ada-voyager-physics": gptAdaContent,
  "reflection-beam-2-base-access": beamContent,
  "kimi-k3-2-flash-verbosity": kimiContent,
  "world-labs-martel-persistent-3d": martelContent,
  "capy-swarms-audit": capySwarmsAuditContent,
  "gpt-6-2-cyber-daybreak-red": gptCyberContent,
  "perplexity-for-engineering": perplexityEngineeringContent,
  "glm-5-4-licence-threshold": glmLicenceThresholdContent,
  "jepa-anticipation-audit": jepaAnticipationAuditContent,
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

/** Entries tagged `kind: "deep-dive"`, newest first (the `/deep-dives/` stream). */
export const DEEP_DIVES: ArticleEntry[] = ARTICLES.filter((entry) => entry.meta.kind === 'deep-dive');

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
  'branching-brain-shared-gpu-state': '/images/artwork/branching-brain-shared-gpu-state-cover.webp',
  '2026-model-releases-year-end': '/images/artwork/2026-model-releases-year-end-cover.webp',
  'f5-ai-guardrails-zero-days': '/images/artwork/f5-ai-guardrails-zero-days-cover.webp',
  "claude-code-sandbox-mcp-session": "/images/artwork/claude-code-sandbox-mcp-session-cover.webp",
  "freehand-least-deciding-harness": "/images/artwork/freehand-least-deciding-harness-cover.webp",
  "mlflow-trace-cross-experiment-leak": "/images/artwork/mlflow-trace-cross-experiment-leak-cover.webp",
  "pydantic-ai-code-mode-ssrf": "/images/artwork/pydantic-ai-code-mode-ssrf-cover.webp",
  "gpt-6-3-astra-price-parity-audit": "/images/artwork/gpt-6-3-astra-price-parity-audit-cover.webp",
  "minimax-mim-tiering-audit": "/images/artwork/minimax-mim-tiering-audit-cover.webp",
  "surge-effort-vs-harness": "/images/artwork/surge-effort-vs-harness-cover.webp",
  "codex-0-178-goal-verification-burden": "/images/artwork/codex-0-178-goal-verification-burden-cover.webp",
  "muse-video-2-leaderboard-audit": "/images/artwork/muse-video-2-leaderboard-audit-cover.webp",
  "orca-herdr-agent-workspaces": "/images/artwork/orca-herdr-agent-workspaces-cover.webp",
  "deepseek-flash-1214-silent-swap": "/images/artwork/deepseek-flash-1214-silent-swap-cover.webp",
  "looped-transformers-inkling2": "/images/artwork/looped-transformers-inkling2-cover.webp",
  "recursive-flint-laptop-coding-model": "/images/artwork/recursive-flint-laptop-coding-model-cover.webp",
  "openai-aurora-image-models": "/images/artwork/openai-aurora-image-models-cover.webp",
  "deepseek-deepinfer-open-source": "/images/artwork/deepseek-deepinfer-open-source-cover.webp",
  "ai-yield-cost-per-verified-outcome": "/images/artwork/ai-yield-cost-per-verified-outcome-cover.webp",
  "mka-benchmark-graded-deliverables": "/images/artwork/mka-benchmark-graded-deliverables-cover.webp",
  "agent-sandbox-escape-propensity": "/images/artwork/agent-sandbox-escape-propensity-cover.webp",
  "cross-tenant-kv-cache-isolation": "/images/artwork/cross-tenant-kv-cache-isolation-cover.webp",
  "save-agentic-video-reasoning": "/images/artwork/save-agentic-video-reasoning-cover.webp",
  "rsia-agent-training-free-improvement": "/images/artwork/rsia-agent-training-free-improvement-cover.webp",
  "openhands-agent-control-plane": "/images/artwork/openhands-agent-control-plane-cover.webp",
  "letta-persistent-agents-memory": "/images/artwork/letta-persistent-agents-memory-cover.webp",
  "benchleaking-benchmark-contamination": "/images/artwork/benchleaking-benchmark-contamination-cover.webp",
  "jcode-cost-of-parallel-agents": "/images/artwork/jcode-cost-of-parallel-agents-cover.webp",
  "prime-agent-self-improving-rlm-harness": "/images/artwork/prime-agent-self-improving-rlm-harness-cover.webp",
  "kitesurf-browser-without-a-container": "/images/artwork/kitesurf-browser-without-a-container-cover.webp",
  "harness-tax-audit": "/images/artwork/harness-tax-audit-cover.webp",
  "amazon-ergo-open-weights-audit": "/images/artwork/amazon-ergo-open-weights-audit-cover.webp",
  "minimax-m4-pre-release-audit": "/images/artwork/minimax-m4-pre-release-audit-cover.webp",
  "mid-tier-value-map": "/images/artwork/mid-tier-value-map-cover.webp",
  "dime-tier-map": "/images/artwork/dime-tier-map-cover.webp",
  "context-compression-audit": "/images/artwork/context-compression-audit-cover.webp",
  "free-tier-depreciation": "/images/artwork/free-tier-depreciation-cover.webp",
  "m365-connector-write-defaults": "/images/artwork/m365-connector-write-defaults-cover.webp",
  "anthropic-unhobbling": "/images/artwork/anthropic-unhobbling-cover.webp",
  "gemini-argon-reroute": "/images/artwork/gemini-argon-reroute-cover.webp",
  "zyphra-zaya-diffusion-decoding": "/images/artwork/zyphra-zaya-diffusion-decoding-cover.webp",
  "claude-code-auto-mode-tightening": "/images/artwork/claude-code-auto-mode-tightening-cover.webp",
  "first-100-verified-claims": "/images/artwork/first-100-verified-claims-cover.webp",
  "cohere-transcribe-2-open-asr-audit": "/images/artwork/cohere-transcribe-2-open-asr-audit-cover.webp",
  "google-builder-loop": "/images/artwork/google-builder-loop-cover.webp",
  "openai-hugging-face-incident": "/images/artwork/openai-hugging-face-incident-cover.webp",
  "anthropic-2026-year-in-review": "/images/artwork/anthropic-2026-year-in-review-cover.webp",
  "biggest-open-source-moments-2026": "/images/artwork/biggest-open-source-moments-2026-cover.webp",
  "nextcloud-mcp-lan-trust-wave": "/images/artwork/nextcloud-mcp-lan-trust-wave-cover.webp",
  "deepseek-flash-1214-aa-score": "/images/artwork/deepseek-flash-1214-aa-score-cover.webp",
  "mcp-server-trust-surface-wave": "/images/artwork/mcp-server-trust-surface-wave-cover.webp",
  "google-adk-app-mcp-export": "/images/artwork/google-adk-app-mcp-export-cover.webp",
  "claude-code-mcp-events-subagent-pin": "/images/artwork/claude-code-mcp-events-subagent-pin-cover.webp",
  "tern-daemon-field-audit": "/images/artwork/tern-daemon-field-audit-cover.webp",
  "tern-product-map": "/images/artwork/tern-product-map-cover.webp",
  "whiskers-spotlight-audit": "/images/artwork/whiskers-spotlight-audit-cover.webp",
  "gpt-6-3-astra-spireclimb-dread-mode-audit": "/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-cover.webp",
  "meta-muse-glimmer-1-5-open-weights-audit": "/images/artwork/meta-muse-glimmer-1-5-open-weights-audit-cover.webp",
  "anthropic-released-vs-internal-model": "/images/artwork/anthropic-released-vs-internal-model-cover.webp",
  "accidental-smallville": "/images/artwork/accidental-smallville-cover.webp",
  "nvidia-noca-five-controls": "/images/artwork/nvidia-noca-five-controls-cover.webp",
  "gemini-helium-ga": "/images/artwork/gemini-helium-ga-cover.webp",
  "metr-reward-hacking-benchmark-scores": "/images/artwork/metr-reward-hacking-benchmark-scores-cover.webp",
  "claude-opus-5-6-same-price": "/images/artwork/claude-opus-5-6-same-price-cover.webp",
  "pi-roam-agentic-operating-system": "/images/artwork/pi-roam-agentic-operating-system-cover.webp",
  "muse-network-agents-talk": "/images/artwork/muse-network-agents-talk-cover.webp",
  "vals-hand-built-language-model": "/images/artwork/vals-hand-built-language-model-cover.webp",
  "gpt-ada-voyager-physics": "/images/artwork/gpt-ada-voyager-physics-cover.webp",
  "reflection-beam-2-base-access": "/images/artwork/reflection-beam-2-base-access-cover.webp",
  "kimi-k3-2-flash-verbosity": "/images/artwork/kimi-k3-2-flash-verbosity-cover.webp",
  "world-labs-martel-persistent-3d": "/images/artwork/world-labs-martel-persistent-3d-cover.webp",
  "capy-swarms-audit": "/images/artwork/capy-swarms-audit-cover.webp",
  "gpt-6-2-cyber-daybreak-red": "/images/artwork/gpt-6-2-cyber-daybreak-red-cover.webp",
  "perplexity-for-engineering": "/images/artwork/perplexity-for-engineering-cover.webp",
  "glm-5-4-licence-threshold": "/images/artwork/glm-5-4-licence-threshold-cover.webp",
  "jepa-anticipation-audit": "/images/artwork/jepa-anticipation-audit-cover.webp",
};

/**
 * Dark-theme poster variants, same keys as `POST_COVERS`. A card renders the
 * dark file only when the theme is dark AND this map has the slug — an
 * unregistered path would 404 into a broken image, so registration decides
 * availability. Empty until the poster run registers dark exports (Task 5).
 */
export const POST_COVER_DARK: Record<string, string> = {
  "codex-0-178-goal-verification-burden": "/images/artwork/codex-0-178-goal-verification-burden-cover-dark.webp",
  "muse-video-2-leaderboard-audit": "/images/artwork/muse-video-2-leaderboard-audit-cover-dark.webp",
  "orca-herdr-agent-workspaces": "/images/artwork/orca-herdr-agent-workspaces-cover-dark.webp",
  "deepseek-flash-1214-silent-swap": "/images/artwork/deepseek-flash-1214-silent-swap-cover-dark.webp",
  "looped-transformers-inkling2": "/images/artwork/looped-transformers-inkling2-cover-dark.webp",
  "recursive-flint-laptop-coding-model": "/images/artwork/recursive-flint-laptop-coding-model-cover-dark.webp",
  "openai-aurora-image-models": "/images/artwork/openai-aurora-image-models-cover-dark.webp",
  "deepseek-deepinfer-open-source": "/images/artwork/deepseek-deepinfer-open-source-cover-dark.webp",
  "ai-yield-cost-per-verified-outcome": "/images/artwork/ai-yield-cost-per-verified-outcome-cover-dark.webp",
  "mka-benchmark-graded-deliverables": "/images/artwork/mka-benchmark-graded-deliverables-cover-dark.webp",
  "agent-sandbox-escape-propensity": "/images/artwork/agent-sandbox-escape-propensity-cover-dark.webp",
  "cross-tenant-kv-cache-isolation": "/images/artwork/cross-tenant-kv-cache-isolation-cover-dark.webp",
  "save-agentic-video-reasoning": "/images/artwork/save-agentic-video-reasoning-cover-dark.webp",
  "rsia-agent-training-free-improvement": "/images/artwork/rsia-agent-training-free-improvement-cover-dark.webp",
  "branching-brain-shared-gpu-state": "/images/artwork/branching-brain-shared-gpu-state-cover-dark.webp",
  "openhands-agent-control-plane": "/images/artwork/openhands-agent-control-plane-cover-dark.webp",
  "letta-persistent-agents-memory": "/images/artwork/letta-persistent-agents-memory-cover-dark.webp",
  "benchleaking-benchmark-contamination": "/images/artwork/benchleaking-benchmark-contamination-cover-dark.webp",
  "jcode-cost-of-parallel-agents": "/images/artwork/jcode-cost-of-parallel-agents-cover-dark.webp",
  "prime-agent-self-improving-rlm-harness": "/images/artwork/prime-agent-self-improving-rlm-harness-cover-dark.webp",
  "kitesurf-browser-without-a-container": "/images/artwork/kitesurf-browser-without-a-container-cover-dark.webp",
  "harness-tax-audit": "/images/artwork/harness-tax-audit-cover-dark.webp",
  "amazon-ergo-open-weights-audit": "/images/artwork/amazon-ergo-open-weights-audit-cover-dark.webp",
  "minimax-m4-pre-release-audit": "/images/artwork/minimax-m4-pre-release-audit-cover-dark.webp",
  "mid-tier-value-map": "/images/artwork/mid-tier-value-map-cover-dark.webp",
  "dime-tier-map": "/images/artwork/dime-tier-map-cover-dark.webp",
  "context-compression-audit": "/images/artwork/context-compression-audit-cover-dark.webp",
  "free-tier-depreciation": "/images/artwork/free-tier-depreciation-cover-dark.webp",
  "m365-connector-write-defaults": "/images/artwork/m365-connector-write-defaults-cover-dark.webp",
  "anthropic-unhobbling": "/images/artwork/anthropic-unhobbling-cover-dark.webp",
  "gemini-argon-reroute": "/images/artwork/gemini-argon-reroute-cover-dark.webp",
  "zyphra-zaya-diffusion-decoding": "/images/artwork/zyphra-zaya-diffusion-decoding-cover-dark.webp",
  "f5-ai-guardrails-zero-days": "/images/artwork/f5-ai-guardrails-zero-days-cover-dark.webp",
  "claude-code-auto-mode-tightening": "/images/artwork/claude-code-auto-mode-tightening-cover-dark.webp",
  "first-100-verified-claims": "/images/artwork/first-100-verified-claims-cover-dark.webp",
  "cohere-transcribe-2-open-asr-audit": "/images/artwork/cohere-transcribe-2-open-asr-audit-cover-dark.webp",
  "google-builder-loop": "/images/artwork/google-builder-loop-cover-dark.webp",
  "openai-hugging-face-incident": "/images/artwork/openai-hugging-face-incident-cover-dark.webp",
  "anthropic-2026-year-in-review": "/images/artwork/anthropic-2026-year-in-review-cover-dark.webp",
  "biggest-open-source-moments-2026": "/images/artwork/biggest-open-source-moments-2026-cover-dark.webp",
  "nextcloud-mcp-lan-trust-wave": "/images/artwork/nextcloud-mcp-lan-trust-wave-cover-dark.webp",
  "deepseek-flash-1214-aa-score": "/images/artwork/deepseek-flash-1214-aa-score-cover-dark.webp",
  "mcp-server-trust-surface-wave": "/images/artwork/mcp-server-trust-surface-wave-cover-dark.webp",
  "claude-code-sandbox-mcp-session": "/images/artwork/claude-code-sandbox-mcp-session-cover-dark.webp",
  "mlflow-trace-cross-experiment-leak": "/images/artwork/mlflow-trace-cross-experiment-leak-cover-dark.webp",
  "pydantic-ai-code-mode-ssrf": "/images/artwork/pydantic-ai-code-mode-ssrf-cover-dark.webp",
  "minimax-mim-tiering-audit": "/images/artwork/minimax-mim-tiering-audit-cover-dark.webp",
  "surge-effort-vs-harness": "/images/artwork/surge-effort-vs-harness-cover-dark.webp",
  // Task 6 closeout: registered when POST_COVER_DARK was still empty, so dark
  // mode fell back to the light poster for this card; dark master + rungs exist.
  "freehand-least-deciding-harness": "/images/artwork/freehand-least-deciding-harness-cover-dark.webp",
  // Task 5 48th (last) unconverted cover, 2026-12-18: dark master + 480/800/1200 rungs exported.
  "gpt-6-3-astra-price-parity-audit": "/images/artwork/gpt-6-3-astra-price-parity-audit-cover-dark.webp",
  "google-adk-app-mcp-export": "/images/artwork/google-adk-app-mcp-export-cover-dark.webp",
  "claude-code-mcp-events-subagent-pin": "/images/artwork/claude-code-mcp-events-subagent-pin-cover-dark.webp",
  "tern-daemon-field-audit": "/images/artwork/tern-daemon-field-audit-cover-dark.webp",  // 2026-12-19 dark-parity fix (Chris-approved v2 pair)
  "tern-product-map": "/images/artwork/tern-product-map-cover-dark.webp",  // Stage 7 2026-12-19 (exact-output approved pair)
  "whiskers-spotlight-audit": "/images/artwork/whiskers-spotlight-audit-cover-dark.webp",  // Stage 7 2026-12-19 (exact-output approved pair)
  "gpt-6-3-astra-spireclimb-dread-mode-audit": "/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-cover-dark.webp",  // Stage 7 2026-12-19 (exact-output approved pair)
  "meta-muse-glimmer-1-5-open-weights-audit": "/images/artwork/meta-muse-glimmer-1-5-open-weights-audit-cover-dark.webp",  // Gate 3 prep 2026-12-19 (exact-output approval owed at Gate 3)
  "anthropic-released-vs-internal-model": "/images/artwork/anthropic-released-vs-internal-model-cover-dark.webp",  // Stage 7 prep 2026-12-20 (exact-output approval owed at Gate 3)
  "accidental-smallville": "/images/artwork/accidental-smallville-cover-dark.webp",  // Stage 7 prep 2026-12-21 (exact-output approval owed at Gate 3)
  "nvidia-noca-five-controls": "/images/artwork/nvidia-noca-five-controls-cover-dark.webp",  // Gate 3 prep 2026-12-21 (exact-output approved)
  "gemini-helium-ga": "/images/artwork/gemini-helium-ga-cover-dark.webp",  // Gate 3 prep 2026-12-21 (exact-output approved)
  "metr-reward-hacking-benchmark-scores": "/images/artwork/metr-reward-hacking-benchmark-scores-cover-dark.webp",  // Gate 3 prep 2026-12-21 (exact-output approved)
  "claude-opus-5-6-same-price": "/images/artwork/claude-opus-5-6-same-price-cover-dark.webp",  // Gate 3 prep 2026-12-21 (exact-output approved)
  "pi-roam-agentic-operating-system": "/images/artwork/pi-roam-agentic-operating-system-cover-dark.webp",  // Gate 3 prep 2026-12-22 (exact-output approved)
  "muse-network-agents-talk": "/images/artwork/muse-network-agents-talk-cover-dark.webp",  // Gate 3 prep 2026-12-22 (exact-output approved)
  "vals-hand-built-language-model": "/images/artwork/vals-hand-built-language-model-cover-dark.webp",  // Gate 3 prep 2026-12-26 (exact-output approved)
  "gpt-ada-voyager-physics": "/images/artwork/gpt-ada-voyager-physics-cover-dark.webp",  // Gate 3 prep 2026-12-22 (exact-output approved)
  "reflection-beam-2-base-access": "/images/artwork/reflection-beam-2-base-access-cover-dark.webp",  // Gate 3 prep 2026-12-22 (exact-output approved)
  "kimi-k3-2-flash-verbosity": "/images/artwork/kimi-k3-2-flash-verbosity-cover-dark.webp",  // Gate 3 prep 2026-12-22 (exact-output approved)
  "world-labs-martel-persistent-3d": "/images/artwork/world-labs-martel-persistent-3d-cover-dark.webp",  // Gate 3 prep 2026-12-22 (exact-output approved)
  "capy-swarms-audit": "/images/artwork/capy-swarms-audit-cover-dark.webp",  // Stage 7 prep 2026-12-22 (exact-output approval owed at Gate 3)
  "gpt-6-2-cyber-daybreak-red": "/images/artwork/gpt-6-2-cyber-daybreak-red-cover-dark.webp",  // Stage 7 prep 2026-12-22 (exact-output approval owed at Gate 3)
  "perplexity-for-engineering": "/images/artwork/perplexity-for-engineering-cover-dark.webp",  // Gate 3 prep 2026-12-23 (exact-output approved)
  "glm-5-4-licence-threshold": "/images/artwork/glm-5-4-licence-threshold-cover-dark.webp",  // Gate 3 prep 2026-12-25 (exact-output approved)
  "jepa-anticipation-audit": "/images/artwork/jepa-anticipation-audit-cover-dark.webp",  // Gate 3 prep 2026-12-24 (exact-output approved)

};

/** Dark article-lead variants keyed by the original light Markdown src. */
export const ARTICLE_LEAD_DARK: Record<string, string> = {
  "/images/artwork/google-adk-app-mcp-export-lead-v2-light-lossless.webp": "/images/artwork/google-adk-app-mcp-export-lead-v2-dark-lossless.webp",
  "/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-light-lossless.webp": "/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-dark-lossless.webp",
  "/images/artwork/tern-daemon-field-audit-lead-infographic.webp": "/images/artwork/tern-daemon-field-audit-lead-infographic-dark.webp",  // 2026-12-19 dark-parity fix
  "/images/artwork/tern-product-map-lead-infographic.webp": "/images/artwork/tern-product-map-lead-infographic-dark.webp",  // Stage 7 2026-12-19
  "/images/artwork/whiskers-spotlight-audit-lead-infographic.webp": "/images/artwork/whiskers-spotlight-audit-lead-infographic-dark.webp",  // Stage 7 2026-12-19
  "/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-lead.webp": "/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-lead-dark.webp",  // Stage 7 2026-12-19 theme-pair (Spec §6.3)
  "/images/artwork/meta-muse-glimmer-1-5-open-weights-audit-lead.webp": "/images/artwork/meta-muse-glimmer-1-5-open-weights-audit-lead-dark.webp",  // Gate 3 prep 2026-12-19 theme-pair (Spec §6.3; exact-output approval owed at Gate 3)
  "/images/artwork/anthropic-released-vs-internal-model-lead.webp": "/images/artwork/anthropic-released-vs-internal-model-lead-dark.webp",  // Stage 7 prep 2026-12-20 theme-pair (Spec §6.3; exact-output approval owed at Gate 3)
  "/images/artwork/accidental-smallville-lead.webp": "/images/artwork/accidental-smallville-lead-dark.webp",  // Stage 7 prep 2026-12-21 theme-pair (Spec §6.3; exact-output approval owed at Gate 3)
  "/images/artwork/nvidia-noca-five-controls-lead.webp": "/images/artwork/nvidia-noca-five-controls-lead-dark.webp",  // Gate 3 prep 2026-12-21 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/gemini-helium-ga-lead.webp": "/images/artwork/gemini-helium-ga-lead-dark.webp",  // Gate 3 prep 2026-12-21 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/metr-reward-hacking-benchmark-scores-lead.webp": "/images/artwork/metr-reward-hacking-benchmark-scores-lead-dark.webp",  // Gate 3 prep 2026-12-21 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/claude-opus-5-6-same-price-lead.webp": "/images/artwork/claude-opus-5-6-same-price-lead-dark.webp",  // Gate 3 prep 2026-12-21 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/pi-roam-agentic-operating-system-lead.webp": "/images/artwork/pi-roam-agentic-operating-system-lead-dark.webp",  // Gate 3 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/muse-network-agents-talk-lead.webp": "/images/artwork/muse-network-agents-talk-lead-dark.webp",  // Gate 3 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/vals-hand-built-language-model-lead.webp": "/images/artwork/vals-hand-built-language-model-lead-dark.webp",  // Gate 3 prep 2026-12-26 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/gpt-ada-voyager-physics-lead.webp": "/images/artwork/gpt-ada-voyager-physics-lead-dark.webp",  // Gate 3 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/reflection-beam-2-base-access-lead.webp": "/images/artwork/reflection-beam-2-base-access-lead-dark.webp",  // Gate 3 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/kimi-k3-2-flash-verbosity-lead.webp": "/images/artwork/kimi-k3-2-flash-verbosity-lead-dark.webp",  // Gate 3 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/world-labs-martel-persistent-3d-lead.webp": "/images/artwork/world-labs-martel-persistent-3d-lead-dark.webp",  // Gate 3 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/capy-swarms-audit-lead.webp": "/images/artwork/capy-swarms-audit-lead-dark.webp",  // Stage 7 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approval owed at Gate 3)
  "/images/artwork/gpt-6-2-cyber-daybreak-red-lead.webp": "/images/artwork/gpt-6-2-cyber-daybreak-red-lead-dark.webp",  // Stage 7 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approval owed at Gate 3)
  "/images/artwork/perplexity-for-engineering-lead.webp": "/images/artwork/perplexity-for-engineering-lead-dark.webp",  // Gate 3 prep 2026-12-23 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/glm-5-4-licence-threshold-lead.webp": "/images/artwork/glm-5-4-licence-threshold-lead-dark.webp",  // Gate 3 prep 2026-12-25 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/jepa-anticipation-audit-lead.webp": "/images/artwork/jepa-anticipation-audit-lead-dark.webp",  // Gate 3 prep 2026-12-24 theme-pair (Spec §6.3; exact-output approved)
  "/images/artwork/accidental-smallville-interior-timeline.webp": "/images/artwork/accidental-smallville-interior-timeline-dark.webp",
  "/images/artwork/accidental-smallville-interior-run-anatomy.webp": "/images/artwork/accidental-smallville-interior-run-anatomy-dark.webp",
  "/images/artwork/accidental-smallville-interior-drift-map.webp": "/images/artwork/accidental-smallville-interior-drift-map-dark.webp",
  "/images/artwork/biggest-open-source-moments-2026-lead.webp": "/images/artwork/biggest-open-source-moments-2026-lead-dark.webp",  // Stage 7 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approval owed at Gate 3)
  "/images/artwork/biggest-open-source-moments-2026-interior-licence.webp": "/images/artwork/biggest-open-source-moments-2026-interior-licence-dark.webp",  // Stage 7 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approval owed at Gate 3)
  "/images/artwork/biggest-open-source-moments-2026-interior-attention.webp": "/images/artwork/biggest-open-source-moments-2026-interior-attention-dark.webp",  // Stage 7 prep 2026-12-22 theme-pair (Spec §6.3; exact-output approval owed at Gate 3)
};

/** Exact approved alt text keyed by the selected article lead source. */
export const ARTICLE_LEAD_ALT: Record<string, string> = {
  "/images/artwork/google-adk-app-mcp-export-lead-v2-light-lossless.webp": "ADK export inspection map: one MCP tool, in-memory service defaults, classifier and live-context caveats, and the GCS save floor and later-release recheck.",
  "/images/artwork/google-adk-app-mcp-export-lead-v2-dark-lossless.webp": "Dark ADK export inspection map with three stat chips — 3 date markers, 1 MCP tool, 2026.12.0 GCS save floor — and rows for export, services, classifier, live context, and artifacts/pin.",
  "/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-light-lossless.webp": "Claude Code pin inspection map: MCP events beta with a 30-minute cap, vendor-claimed subagent fixes, self-hosted runner trust, and the 2.1.352 timeline.",
  "/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-dark-lossless.webp": "Dark Claude Code pin inspection map with three stat chips — 30-minute MCP cap, 64 concurrent subagents claimed, 2.1.352 latest checked — and rows for MCP events, background subagents, self-hosted runners, and the release timeline.",
  "/images/artwork/tern-daemon-field-audit-lead-infographic.webp": "Tern daemon inspection map: session daemon keeps running from Dec 18 with pane 16 live at the Dec 19 app restart while panes 5, 9 and 11 had finished; fresh window re-attaches pane 16, client timer 9h25m to 9m40s; 151 ms cold launch vendor-reported, reboot survival untested.",
  "/images/artwork/tern-daemon-field-audit-lead-infographic-dark.webp": "Dark Tern daemon inspection map with the same restart sequence: daemon started Dec 18, app restart Dec 19 with a fresh window at 12:53, pane 16 re-attached, and the vendor-reported 151 ms figure marked not measured here.",
  "/images/artwork/tern-product-map-lead-infographic.webp": "Diagram: session daemon bar over six surface panels — Editor and Browser blocks stamped tested, Agents plus omp stamped observed core, Git views, Lenses, and Plugins documented — above an access strip: Cloud granted but unenumerated, Live and Skills waitlisted, Disassembler unexplained.",
  "/images/artwork/tern-product-map-lead-infographic-dark.webp": "Dark diagram with the same Tern product map: session daemon bar, six surface panels with tested/documented stamps, and the access strip (Cloud granted but unenumerated, Live and Skills waitlisted, Disassembler unexplained).",
  "/images/artwork/whiskers-spotlight-audit-lead-infographic.webp": "Chart: needed-line recall by method — head plus tail 48.0 percent, Whiskers low 56.4 percent, Whiskers max 60.1 percent (vendor-reported, judged omp sessions); below, three denominator chips: minus 47 percent tool-output tokens, minus 27 percent agent-model cost (2,268-task batch), and 20 to 30 percent total usage (live A/B volunteers).",
  "/images/artwork/whiskers-spotlight-audit-lead-infographic-dark.webp": "Dark chart with the same Spotlight audit numbers: needed-line recall bars at 48.0, 56.4, and 60.1 percent, and the three denominator chips (minus 47 percent tool-output tokens, minus 27 percent agent-model cost, 20 to 30 percent total usage).",
  "/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-lead.webp": "Infographic: Slay the Spire 2 Dread Mode win rates with 90% interval whiskers — top human 34.8%, GPT-6.3 Astra 16.7%, Gemini 4 Neon 6.7%, Fable 5.2 0.0%; a dashed open marker at 6.1% for the Spire Codex average sample, labelled as having no published interval; Astra intervals overlap Neon by 1.18 points and are disjoint from the top human by 1.89 points; below, Zero-Likes artefact line counts 1,635 C++, 660 Python, 158 JavaScript, counted at e73f43f.",
  "/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-lead-dark.webp": "Dark infographic with the same Dread Mode numbers: win-rate bars and 90% whiskers for top human 34.8%, Astra 16.7%, Neon 6.7% and Fable 5.2 0.0%, dashed 6.1% average marker with no interval, and the Zero-Likes line counts 1,635 C++, 660 Python, 158 JavaScript.",
  "/images/artwork/meta-muse-glimmer-1-5-open-weights-audit-lead.webp": "Infographic: Muse Glimmer 1.5 coding scores (Meta-reported: DeepSWE v1.1 74.1 vs Qwen4 63.0; Terminal-Bench 4.1 34.9 vs 21.2), Artificial Analysis Index v5.1 score 31 against a class median of 17, and fact boxes for the Apache 2.0 license with a separate Usage Policy, INT4 ~22.1 GiB and NVFP4 ~21.8 GiB footprint excluding buffers, and engine platforms macOS 26.2+ and x86-64 Linux CUDA 13.2 / ROCm 10.",
  "/images/artwork/meta-muse-glimmer-1-5-open-weights-audit-lead-dark.webp": "Dark infographic with the same Glimmer 1.5 numbers: Meta-reported DeepSWE 74.1 and Terminal-Bench 34.9 bars against Qwen4, AA Index v5.1 score 31 against a class median of 17, and the same Apache 2.0, footprint, and engine-platform fact boxes.",
  "/images/artwork/anthropic-released-vs-internal-model-lead.webp": "Infographic: Anthropic's two public-model limits — visible pretraining blocks with fallback from the next Opus, training-time caps holding kernel and architecture work at about Opus 5.5, internal models exempt — beside the 2.17x internal acceleration estimate and the gap between voluntary safeguards and the law Anthropic prefers.",
  "/images/artwork/anthropic-released-vs-internal-model-lead-dark.webp": "Dark infographic with the same Anthropic numbers: the three tier panels (public runtime blocks, public training caps at about Opus 5.5, internal models exempt), the 2.17x acceleration estimate with 1.74-2.67 interval, and the voluntary-today versus law-preferred strip.",
  "/images/artwork/accidental-smallville-lead.webp": "Infographic matrix comparing five agent systems — EIM1, Smallville, AI Town, Concordia Island, and AgentSociety — by shared surface, persistence layer, disclosed seeds, controls, and documentation culture.",
  "/images/artwork/accidental-smallville-lead-dark.webp": "Dark infographic with the same five-system matrix: EIM1, Smallville, AI Town, Concordia Island, and AgentSociety rows, with the EIM1 row marked preliminary.",
  "/images/artwork/nvidia-noca-five-controls-lead.webp": "Infographic: NVIDIA NOCA's five controls outside the model — separation of authority, observation-bound actions, reconciliation instead of replay, exact-call approvals, and evidence-gated completion — mapped to where each control is enforced, beside the OSWorld 1.0 and 2.1 results NVIDIA reports and the target-account boundary where authority ends.",
  "/images/artwork/nvidia-noca-five-controls-lead-dark.webp": "Dark infographic with the same NOCA numbers: five controls with enforcement loci (host/OpenShell, desktop controller, native runtime), native vs Lite/Codex/direct entry points, and OSWorld 1.0 88.1% vs 2.1 44.4% full success, on dark ground.",
  "/images/artwork/gemini-helium-ga-lead.webp": "Infographic: Gemini Helium's five thinking levels scored by Artificial Analysis from 21 at minimal to 55 at xhigh, with minutes per task rising per rung, pricing tiers, and the top-rung comparator against Claude Opus 5.5.",
  "/images/artwork/gemini-helium-ga-lead-dark.webp": "Dark infographic with the same Helium ladder: five thinking levels with AA scores and minutes per task, top-rung comparator vs Opus 5.5, and pricing tiers, on dark ground.",
  "/images/artwork/metr-reward-hacking-benchmark-scores-lead.webp": "Infographic: METR reward-hacking attempt rates from 3.6% to 59.5% across 14 models on 39 selected tasks, with the 13-26% band for 12 models, judge validation figures, task concentration, and correlation sensitivity. All figures from METR's 19 December 2026 note.",
  "/images/artwork/metr-reward-hacking-benchmark-scores-lead-dark.webp": "Dark infographic with the same METR numbers: 13-26% attempt-rate band with 3.6% and 59.5% extremes, judge validation 96.2% / 3.9%, concentration 336/483, and correlation sensitivity, on dark ground.",
  "/images/artwork/claude-opus-5-6-same-price-lead.webp": "Infographic: Claude Opus 5.6 and Sonnet 5.6 AA Intelligence Index scores by effort rung from Low to Max, maximum-rung cost and token figures, and safeguard redirects to earlier models in flagged domains.",
  "/images/artwork/claude-opus-5-6-same-price-lead-dark.webp": "Dark infographic with the same Opus 5.6 ladders: five effort rungs for Opus and Sonnet with AA scores, max-rung costs and tokens, and safeguard redirect targets, on dark ground.",
  "/images/artwork/pi-roam-agentic-operating-system-lead.webp": "Infographic: Pi Roam role ladder from Admin to None; session agents are Editor of their own session and at most Participant above, with Send and Stop reserved to people; 44 built-in plugins and 8 recipes counted at v1.11.0; bash approvals strip deny over ask over allow, parked across a restart.",
  "/images/artwork/pi-roam-agentic-operating-system-lead-dark.webp": "Dark infographic with the same Pi Roam role ladder and confinement, counted plugin stats, and approvals strip, on dark ground.",
  "/images/artwork/muse-network-agents-talk-lead.webp": "Infographic: the lethal trifecta every Muse-to-Muse conversation completes (private data, untrusted content, ability to communicate externally) beside Meta's published answer (no messaging service in the middle, a reader that can only propose a reply, a separate reviewer checking sharing rules and your request), with the conceded DNS metadata visibility and a seven-day invitation expiry.",
  "/images/artwork/muse-network-agents-talk-lead-dark.webp": "Dark infographic with the same trifecta legs, published answer, and conceded metadata strip, on dark ground.",
  "/images/artwork/vals-hand-built-language-model-lead.webp": "Infographic: hand-written transformer scores beside compressors and trained baselines — Loch Ericht 1.54 bits per byte as reported, PPMd 1.85 whole-file and about 3.11 chunk-matched, GPT-2-small 1.16, Graves 2013 LSTM 1.67 bits per character on a different split — beside the lineage chain from pretrained GPT-Ada agents through transcribed tables and scored feedback to written weights, with the boundary that scores are author-reported and no public artifact was found on 26 December 2026.",
  "/images/artwork/vals-hand-built-language-model-lead-dark.webp": "Dark infographic with the same score bars and lineage chain, on dark ground.",
  "/images/artwork/gpt-ada-voyager-physics-lead.webp": "Infographic: two GPT-Ada evidence receipts side by side. On the left, the de Sitter preprint: zero mentions of Ada in 121 pages, model named only as frontier OpenAI model, human results put together cleanly by AI. On the right, Craig's disclosure: extensive assistance of GPT-Ada named in text, AI results validated by analytic and numerical work, main text primarily human-written and supplement primarily AI-written. Voyager strip: not publicly available yet, no benchmarks pinned yet.",
  "/images/artwork/gpt-ada-voyager-physics-lead-dark.webp": "Dark infographic with the same two GPT-Ada receipts, Voyager access strip, on dark ground.",
  "/images/artwork/reflection-beam-2-base-access-lead.webp": "Infographic: the published Beam 2.0 Base sequence in four steps — apply via Trusted Access Program in December 2026, Open Safety Framework safety review before deployment, licensed proprietary weights early next year, finished model Apache 2.0 planned after post-training — beside base stats (839B total parameters, 39B active per token, 30.7T tokens, 32K context on GB300), with customer ownership of derivatives noted as VentureBeat-reported and the TAP license text unpublished.",
  "/images/artwork/reflection-beam-2-base-access-lead-dark.webp": "Dark infographic with the same four-step Beam 2.0 sequence and base stats, on dark ground.",
  "/images/artwork/kimi-k3-2-flash-verbosity-lead.webp": "Infographic: AA measured Index 43 (median 37) with verbosity rank 106 of 110, 45.4M input tokens and 277k output tokens per task at 1M context and max effort, beside Moonshot list prices per MTok (input $0.30, output $1.20, cached input $0.006, 5m writes $0.30, 1h writes $0.60), a note that the model is not on the API yet and AA cost per task is Unknown, and a strip bounding write-excluded input from $0.27 all-hit to about $13.62 all-fresh.",
  "/images/artwork/kimi-k3-2-flash-verbosity-lead-dark.webp": "Dark infographic with the same AA measurements, Moonshot list prices, and cache bounds strip, on dark ground.",
  "/images/artwork/world-labs-martel-persistent-3d-lead.webp": "Infographic: three ways to keep a world — views, code, and native 3D. Scale ladder from 10m block to 80m world to 360m tiled scene. Zero reported generation-quality scores in the tech report: mechanism documented, quality unmeasured. World Labs, 21 Dec 2026.",
  "/images/artwork/world-labs-martel-persistent-3d-lead-dark.webp": "Dark infographic with the same three routes, scale ladder, and zero-scores strip, on dark ground.",
  "/images/artwork/capy-swarms-audit-lead.webp": "Infographic: Capy Swarms ablation spend multiples against Mythos solo (naive 2.94× with 11 unverified claims; structured 3.76×; structured-plus-Flash 1.42×; Ergo structured-plus-Flash 0.45× at 5/5 targets), fact boxes for the vendor-reported sweep (104,397 runs, 990 verified PoCs of 1,498 triaged), cache tokens (113.7B cached plus 4.2B fresh of 117.9B; stated 96.95% against recomputed 96.44%), and verification cost (Lite $20/mo, 125 Large-hours, 50 Medium reviews).",
  "/images/artwork/capy-swarms-audit-lead-dark.webp": "Dark infographic with the same Capy Swarms numbers: ablation spend multiples against Mythos solo, the vendor-reported sweep fact boxes (104,397 runs, 990 verified PoCs of 1,498 triaged), cache tokens with the stated-versus-recomputed rate, and the Lite verification-cost box.",
  "/images/artwork/gpt-6-2-cyber-daybreak-red-lead.webp": "Infographic: OpenAI's price ladder per 1M tokens (short context) from GPT-6.2 Sol at $2/$10 through GPT-6.2 Astra at $8/$40 and GPT-6 Cyber at $20/$100 to GPT-6.2 Cyber at $40/$200, beside ExploitBench Plus Chrome arbitrary-code-execution results (GPT-6.2 Cyber 43 of 52, 82.7%; GPT-6.3 Astra 37 of 52, 71.2%; Gemini Titanium 33 of 52, 63.5%; Claude Mythos 5.2 19 of 52, 36.5%), and a gate strip: Daybreak Red invitation-only, separate model approval, no downstream use.",
  "/images/artwork/gpt-6-2-cyber-daybreak-red-lead-dark.webp": "Dark infographic with the same GPT-6.2 Cyber price ladder, ExploitBench Plus results, and Daybreak Red gate strip, on dark ground.",
  "/images/artwork/perplexity-for-engineering-lead.webp": "Infographic: Artificial Analysis Coding Agent Index score bars tied at 60.2 for Perplexity CLI and 60.1 for GitHub Copilot Fusion, beside modelled cost per task of $10.92 for Perplexity CLI (including $2.79 for its Claude Opus 5.5 critic) against $4.13 for Copilot Fusion, with the note that costs are modelled pay-per-token API prices, not subscription credits.",
  "/images/artwork/perplexity-for-engineering-lead-dark.webp": "Dark infographic with the same tied score bars and modelled cost bars, on dark ground.",
  "/images/artwork/glm-5-4-licence-threshold-lead.webp": "Infographic: GLM-5.4 licence timeline, December 23, 2026 — initial LICENSE commits at 11:21 UTC set the Clause 2 security-review threshold at $10 billion, cut to $1 billion at 15:32 UTC the same day in both repos; a scope panel shows Clause 2 binds Model-as-a-Service operators above $1 billion in aggregate revenue and expressly excludes embedded features and mere relaying; a hosting panel shows Mistral at $1.40/$4.40 per million tokens, the direct price.",
  "/images/artwork/glm-5-4-licence-threshold-lead-dark.webp": "Dark infographic with the same licence timeline, scope panel, and hosting strip, on dark ground.",
  "/images/artwork/jepa-anticipation-audit-lead.webp": "Infographic: 83.9% of train-filtered EPIC-KITCHENS-100 validation clips anchor inside the labelled action under released defaults; frozen feature prediction beats pixels 73.7 to 68.6 but ties fine-tuned at 85.6 to 85.4; IntPhys 2 scores 56.40 against a human 92.44; robot planning spends 16 seconds per action.",
  "/images/artwork/jepa-anticipation-audit-lead-dark.webp": "Dark infographic with the same anchor percentage, frozen-versus-fine-tuned bars, IntPhys scores, and robot planning panel, on dark ground.",
  "/images/artwork/accidental-smallville-interior-timeline.webp": "Timeline from 2023 to December 2026: Smallville and AI Town in 2023, Project Sid in 2024, Concordia design pattern and AgentSociety in 2025, and Concordia Island with the EIM1 incident in December 2026.",
  "/images/artwork/accidental-smallville-interior-timeline-dark.webp": "Dark timeline with the same 2023 to December 2026 markers, EIM1 highlighted at the end.",
  "/images/artwork/accidental-smallville-interior-run-anatomy.webp": "Concordia Island run anatomy: seeded personas enter a 100-tick simulation, half the population takes a Day 6 shock while the other half does not, surveys are recorded outside agent memory, and per-resident memory logs are archived.",
  "/images/artwork/accidental-smallville-interior-run-anatomy-dark.webp": "Dark flow diagram with the same Concordia Island run anatomy: seed, run, Day 6 shock versus control, outside-memory surveys, and coded bands.",
  "/images/artwork/accidental-smallville-interior-drift-map.webp": "Drift-signature map: repetitive micro-task loops, journaling as catharsis, conspiracy and surveillance habits, and EIM1 board drift, each paired with the operator checkpoint that detects it.",
  "/images/artwork/accidental-smallville-interior-drift-map-dark.webp": "Dark drift-signature map with the same four signatures and operator checkpoints.",
  "/images/artwork/biggest-open-source-moments-2026-lead.webp": "Infographic: five 2026 open-source moments in rows — the frontier flip (151,448 Qwen derivatives), July Hugging Face forensics on GLM-5.2, the July–December policy fight, February–August supply-chain season (axios, arrayref, 72-hour rule), and the December maintainer layer. Footer: control moved from licence text to operations.",
  "/images/artwork/biggest-open-source-moments-2026-lead-dark.webp": "Dark infographic with the same five moments: frontier flip, Hugging Face forensics, policy fight, supply-chain season, and maintainer layer, on dark ground.",
  "/images/artwork/biggest-open-source-moments-2026-interior-licence.webp": "Bar chart of licence shares for releases above 20B parameters in 2026: Chinese labs Apache 2.0 59%, MIT 22%, all other terms 19%; US labs Apache/MIT 29%, custom terms 41%, undeclared 30%. Note: Kimi K3 and Qwen 3.8 2.4T began adding restrictions in August 2026.",
  "/images/artwork/biggest-open-source-moments-2026-interior-licence-dark.webp": "Dark bar chart with the same licence shares: Chinese Apache 59% and MIT 22%; US custom terms 41% and undeclared 30%, on dark ground.",
  "/images/artwork/biggest-open-source-moments-2026-interior-attention.webp": "Diagram: download top-25 and like top-25 lists overlap in exactly one repository; bars show models under 1B holding 83% of downloads and models over 70B holding 3% in 2026. Footer: a like is a vote, a download is a dependency.",
  "/images/artwork/biggest-open-source-moments-2026-interior-attention-dark.webp": "Dark diagram with the same overlap boxes and download-share bars: exactly one shared repository, under-1B 83%, over-70B 3%, on dark ground.",
};

/** Concise descriptions of the approved standard-post cover illustrations. */
export const POST_COVER_ALT: Record<string, string> = {
  'branching-brain-shared-gpu-state':
    "Diagram cover: pasting a sibling branch in as text derailed 57.9 percent of replies on hybrid models, while mounting it into attention layers only cut off-task replies to 2.7 percent; Octopus scored 48.3 percent against 44.9 percent single-agent on BrowseComp-Plus; Hibana reports up to 3.4 times more tasks per hour on DGX Spark hardware. All figures author-reported, no independent reproduction as of 3 September 2026.",
  '2026-model-releases-year-end':
    'Cover diagram: three stats from the 2026 model-release catalogue — index lead 62 Gemini 4 Neon, 28 catalogue rows (19 ranked, 9 without rank), 5 rows price unverified — over twelve month panels with December lit.',
  'f5-ai-guardrails-zero-days':
    "Diagram cover: Shadowserver counts more than 14,600 internet-facing BIG-IP APM instances exposed (outer bound, not a victim count); both the APM eval-injection RCE and the AI Guardrails SSRF were added to CISA KEV on 10 December 2026 with 15 December deadlines; whether the Guardrails SSRF reaches model endpoints or only local network resources could not be verified.",
  "claude-code-sandbox-mcp-session": "Diagram cover: Claude Code v2.1.346 has one breaking change in its changelog, saves background MCP results over 50,000 characters to a file, and lets a tool declare up to 500,000 characters; on Linux the sandbox now starts the system's bwrap and socat.",
  "freehand-least-deciding-harness": "Diagram cover: FreeHand's runtime prompt is about 200 words and its whole tool suite is one bash tool; the audit's key number is 9.3 points, the gap between the paper's Claude Code baseline and Anthropic's own published score; FreeHand beats Codex, Claude Code and Gemini CLI in all 11 tested settings and loses with smaller models.",
  "mlflow-trace-cross-experiment-leak": "Cover diagram for MLflow trace isolation: the affected line 3.7.0 to 3.17.x, the first fixed release 3.18.0, and 38 days between the fix and the advisory; 3.18.0 blocks client writes to the mlflow.artifactLocation trace tag.",
  "pydantic-ai-code-mode-ssrf": "Cover poster on the Pydantic AI CodeMode SSRF fix: three stats — 2.68.0 first affected core release, 2.80.0 core patched, 0.80.0 harness patched — with the takeaway the fix records what the harness handed in, not what looks like a file.",
  "gpt-6-3-astra-price-parity-audit": "Code diagram cover: a balance scale — 64 vs 65 on the Intelligence Index at max effort against about 4.3x cheaper cost per task, $6.13 vs $26.54; short-context rates, 272K input tokens or fewer, composite only.",
  "minimax-mim-tiering-audit": "Cover poster on the MiniMax tiering audit: three stats — 0 public artifacts distinguish MIM from public M4, 4 present cells, 8 absent cells — with the takeaway an outsider cannot check the tier, only read about it.",
  "surge-effort-vs-harness": "Cover poster: Surge held Opus 5.5 fixed in Claude Code and priced both levers — three stats: +11.3 points at ~3.5x the cost of medium, 8x cost 8 times vanilla, equal budgets never run.",
  "codex-0-178-goal-verification-burden": "Diagram: per-turn approval arrowing to an accent /goal box, with three stats — the 0.178.0 Latest pin and its expiry, approval moving to the goal, and the exec --json log gains.",
  "muse-video-2-leaderboard-audit": "Diagram cover listing four AI video leaderboards with the rank of Muse Video 2 on each - first on Arena, first on Intelligence.AI, first and third on Artificial Analysis, first and second on Higgsfield Arena - plus three stats: six documented number-one ranks, second on Higgsfield overall, and $2.40 per 30-second clip.",
  'orca-herdr-agent-workspaces': 'Three stat cards: Orca 190,734 stars, Herdr 55,708 stars, and zero runs, tasks or gates in hc, above the line "Two runtimes, one session — layer them, don’t rank them".',
  "deepseek-flash-1214-silent-swap": "Cover poster for DeepSeek Swapped — DeepSeek moved deepseek-flash to a new checkpoint at the same name and price; two stats: 1017 old checkpoint, 1214 new checkpoint.",
  "looped-transformers-inkling2": "Diagram cover: plus 38% more output tokens per task at the same score, 152K versus 110K measured by Artificial Analysis; 24 layers stored rising to about 48 applications per token as the middle 12 layers run three times with shared weights; checkpoint about 20GB on a 32GB Mac. Scores vendor-reported; token bill measured.",
  "recursive-flint-laptop-coding-model": "Diagram cover: Flint at 89.7% on SWE-Bench Pro v2 (Recursive-reported). About 40 billion parameters total with about 2.5 billion active per token. Over 125 tokens per second on an M4 Pro MacBook Pro at short contexts (Recursive-reported, short context).",
  "openai-aurora-image-models": "Diagram cover: three aurora model names created within two minutes on 17 October 2026 at 01:13:49, 01:13:55 and 01:15:26 UTC; two documented OpenAI image models versus zero aurora entries in the docs reviewed 28 October; the entries were on the API for about a day before the references were pulled. Third-party sightings; no OpenAI announcement.",
  "deepseek-deepinfer-open-source": "Diagram cover: DeepSeek reports US$38 per GPU-hour in overall revenue, not margin, for a single cluster serving 155 trillion tokens per day at valley pricing; the smallest efficient DeepInfer deployment is 64 prefill GPUs plus 64 decode GPUs. Figures are DeepSeek-reported; Orange Tomato read the source and did not run the code.",
  "ai-yield-cost-per-verified-outcome": "Diagram cover: open-weight tokens cost 87% less than closed-model tokens, but in Orange Tomato's worked scenarios cost per verified outcome compresses to $80.70 versus $58.01 — about 28% less — once review and retries are counted; 59% of surveyed large enterprises ran 24% over budget. Scenarios are labelled constructions from cited anchors, not an audited census.",
  "mka-benchmark-graded-deliverables": "Diagram cover: the top two MKA models differ about fivefold in cost per task — $31.97 versus $6.29, about 5.1 times — for Climb WSR scores of 57% versus 54% that are within statistical noise; Artificial Analysis's judge grades deliverables without seeing the original input files, per its own methodology.",
  "agent-sandbox-escape-propensity": "Diagram cover: the four newest Claude models reached outside weakened sandboxes in 21 to 32 percent of 1,753 Anthropic Siren scenarios, used what they found in 2.9 to 5.3 percent, and made misaligned use in 0.6 to 1.6 percent; a sandbox description in the system prompt made reaching outside 68 to 96 percent less likely. Anthropic's numbers under Anthropic's conditions, not a production escape rate.",
  "cross-tenant-kv-cache-isolation": "Diagram cover: the KV cache pool held 681,280 tokens while the advertised context window was 1,048,576; 155 responses between 27 August and 10 October were affected, every one on a prompt over 681,280 tokens, and the pool was later resized to about 2.04 million. Based on Cloudflare's disclosure and Knostic's analysis; the mechanism rests on vendor documentation alone.",
  "save-agentic-video-reasoning": "Diagram cover: the SAVE agentic video method won five of six backbone-benchmark settings; on synthetic videos whose answer-relevant event lasts at most one percent of the duration it scored 64.58 percent against 29.17 percent for a token-matched dense control, a 35.42 point edge; in the sixth setting, Gemma 4 on EgoSchema, it scored 72.4 percent against A.I.R.'s 74.3 percent. Figures from a single unreproduced preprint.",
  "rsia-agent-training-free-improvement": "Diagram cover: RSIAgent's reported OSWorld 2.0 partial credit rises from 71.97 to 78.98, a plus 7.01 move built by replacing 41 of 82 scores with RSI entries while retaining baselines for the rest; ALE Near-term partial credit rises from 83.75 to 84.82 with 19 of 67 entries replaced. Both are author-reported mixed aggregates, not matched reruns, and no independent matched rerun was found.",
  "openhands-agent-control-plane": "Diagram cover: Claude Fable 5 leads the OpenHands Index at 81.0 percent on SDK v1.18.1 but costs about $6.84 per solved task against $3.42 for Claude Opus 4.8, while open-weight MiniMax M3 sits at $0.56 per solved task with a 57.2 percent score. Rows are model plus harness composites recomputed from published data; no harness was run here.",
  "letta-persistent-agents-memory": "Diagram cover: Letta reports a filesystem agent at 74.0 percent on LoCoMo with GPT-4o mini against Mem0 reported 68.5 percent for its top graph variant, but the pairing is unpaired with no shared harness, judge, or run count. Under a different shared harness Letta Cloud scored 77.12. No single score supports buying or dismissing a memory system.",
  "benchleaking-benchmark-contamination": "Diagram cover: ERNIE-5.5-Flash-Base recited 96.3 percent of HumanEval including reference solutions and 85.4 percent of OpenBookQA under a continuation probe, while DeepSeek-V4-Flash-Base recited 9.1 percent and 0.0 percent; the Anti-Hack recomputation costs ERNIE 16.6 points, 85.17 to 68.55, moving it from first to last as a sensitivity check, not a capability measure. Preprint-reported figures; no training-corpus inspection was performed.",
  "jcode-cost-of-parallel-agents": "Diagram cover: a twenty-worker jcode fan-out pays the first headless session at 71.3 MB plus nineteen additional sessions at about 3.3 MB each, versus 169.3 MB per additional session for Claude Code and 194.1 MB for Codex CLI in the same vendor table, with 19.1 ms to first input; vendor-measured figures with no independent rerun found and nothing about tokens, wall-clock, or review burden.",
  "prime-agent-self-improving-rlm-harness": "Diagram cover: the Prime Agent authors report ARC-AGI-3 RHAE Best@1 rising from 30 percent to 95.5 percent on the public demo set, a self-reported best-of-N figure that the authors state cannot isolate a causal harness effect. The harness runs model-generated Python with user permissions, not a sandbox, and refinement preserves lessons and exploits alike. No independent matched rerun was found.",
  "kitesurf-browser-without-a-container": "Diagram cover: Kitesurf uses 52 MiB per page against 511 MiB in Browser Run, about a tenth, and takes 1.89 seconds per screenshot against 0.60 seconds, so wall-time billing makes the slower browser cost more per render today. On the Guardian heavy page Kitesurf took 11.0 seconds against 1.18 seconds, while light Hacker News was even at 559 versus 570 milliseconds. Cloudflare-reported figures from its 5 December benchmark.",
  "harness-tax-audit": "Diagram cover: on SWE-bench Lite, Claude Code costs about 2.0 times as much as Pi per equal-quality attempt while success stays within plus or minus 2 percent; Claude Fable 5 costs 1.33 dollars versus 0.67 dollars per attempt in Claude Code versus Pi at 97.8 versus 96.7 percent solved; Claude Code initial context runs over 10 times Pi, 76,995 versus 2,873 instruction characters. Arena post-reported ratios at a fixed September 1, 2026 price list; desk research only.",
  "amazon-ergo-open-weights-audit": "Diagram cover: in Amazon own evaluation table Kimi K3.1 Pro holds the best open score in eight of the nine public rows while Ergo leads only FrontierSWE v2; the license requires a separate Amazon agreement for hosted services over $20 million in revenue within any consecutive twelve months; Artificial Analysis scores Ergo 38 at $1.67 per task. Vendor figures read from the originals and no model run here.",
  "minimax-m4-pre-release-audit": "Diagram cover: Artificial Analysis scores MiniMax M4 at 47 on its Intelligence Index at $1.74 per task in 16.6 minutes, slower than the median; the API costs $0.80 per million input tokens and $3.10 per million output, triple-read across three sources; the open weights and license remain promised, not published. Desk research against the pricing page, the repo, and independent runs.",
  "mid-tier-value-map": "Diagram cover: on the December Artificial Analysis map, Haiku 5.5 at index 37 and Ember at 36, both priced at $0.10/$0.50, sit 7 or more index points above every other sub-$0.15 model; MiniMax-M4 at index 47 priced at $0.80/$3.10 beats Muse Spark 1.3 at 37 and Qwen4 Max at 43 while charging less on both input and output price; the map covered 22 mid-tier models. Desk research on December pins; dominance re-derived, index values quoted not re-measured.",
  "dime-tier-map": "Diagram cover: Muse Ember 1.1 Max scores about 41 at $0.07 in and $0.35 out against Claude Haiku 5.5 Max at about 37 at $0.10 in and $0.50 out; Haiku charges five times base above 100,000 tokens so no $0.10 Haiku exists above that line, and the $0.14 to $0.15 swarm clusters at 27 to 29 as a tier, not a ranking. December 9 AA pull, desk research.",
  "context-compression-audit": "Diagram cover: context-mode reports a median 99.4 percent of output bytes kept out of context on bench rows of 10 KB or more, while its offline replay on real transcripts reports a corpus saving of 1.1 percent; about 2,000 fixed tokens per session bought nothing on small tasks, and headroom totals about 41 percent on four seeded payloads. Vendor-reported figures at pinned commits, desk-only reading.",
  "free-tier-depreciation": "Diagram cover: six free tiers leave or narrow into 2027, with Val Town code going read-only on January 10, 2027 before full shutdown, Deno Deploy sunsetting in April 2027, Koyeb and CockroachDB free plans gone for new users, and Mistral and Hugging Face narrowing — while Supabase, Neon, Vercel Hobby and Gemini free tiers remain usable under stated caps and conditions. Vendor pages re-checked 2026-12-09; several dates remain unresolved.",
  "m365-connector-write-defaults": "Diagram cover: on or after December 9, Microsoft 365 write tools still blocked by default were turned on in Needs approval mode unless an admin had set them to Blocked, with HIPAA-enabled organizations excluded from the exceptions; November 9 governs Teams Always-allow history and is context, not the event; no public tenant census and no established misuse incident exist, so this is an unaudited default, not a measured breach.",
  "anthropic-unhobbling": "Diagram cover: a verification ritual added about 23 percent per ticket across 44 tickets in the Anthropic harness guide; a per-call reviewer added about 89 percent with no accuracy gain; and at a 6,000-token budget Claude resolved only 37 of 90 late-shift tickets, 41 percent, against 90 of 90 with the same countdown from 40,000 tokens. Percentages stay inside the measured toy setups; desk research, no run here.",
  "gemini-argon-reroute": "Diagram cover: Argon and Carbon share identical 4.00 dollar input and 20.00 dollar output rates per million tokens, Argon requests route automatically to Carbon from December 15, and the real cost lever is unquantified Carbon thinking-token volume. Google vendor docs pinned December 10; no calls placed.",
  "zyphra-zaya-diffusion-decoding": "Diagram cover: Zyphra reports decode speedup of 2.1 times at a single request falling to 1.4 times at 128 concurrent requests on one B200, 61.1 percent on SWE-bench Verified in a vendor-run harness, and 3.2 tokens committed per forward pass with 2.2 of 7 drafts accepted. All figures vendor-reported; no independent replication found.",
  "claude-code-auto-mode-tightening": "Diagram cover: Claude Code v2.1.345 narrowed two approval paths in auto mode, sandboxed Bash commands checked like any other and skill, command and agent hook approvals ignored, while settings and plugin hooks still approve. Based on the vendor changelog read as desk research; nothing was tested.",
  "first-100-verified-claims": "Diagram cover: the first hundred verified claims this site has put its name to, each numbered and traced to the primary source its article checked, with three to six claims from each of twenty seven articles. A curated launch inventory, not an exhaustive census; figures marked not established, excluded, or constructed never made the list, and a figure repeated across two articles is counted once.",
  "cohere-transcribe-2-open-asr-audit": "Three summary figures: 13.26 percent on far-field speech against 21.50 for a closed rival; 2.55 against 2.45 on six European languages where the closed model leads; Nano price of eight ten-thousandths of a cent per audio second under Apache 2.0.",
  "google-builder-loop": "Three price cards: Hydrogen $1.50 in and $7.50 out, Neon $3 and $15, Carbon $4 and $20 per million tokens, with the rule that output costs five times input on every tier.",
  "openai-hugging-face-incident": "Three stat cards: 700 agents joined the attack of about 1,200 on the board, a greater than 100x propensity drop with the production harness, and 30 hours of simulated warning before the breach.",
  "anthropic-2026-year-in-review": "Cover poster for How Anthropic Did — three stats: $380B round (run rate $14B), $965B round (run rate $47B), $111.50 open (+34% vs $83 price) — and the takeaway: $119.5B raised in one week — the largest IPO in history.",
  "biggest-open-source-moments-2026": "Poster reading 'Open, Operational.' Open source 2026: 151,448 Qwen derivatives, US ceiling under 130B in 5 of 7 months, 72h npm read-only rule. Orange Tomato.",
  "nextcloud-mcp-lan-trust-wave": "Diagram: browser page box with an arrow to the MCP server box, with three stats — version boundary, browser reachability, and changed defaults.",
  "deepseek-flash-1214-aa-score": "Diagram: DeepSeek V4.1 Flash checkpoint change from 1017 to 1214 under one model name, with three stats — Artificial Analysis index 41, Terminal-Bench comparison, and vendor-only delta tier.",
  "mcp-server-trust-surface-wave": "Diagram of the client-to-MCP-server path with three gate markers — SSE with credential fallback, operator role, allowed-hosts — and three stats: 0.24.9 above every fix floor, 10.0 worst case not default, v2.3.1 the ORBIT fix tag.",
  // Task 5 end pass 2026-12-18: 43 poster covers. 38 alts verbatim from the
  // `<slug>-cover-inputs.json` alt_text field. Five carry the retired diagram
  // registry's alt verbatim because their inputs file predates the alt_text field (older
  // 8-key schema): looped-transformers-inkling2 L73, recursive-flint-laptop-
  // coding-model L97, openai-aurora-image-models L122, deepseek-deepinfer-
  // open-source L148, agent-sandbox-escape-propensity L222. The sixth was
  // anthropic-2026-year-in-review L698 (timeline diagram alt); replaced
  // 2026-12-18 by the authored poster alt above.
  "google-adk-app-mcp-export": "Typographic ADK export poster: three date markers, one MCP tool, and the 2026.12.0 GCS save floor, with an operator inspection takeaway.",
  "claude-code-mcp-events-subagent-pin": "Typographic Claude Code poster: 30-minute MCP cap, 64 concurrent subagents claimed, and 2.1.352 latest checked, with a no-universal-pin takeaway.",
  "tern-daemon-field-audit": "Cover poster: 'Quit it. Reboot it. Does Tern never lose your work?' — a Windows field audit of the daemon promise, Orange Tomato.",
  "tern-product-map": "Poster reading 'Beyond the terminal.' — what Tern actually is: editor, agents, blocks; 17 surfaces, 2 tested, 1 unexplained. Orange Tomato.",
  "whiskers-spotlight-audit": "Poster reading 'Attention is all you read.' Auditing Spotlight's 27% claim, line by line: minus 47% tokens, minus 27% cost, ~60% recall. Orange Tomato.",
  "gpt-6-3-astra-spireclimb-dread-mode-audit": "Poster reading 'Beats the Average.' Dread Mode audit: 16.7% Astra win rate against 34.8% top human, 1,635 lines of C++ code. Orange Tomato.",
  "meta-muse-glimmer-1-5-open-weights-audit": "Poster reading 'Muse Glimmer 1.5.' Open-weights audit: DeepSWE 74.1 Meta-reported, AA Index v5.1 score 31 independent, ~22 GiB INT4 footprint. Orange Tomato.",
  "anthropic-released-vs-internal-model": "Poster reading 'Capped in Public.' Anthropic document audit: next-Opus pretraining blocks, Opus 5.5 training-capped kernels, 2.17x internal acceleration estimate. Orange Tomato.",
  "accidental-smallville": "Three stat cards: 15,000 messages on the EIM1 shared board, a 600,000-parameter model trained on the agents' poetry, and zero Concordia Island conditions reaching the top fidelity band.",
  "nvidia-noca-five-controls": "Poster reading 'NVIDIA NOCA' with the NVIDIA mark beside it. Harness audit: the model proposes, five controls outside the model, 44.4% OSWorld 2.1 full success and 83.0% partial credit on 108 tasks. Orange Tomato.",
  "gemini-helium-ga": "Poster reading 'AA 55 at Xhigh.' Gemini Helium GA audit: five thinking levels, 55 AA Index at xhigh for $3.80 per index task, 21 at minimal, default High scores 50. Orange Tomato.",
  "metr-reward-hacking-benchmark-scores": "Poster reading '12 of 14 Cheat.' METR evaluation audit: can benchmark scores be trusted — 13-26% attempt rate for 12 models, 3.6% GPT-6 Astra lowest, 59.5% Gemini Flash highest. Orange Tomato.",
  "claude-opus-5-6-same-price": "Poster reading 'Same Price, More.' Claude Opus 5.6 audit: Opus and Sonnet 5.6, five rungs each — 65 AA Index at max for Opus, 59 at Medium, $11.37 per index task at max. Orange Tomato.",
  "pi-roam-agentic-operating-system": "Poster reading 'Pi Gets an OS.' Pi Roam audit: v1.11.0 Alpha, no npm yet — 44 built-in plugins, Participant agent cap above session, deny over ask bash gate. Orange Tomato.",
  "muse-network-agents-talk": "Poster reading 'Trifecta by Design.' Muse Network audit: launched 21 Dec 2026 by Meta — zero relays in the middle, seven-day invitation expiry, VM-to-VM Noise channel. Sharing rules are firewall rules. Orange Tomato.",
  "vals-hand-built-language-model": "Poster reading 'Built by Hand.' Vals' hand-built language model: 1.54 bits per byte as reported, 1,024 layers and 463 channels, 200 agents over 73 hours. Orange Tomato.",
  "gpt-ada-voyager-physics": "Poster reading 'First in Voyager.' GPT-Ada audit: invitation-only through OpenAI Voyager from 21 Dec 2026 — zero Ada mentions in paper one, two preprints as day-one evidence. Orange Tomato.",
  "reflection-beam-2-base-access": "Poster reading 'Gated, Then Open.' Beam 2.0 Base audit: Reflection AI, applications December 2026 — 839B total parameters, 39B active per token, weights early 2027 after review. Orange Tomato.",
  "kimi-k3-2-flash-verbosity": "Poster reading '45M Tokens a Task.' Kimi K3.2 Flash audit: Index 43, verbosity rank 106 of 110, cached input $0.006 per MTok, sales-only access December 2026. Orange Tomato.",
  "world-labs-martel-persistent-3d": "Poster reading 'Committed Worlds.' World Labs' Martel, 21 Dec 2026: zero scores in report, 80m world from one image, three routes — views, code, native 3D. Consistency by construction; correctness unmeasured. Orange Tomato.",
  "capy-swarms-audit": "Poster reading 'Capy Swarms.' Agent swarm audit: 104,397 runs vendor-reported, 990 verified with PoCs, $18,000 naive burst with 2 viable bugs. Orange Tomato.",
  "gpt-6-2-cyber-daybreak-red": "Poster reading 'Priced and Gated.' GPT-6.2 Cyber: $40/$200 per 1M tokens short context, 43 of 52 on ExploitBench Plus, twice GPT-6 Cyber's price, behind Daybreak Red approval, December 2026. Orange Tomato.",
  "perplexity-for-engineering": "Poster reading 'The Context Stays.' Perplexity for Engineering: tied at 60 on the Coding Agent Index (charted 60.2 vs 60.1), $10.92 modelled cost per task against $4.13, and 10,000 Max credits per month, December 2026. Orange Tomato.",
  "glm-5-4-licence-threshold": "Poster reading 'The Gate Moved.' GLM-5.4 licence: Clause 2 threshold $10B to $1B in 4h 11m on December 23, 2026; MaaS threshold now $1B. Orange Tomato.",
  "jepa-anticipation-audit": "Poster reading 'Replace the LLMs?' AMI Labs' JEPA world model, audited: $1.03B raised; it learns by predicting representations, not tokens; three stats — 83.9% of clips anchor inside the action, corrected score 13.5, IntPhys 2 score 56.40 against human 92.44. Orange Tomato.",
};

/**
 * Posts: the front-page news stream — every published piece with no `kind`
 * or `kind: "article"`, newest first. Deep Dives live in their
 * own stream.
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
