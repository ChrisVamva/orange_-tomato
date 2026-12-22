"""Generate C2 responsive derivatives per the Chris-approved table.

Approved 2026-12-11 per table:
  recorded in vault Gate 3 packet Command Center\\Workflows\\Plans\\Actions\\Updates 1.1\\Phase C-1 Follow-up + C-2 + D2 Gate 3 Packet.md (commits 8aebfd2 C2 / d9e2bd2 addendum; binding spec table in .superpowers/sdd/m1m2c2d2/task-4-step1-table.md, sections C.1-C.3)
Encoder: Pillow Lanczos WebP quality=80 method=6 only.
Naming: <source-stem>-<width>w.webp beside the source in public/.
Rule: NEVER upscale — a rung is emitted only when strictly below native width.
Heights: round(native_h * rung_w / native_w) (Python round, as in the table).
Classes (waiver classes excluded: DeepDive FRONTLINE, logo, avatar, SVG,
retired-only article assets, and native-only covers at 448w native width):
  Class 1: every POST_COVERS cover registered in CLASS1_SLUGS below,
  rungs 480/800/1200w.
  Class 2: every live article-body raster registered in CLASS2_SRCS
  below, rungs 480/800w.
  Class 3: About portrait (CLASS3_SRC below), rung 720w.
Membership is defined by the registry structures in this file
(CLASS1_SLUGS, CLASS2_SRCS, ADDENDUM_LEAD_SRCS, ADDENDUM_LEAD2_SRCS,
CLASS3_SRC) — see those registries below; this header states no counts.
Addendum 2026-12-11 (integrating c1e6ac8 zyphra publish, Chris ruling
"Integrate + addendum"): zyphra cover joins Class 1 (1248x832, rungs
480/800/1200w) and its lead joins as ADDENDUM_LEAD_SRCS (1248x832, rungs 480/800w).
Addendum 2026-12-11 (integrating 5097444 f5 publish): f5 cover joins
Class 1 (1344x756, rungs 480/800/1200w) and its lead joins as
ADDENDUM_LEAD2_SRCS (1344x756, rungs 480/800w).
Idempotent: re-running overwrites outputs with the identical encode.
Run from repo root:  python scripts/generate-responsive-derivatives.py
"""

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

# --- Class 1: every POST_COVERS slug (articles.ts), source beside artwork ---
CLASS1_SLUGS = [
    "branching-brain-shared-gpu-state",
    "2026-model-releases-year-end",
    "f5-ai-guardrails-zero-days",  # addendum 2026-12-11 (5097444)
    "claude-code-sandbox-mcp-session",  # Gate 3 21:10 poster 2026-12-13 (B-Package04-Package04)
    "mlflow-trace-cross-experiment-leak",  # Stage 7 21:10 poster 2026-12-13 (B-Package04-mlflow)
    "pydantic-ai-code-mode-ssrf",  # Stage 7 21:10 poster 2026-12-13 (B-Package04-pydantic)
    "gpt-6-3-astra-price-parity-audit",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "minimax-mim-tiering-audit",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "surge-effort-vs-harness",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "tern-daemon-field-audit",  # Stage 7 2026-12-19 (exact-output approved 1536x1024 cover)
    "tern-product-map",  # Stage 7 2026-12-19 (exact-output approved 1536x1024 cover)
    "whiskers-spotlight-audit",  # Stage 7 2026-12-19 (exact-output approved 1536x1024 cover)
    "gpt-6-3-astra-spireclimb-dread-mode-audit",  # Stage 7 2026-12-19 poster standard 2310x1100
    "freehand-least-deciding-harness",  # Stage 8 2026-12-17 (freehand-least-deciding-harness)
    "codex-0-178-goal-verification-burden",  # Task 5 batch 1 2026-12-17 poster standard
    "muse-video-2-leaderboard-audit",  # Task 5 batch 1 2026-12-17 poster standard
    "orca-herdr-agent-workspaces",  # Task 5 batch 1 2026-12-17 poster standard
    "deepseek-flash-1214-silent-swap",  # Task 5 batch 1 2026-12-17 poster standard
    "looped-transformers-inkling2",  # Task 5 end pass 2026-12-18 poster standard
    "recursive-flint-laptop-coding-model",  # Task 5 end pass 2026-12-18 poster standard
    "openai-aurora-image-models",  # Task 5 end pass 2026-12-18 poster standard
    "deepseek-deepinfer-open-source",  # Task 5 end pass 2026-12-18 poster standard
    "ai-yield-cost-per-verified-outcome",  # Task 5 end pass 2026-12-18 poster standard
    "mka-benchmark-graded-deliverables",  # Task 5 end pass 2026-12-18 poster standard
    "agent-sandbox-escape-propensity",  # Task 5 end pass 2026-12-18 poster standard
    "cross-tenant-kv-cache-isolation",  # Task 5 end pass 2026-12-18 poster standard
    "save-agentic-video-reasoning",  # Task 5 end pass 2026-12-18 poster standard
    "rsia-agent-training-free-improvement",  # Task 5 end pass 2026-12-18 poster standard
    "openhands-agent-control-plane",  # Task 5 end pass 2026-12-18 poster standard
    "letta-persistent-agents-memory",  # Task 5 end pass 2026-12-18 poster standard
    "benchleaking-benchmark-contamination",  # Task 5 end pass 2026-12-18 poster standard
    "jcode-cost-of-parallel-agents",  # Task 5 end pass 2026-12-18 poster standard
    "prime-agent-self-improving-rlm-harness",  # Task 5 end pass 2026-12-18 poster standard
    "kitesurf-browser-without-a-container",  # Task 5 end pass 2026-12-18 poster standard
    "harness-tax-audit",  # Task 5 end pass 2026-12-18 poster standard
    "amazon-ergo-open-weights-audit",  # Task 5 end pass 2026-12-18 poster standard
    "minimax-m4-pre-release-audit",  # Task 5 end pass 2026-12-18 poster standard
    "mid-tier-value-map",  # Task 5 end pass 2026-12-18 poster standard
    "dime-tier-map",  # Task 5 end pass 2026-12-18 poster standard
    "context-compression-audit",  # Task 5 end pass 2026-12-18 poster standard
    "free-tier-depreciation",  # Task 5 end pass 2026-12-18 poster standard
    "m365-connector-write-defaults",  # Task 5 end pass 2026-12-18 poster standard
    "anthropic-unhobbling",  # Task 5 end pass 2026-12-18 poster standard
    "gemini-argon-reroute",  # Task 5 end pass 2026-12-18 poster standard
    "zyphra-zaya-diffusion-decoding",  # Task 5 end pass 2026-12-18 poster standard
    "claude-code-auto-mode-tightening",  # Task 5 end pass 2026-12-18 poster standard
    "first-100-verified-claims",  # Task 5 end pass 2026-12-18 poster standard
    "cohere-transcribe-2-open-asr-audit",  # Task 5 end pass 2026-12-18 poster standard
    "google-builder-loop",  # Task 5 end pass 2026-12-18 poster standard
    "openai-hugging-face-incident",  # Task 5 end pass 2026-12-18 poster standard
    "anthropic-2026-year-in-review",  # Task 5 end pass 2026-12-18 poster standard
    "nextcloud-mcp-lan-trust-wave",  # Task 5 end pass 2026-12-18 poster standard
    "deepseek-flash-1214-aa-score",  # Task 5 end pass 2026-12-18 poster standard
    "mcp-server-trust-surface-wave",  # Task 5 end pass 2026-12-18 poster standard
    "google-adk-app-mcp-export",  # B-2026-12-18-Package09
    "claude-code-mcp-events-subagent-pin",  # B-2026-12-18-Package09
    "capy-swarms-audit",  # Stage 7 prep 2026-12-22 poster standard
]
# Measured native dims (table section A.1); mismatch = STOP.
CLASS1_EXPECTED = {
    "branching-brain-shared-gpu-state": (2310, 1100),
    "2026-model-releases-year-end": (1536, 1024),
    "f5-ai-guardrails-zero-days": (2310, 1100),  # addendum 2026-12-11 (5097444)
    "claude-code-sandbox-mcp-session": (2310, 1100),  # Gate 3 21:10 poster 2026-12-13 (B-Package04-Package04)
    "mlflow-trace-cross-experiment-leak": (2310, 1100),  # Stage 7 21:10 poster 2026-12-13 (B-Package04-mlflow)
    "pydantic-ai-code-mode-ssrf": (2310, 1100),  # Stage 7 21:10 poster 2026-12-13 (B-Package04-pydantic)
    "gpt-6-3-astra-price-parity-audit": (2310, 1100),  # Stage 9 2026-12-14 (B-2026-12-14-Package06); poster standard 2026-12-18
    "minimax-mim-tiering-audit": (2310, 1100),  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "surge-effort-vs-harness": (2310, 1100),  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "tern-daemon-field-audit": (1536, 1024),  # Stage 7 2026-12-19 measured native dims
    "tern-product-map": (1536, 1024),  # Stage 7 2026-12-19 measured native dims
    "whiskers-spotlight-audit": (1536, 1024),  # Stage 7 2026-12-19 measured native dims
    "gpt-6-3-astra-spireclimb-dread-mode-audit": (2310, 1100),  # Stage 7 2026-12-19 poster standard
    "freehand-least-deciding-harness": (2310, 1100),  # Stage 8 2026-12-17 (freehand-least-deciding-harness)
    "codex-0-178-goal-verification-burden": (2310, 1100),  # Task 5 batch 1 2026-12-17 poster standard
    "muse-video-2-leaderboard-audit": (2310, 1100),  # Task 5 batch 1 2026-12-17 poster standard
    "orca-herdr-agent-workspaces": (2310, 1100),  # Task 5 batch 1 2026-12-17 poster standard
    "deepseek-flash-1214-silent-swap": (2310, 1100),  # Task 5 batch 1 2026-12-17 poster standard
    "looped-transformers-inkling2": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "recursive-flint-laptop-coding-model": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "openai-aurora-image-models": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "deepseek-deepinfer-open-source": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "ai-yield-cost-per-verified-outcome": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "mka-benchmark-graded-deliverables": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "agent-sandbox-escape-propensity": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "cross-tenant-kv-cache-isolation": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "save-agentic-video-reasoning": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "rsia-agent-training-free-improvement": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "openhands-agent-control-plane": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "letta-persistent-agents-memory": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "benchleaking-benchmark-contamination": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "jcode-cost-of-parallel-agents": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "prime-agent-self-improving-rlm-harness": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "kitesurf-browser-without-a-container": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "harness-tax-audit": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "amazon-ergo-open-weights-audit": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "minimax-m4-pre-release-audit": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "mid-tier-value-map": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "dime-tier-map": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "context-compression-audit": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "free-tier-depreciation": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "m365-connector-write-defaults": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "anthropic-unhobbling": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "gemini-argon-reroute": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "zyphra-zaya-diffusion-decoding": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "claude-code-auto-mode-tightening": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "first-100-verified-claims": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "cohere-transcribe-2-open-asr-audit": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "google-builder-loop": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "openai-hugging-face-incident": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "anthropic-2026-year-in-review": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "nextcloud-mcp-lan-trust-wave": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "deepseek-flash-1214-aa-score": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "mcp-server-trust-surface-wave": (2310, 1100),  # Task 5 end pass 2026-12-18 poster standard
    "google-adk-app-mcp-export": (2310, 1100),  # B-2026-12-18-Package09
    "claude-code-mcp-events-subagent-pin": (2310, 1100),  # B-2026-12-18-Package09
    "capy-swarms-audit": (2310, 1100),  # Stage 7 prep 2026-12-22 poster standard

}
CLASS1_RUNGS = [480, 800, 1200]

# --- Gate 3 2026-12-16 (openai-hugging-face-incident Deep Dive): interiors at
# native 1440x900, registered like the builder-loop addendum group ---
ADDENDUM_DIVE_INTERIOR_SRCS = [
    "/images/artwork/google-builder-loop-interior-composition.webp",
    "/images/artwork/google-builder-loop-interior-grounding.webp",
    "/images/artwork/google-builder-loop-interior-govern-verify.webp",
    "/images/artwork/openai-hugging-face-incident-interior-timeline.webp",
    "/images/artwork/openai-hugging-face-incident-interior-failure-chain.webp",
    "/images/artwork/openai-hugging-face-incident-interior-transfer.webp",
    "/images/artwork/anthropic-2026-year-in-review-interior-releases.webp",
    "/images/artwork/anthropic-2026-year-in-review-interior-pacing-audit.webp",
    "/images/artwork/orca-herdr-agent-workspaces-interior-state.webp",  # Gate 2 2026-12-17 (orca-herdr-agent-workspaces Deep Dive)
]
ADDENDUM_DIVE_INTERIOR_EXPECTED = (1440, 900)
ADDENDUM_DIVE_INTERIOR_RUNGS = [480, 800]  # Class-2 ladder

# --- Gate 2 2026-12-17 (orca-herdr-agent-workspaces Deep Dive): permission interior
# native 1440x960 (seven-row grid + footnote), registered separately like the f5/gpt63
# leads because its native dims differ from the 1440x900 dive-interior table row ---
ADDENDUM_DIVE_INTERIOR960_SRCS = [
    "/images/artwork/orca-herdr-agent-workspaces-interior-permission.webp",
]
ADDENDUM_DIVE_INTERIOR960_EXPECTED = (1440, 960)
ADDENDUM_DIVE_INTERIOR960_RUNGS = [480, 800]  # Class-2 ladder

# --- Class 2: live article-body assets registered in CLASS2_SRCS only (table sections A.2/C.2) ---
CLASS2_SRCS = [
    "/images/artwork/2026-model-releases-year-end-lead.webp",
    "/images/artwork/agent-sandbox-escape-propensity-lead-infographic.webp",
    "/images/artwork/ai-yield-cost-per-verified-outcome-lead-infographic.webp",
    "/images/artwork/amazon-ergo-open-weights-audit-lead-infographic.webp",
    "/images/artwork/anthropic-unhobbling-lead-infographic.webp",
    "/images/artwork/cohere-transcribe-2-open-asr-audit-lead-infographic.webp",
    "/images/artwork/google-builder-loop-lead-infographic.webp",
    "/images/artwork/openai-hugging-face-incident-lead.webp",
    "/images/artwork/anthropic-2026-year-in-review-lead.webp",
    "/images/artwork/orca-herdr-agent-workspaces-lead.webp",  # Gate 2 2026-12-17 (orca-herdr-agent-workspaces Deep Dive)
    "/images/artwork/benchleaking-benchmark-contamination-lead-infographic.webp",
    "/images/artwork/branching-brain-shared-gpu-state-lead-infographic.webp",
    "/images/artwork/context-compression-audit-infographic.webp",
    "/images/artwork/cross-tenant-kv-cache-isolation-lead-infographic.webp",
    "/images/artwork/deepseek-deepinfer-open-source-lead-infographic.webp",
    "/images/artwork/dime-tier-map-lead-infographic.webp",
    "/images/artwork/free-tier-depreciation-lead-infographic.webp",
    "/images/artwork/gemini-argon-reroute-lead-infographic.webp",
    "/images/artwork/harness-tax-audit-lead-infographic.webp",
    "/images/artwork/jcode-cost-of-parallel-agents-lead-infographic.webp",
    "/images/artwork/kitesurf-browser-without-a-container-lead-infographic.webp",
    "/images/artwork/letta-persistent-agents-memory-lead-infographic.webp",
    "/images/artwork/m365-connector-write-defaults-lead.webp",
    "/images/artwork/mid-tier-value-map-lead-infographic.webp",
    "/images/artwork/minimax-m4-pre-release-audit-lead-infographic.webp",
    "/images/artwork/mka-benchmark-graded-deliverables-lead-infographic.webp",
    "/images/artwork/openai-aurora-image-models-lead-infographic.webp",
    "/images/artwork/openhands-agent-control-plane-lead-infographic.webp",
    "/images/artwork/prime-agent-self-improving-rlm-harness-lead-infographic.webp",
    "/images/artwork/recursive-flint-laptop-coding-model-lead-infographic.webp",
    "/images/artwork/rsia-agent-training-free-improvement-lead-infographic.webp",
    "/images/artwork/save-agentic-video-reasoning-lead-infographic.webp",
    "/images/artwork/claude-code-sandbox-mcp-session-lead.webp",  # Gate 3 2026-12-13 (B-Package04-Package04)
    "/images/artwork/freehand-least-deciding-harness-lead.webp",  # Stage 8 2026-12-17 (freehand-least-deciding-harness)
    "/images/artwork/muse-video-2-leaderboard-audit-lead.webp",  # Stage 7 2026-12-17 (muse-video-2-leaderboard-audit)
    "/images/artwork/mlflow-trace-cross-experiment-leak-lead.webp",  # Stage 7 2026-12-13 (B-Package04-mlflow)
    "/images/artwork/pydantic-ai-code-mode-ssrf-lead.webp",  # Stage 7 2026-12-13 (B-Package04-pydantic)
    "/images/artwork/minimax-mim-tiering-audit-lead.webp",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "/images/artwork/surge-effort-vs-harness-lead.webp",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "/images/artwork/tern-daemon-field-audit-lead-infographic.webp",  # Stage 7 2026-12-19
    "/images/artwork/tern-daemon-field-audit-lead-infographic-dark.webp",  # 2026-12-19 dark-parity fix (dark master; rungs 480/800)
    "/images/artwork/tern-product-map-lead-infographic.webp",  # Stage 7 2026-12-19
    "/images/artwork/tern-product-map-lead-infographic-dark.webp",  # Stage 7 2026-12-19 (dark master; rungs 480/800)
    "/images/artwork/whiskers-spotlight-audit-lead-infographic.webp",  # Stage 7 2026-12-19
    "/images/artwork/whiskers-spotlight-audit-lead-infographic-dark.webp",  # Stage 7 2026-12-19 (dark master; rungs 480/800)
    "/images/artwork/capy-swarms-audit-lead.webp",  # Stage 7 prep 2026-12-22
    "/images/artwork/capy-swarms-audit-lead-dark.webp",  # Stage 7 prep 2026-12-22 (dark master; rungs 480/800)
]
CLASS2_EXPECTED = (1536, 1024)  # every live asset measured 1536x1024 (table A.2)
CLASS2_RUNGS = [480, 800]

# --- Addendum 2026-12-11: zyphra lead (integrating c1e6ac8, Chris ruling) ---
# Regenerated at 1536x1024 by 78f3416 (deterministic code artefact); table
# corrected 2026-12-14 per supervisor ruling (was stale 1248x832).
ADDENDUM_LEAD_SRCS = [
    "/images/artwork/zyphra-zaya-diffusion-decoding-lead-infographic.webp",
    "/images/artwork/claude-code-auto-mode-tightening-lead-infographic.webp",  # Stage 7 2026-12-11 (P03-1)
]
ADDENDUM_LEAD_EXPECTED = (1536, 1024)
ADDENDUM_LEAD_RUNGS = [480, 800]  # Class-2 ladder

# --- Addendum 2026-12-11 (5097444): F5 lead (same Class-2 ladder, native 1344x756 differs
# from CLASS2_EXPECTED, so registered separately like the zyphra addendum lead) ---
ADDENDUM_LEAD2_SRCS = [
    "/images/artwork/f5-ai-guardrails-zero-days-lead.webp",
]
ADDENDUM_LEAD2_EXPECTED = (1344, 756)
ADDENDUM_LEAD2_RUNGS = [480, 800]  # Class-2 ladder

# --- Addendum 2026-12-14 (B-2026-12-14-Package06): gpt63 lead (same Class-2
# ladder, native 1170x1680 portrait differs from CLASS2_EXPECTED, so
# registered separately like the earlier addendum leads) ---
ADDENDUM_LEAD3_SRCS = [
    "/images/artwork/gpt-6-3-astra-price-parity-audit-lead.webp",
]
ADDENDUM_LEAD3_EXPECTED = (1170, 1680)
ADDENDUM_LEAD3_RUNGS = [480, 800]  # Class-2 ladder

# --- Stage 7 2026-12-19: GPT-6.3 Astra Dread Mode lead light/dark pair (1170x1410) ---
ADDENDUM_LEAD6_SRCS = [
    "/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-lead.webp",
    "/images/artwork/gpt-6-3-astra-spireclimb-dread-mode-audit-lead-dark.webp",
]
ADDENDUM_LEAD6_EXPECTED = (1170, 1410)
ADDENDUM_LEAD6_RUNGS = [480, 800]  # Class-2 ladder

# --- B-2026-12-18-Package09: ADK lead light/dark lossless sources (1344x1900) ---
ADDENDUM_LEAD4_SRCS = [
    "/images/artwork/google-adk-app-mcp-export-lead-v2-light-lossless.webp",
    "/images/artwork/google-adk-app-mcp-export-lead-v2-dark-lossless.webp",
]
ADDENDUM_LEAD4_EXPECTED = (1344, 1900)
ADDENDUM_LEAD4_RUNGS = [480, 800]  # Class-2 ladder

# --- B-2026-12-18-Package09: Claude lead light/dark lossless sources (1344x1900) ---
ADDENDUM_LEAD5_SRCS = [
    "/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-light-lossless.webp",
    "/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-dark-lossless.webp",
]
ADDENDUM_LEAD5_EXPECTED = (1344, 1900)
ADDENDUM_LEAD5_RUNGS = [480, 800]  # Class-2 ladder

# --- Class 3: About portrait (table sections A.3/C.3) ---
CLASS3_SRC = "/ABOUT/Thoughtful-Orange-Tomato-Tech-Portrait-V2.webp"
CLASS3_EXPECTED = (1104, 975)
CLASS3_RUNGS = [720]


def public_path(src: str) -> Path:
    return PUBLIC / src.lstrip("/")


def generate(src: str, rungs: list[int], expected: tuple[int, int], label: str) -> list[int]:
    path = public_path(src)
    if not path.is_file():
        raise SystemExit(f"MISSING SOURCE ({label}): {path}")
    with Image.open(path) as im:
        native_w, native_h = im.size
        if (native_w, native_h) != expected:
            raise SystemExit(
                f"DIMS-DIFFER ({label}): {src} measured {native_w}x{native_h}, "
                f"table expects {expected[0]}x{expected[1]} — STOP"
            )
        sizes = []
        for rung in rungs:
            if rung >= native_w:
                continue  # never upscale
            h = round(native_h * rung / native_w)
            dst = path.with_name(f"{path.stem}-{rung}w.webp")
            im.resize((rung, h), Image.LANCZOS).save(dst, "WEBP", quality=80, method=6)
            sizes.append(dst.stat().st_size)
        return sizes


def main() -> int:
    total_files = 0
    class_totals = []
    c1 = []
    for slug in CLASS1_SLUGS:
        c1 += generate(
            f"/images/artwork/{slug}-cover.webp",
            CLASS1_RUNGS,
            CLASS1_EXPECTED[slug],
            "class1",
        )
    class_totals.append(("Class 1 (covers+featured)", len(c1), sum(c1)))
    c2 = []
    for src in CLASS2_SRCS:
        c2 += generate(src, CLASS2_RUNGS, CLASS2_EXPECTED, "class2")
    class_totals.append(("Class 2 (article live)", len(c2), sum(c2)))
    addendum = []
    for src in ADDENDUM_LEAD_SRCS:
        addendum += generate(src, ADDENDUM_LEAD_RUNGS, ADDENDUM_LEAD_EXPECTED, "addendum-lead")
    class_totals.append(("Addendum (zyphra lead)", len(addendum), sum(addendum)))
    addendum2 = []
    for src in ADDENDUM_LEAD2_SRCS:
        addendum2 += generate(src, ADDENDUM_LEAD2_RUNGS, ADDENDUM_LEAD2_EXPECTED, "addendum-lead2")
    class_totals.append(("Addendum (f5 lead)", len(addendum2), sum(addendum2)))
    addendum3 = []
    for src in ADDENDUM_LEAD3_SRCS:
        addendum3 += generate(src, ADDENDUM_LEAD3_RUNGS, ADDENDUM_LEAD3_EXPECTED, "addendum-lead3")
    class_totals.append(("Addendum (gpt63 lead)", len(addendum3), sum(addendum3)))
    addendum4 = []
    for src in ADDENDUM_LEAD4_SRCS:
        addendum4 += generate(src, ADDENDUM_LEAD4_RUNGS, ADDENDUM_LEAD4_EXPECTED, "addendum-lead4")
    class_totals.append(("Addendum (ADK lead light/dark)", len(addendum4), sum(addendum4)))
    addendum5 = []
    for src in ADDENDUM_LEAD5_SRCS:
        addendum5 += generate(src, ADDENDUM_LEAD5_RUNGS, ADDENDUM_LEAD5_EXPECTED, "addendum-lead5")
    class_totals.append(("Addendum (Claude lead light/dark)", len(addendum5), sum(addendum5)))
    addendum6 = []
    for src in ADDENDUM_LEAD6_SRCS:
        addendum6 += generate(src, ADDENDUM_LEAD6_RUNGS, ADDENDUM_LEAD6_EXPECTED, "addendum-lead6")
    class_totals.append(("Addendum (GPT-6.3 Dread Mode lead light/dark)", len(addendum6), sum(addendum6)))
    diveInt = []
    for src in ADDENDUM_DIVE_INTERIOR_SRCS:
        diveInt += generate(src, ADDENDUM_DIVE_INTERIOR_RUNGS, ADDENDUM_DIVE_INTERIOR_EXPECTED, "addendum-dive-interior")
    class_totals.append(("Addendum (dive interiors)", len(diveInt), sum(diveInt)))
    diveInt960 = []
    for src in ADDENDUM_DIVE_INTERIOR960_SRCS:
        diveInt960 += generate(src, ADDENDUM_DIVE_INTERIOR960_RUNGS, ADDENDUM_DIVE_INTERIOR960_EXPECTED, "addendum-dive-interior960")
    class_totals.append(("Addendum (orca-herdr permission interior)", len(diveInt960), sum(diveInt960)))
    c3 = generate(CLASS3_SRC, CLASS3_RUNGS, CLASS3_EXPECTED, "class3")
    class_totals.append(("Class 3 (About portrait)", len(c3), sum(c3)))
    for name, count, nbytes in class_totals:
        print(f"{name}: {count} files, {nbytes} bytes")
        total_files += count
    print(f"TOTAL: {total_files} files, {sum(b for _, _, b in class_totals)} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
