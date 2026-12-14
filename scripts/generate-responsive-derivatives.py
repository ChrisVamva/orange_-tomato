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
    "recursive-flint-laptop-coding-model",
    "deepseek-deepinfer-open-source",
    "openai-aurora-image-models",
    "ai-yield-cost-per-verified-outcome",
    "mka-benchmark-graded-deliverables",
    "agent-sandbox-escape-propensity",
    "cross-tenant-kv-cache-isolation",
    "save-agentic-video-reasoning",
    "rsia-agent-training-free-improvement",
    "branching-brain-shared-gpu-state",
    "openhands-agent-control-plane",
    "letta-persistent-agents-memory",
    "benchleaking-benchmark-contamination",
    "jcode-cost-of-parallel-agents",
    "prime-agent-self-improving-rlm-harness",
    "kitesurf-browser-without-a-container",
    "harness-tax-audit",
    "amazon-ergo-open-weights-audit",
    "minimax-m4-pre-release-audit",
    "mid-tier-value-map",
    "context-compression-audit",
    "free-tier-depreciation",
    "anthropic-unhobbling",
    "dime-tier-map",
    "gemini-argon-reroute",
    "m365-connector-write-defaults",
    "2026-model-releases-year-end",
    "zyphra-zaya-diffusion-decoding",  # addendum 2026-12-11 (c1e6ac8)
    "f5-ai-guardrails-zero-days",  # addendum 2026-12-11 (5097444)
    "claude-code-auto-mode-tightening",  # Stage 7 2026-12-11 (P03-1)
    "claude-code-sandbox-mcp-session",  # Gate 3 21:10 poster 2026-12-13 (B-Package04-Package04)
    "mlflow-trace-cross-experiment-leak",  # Stage 7 21:10 poster 2026-12-13 (B-Package04-mlflow)
    "pydantic-ai-code-mode-ssrf",  # Stage 7 21:10 poster 2026-12-13 (B-Package04-pydantic)
    "gpt-6-3-astra-price-parity-audit",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "minimax-mim-tiering-audit",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "surge-effort-vs-harness",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
]
# Measured native dims (table section A.1); mismatch = STOP.
CLASS1_EXPECTED = {
    "recursive-flint-laptop-coding-model": (688, 459),
    "deepseek-deepinfer-open-source": (688, 459),
    "openai-aurora-image-models": (688, 459),
    "ai-yield-cost-per-verified-outcome": (688, 459),
    "mka-benchmark-graded-deliverables": (688, 459),
    "agent-sandbox-escape-propensity": (688, 459),
    "cross-tenant-kv-cache-isolation": (688, 459),
    "save-agentic-video-reasoning": (1376, 768),
    "rsia-agent-training-free-improvement": (576, 384),
    "branching-brain-shared-gpu-state": (1536, 1024),
    "openhands-agent-control-plane": (1264, 843),
    "letta-persistent-agents-memory": (928, 1152),
    "benchleaking-benchmark-contamination": (928, 1152),
    "jcode-cost-of-parallel-agents": (448, 298),
    "prime-agent-self-improving-rlm-harness": (448, 298),
    "kitesurf-browser-without-a-container": (1536, 1024),
    "harness-tax-audit": (1536, 1024),
    "amazon-ergo-open-weights-audit": (1264, 848),
    "minimax-m4-pre-release-audit": (1264, 848),
    "mid-tier-value-map": (1264, 848),
    "context-compression-audit": (1536, 1024),
    "free-tier-depreciation": (1280, 853),
    "anthropic-unhobbling": (1536, 1024),
    "dime-tier-map": (1536, 1024),
    "gemini-argon-reroute": (1536, 1024),
    "m365-connector-write-defaults": (1536, 1024),
    "2026-model-releases-year-end": (1536, 1024),
    "zyphra-zaya-diffusion-decoding": (1248, 832),  # addendum 2026-12-11 (c1e6ac8)
    "f5-ai-guardrails-zero-days": (1344, 756),  # addendum 2026-12-11 (5097444)
    "claude-code-auto-mode-tightening": (864, 1152),  # Stage 7 2026-12-11 (P03-1)
    "claude-code-sandbox-mcp-session": (2310, 1100),  # Gate 3 21:10 poster 2026-12-13 (B-Package04-Package04)
    "mlflow-trace-cross-experiment-leak": (2310, 1100),  # Stage 7 21:10 poster 2026-12-13 (B-Package04-mlflow)
    "pydantic-ai-code-mode-ssrf": (2310, 1100),  # Stage 7 21:10 poster 2026-12-13 (B-Package04-pydantic)
    "gpt-6-3-astra-price-parity-audit": (1200, 630),  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "minimax-mim-tiering-audit": (1200, 630),  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "surge-effort-vs-harness": (1600, 900),  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
}
CLASS1_RUNGS = [480, 800, 1200]

# --- Class 2: live article-body assets registered in CLASS2_SRCS only (table sections A.2/C.2) ---
CLASS2_SRCS = [
    "/images/artwork/agent-sandbox-escape-propensity-lead-infographic.webp",
    "/images/artwork/ai-yield-cost-per-verified-outcome-lead-infographic.webp",
    "/images/artwork/amazon-ergo-open-weights-audit-lead-infographic.webp",
    "/images/artwork/anthropic-unhobbling-lead-infographic.webp",
    "/images/artwork/cohere-transcribe-2-open-asr-audit-lead-infographic.webp",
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
    "/images/artwork/mlflow-trace-cross-experiment-leak-lead.webp",  # Stage 7 2026-12-13 (B-Package04-mlflow)
    "/images/artwork/pydantic-ai-code-mode-ssrf-lead.webp",  # Stage 7 2026-12-13 (B-Package04-pydantic)
    "/images/artwork/minimax-mim-tiering-audit-lead.webp",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
    "/images/artwork/surge-effort-vs-harness-lead.webp",  # Stage 9 2026-12-14 (B-2026-12-14-Package06)
]
CLASS2_EXPECTED = (1536, 1024)  # every live asset measured 1536x1024 (table A.2)
CLASS2_RUNGS = [480, 800]

# --- Addendum 2026-12-11: zyphra lead (integrating c1e6ac8, Chris ruling) ---
# Native 1248x832 differs from CLASS2_EXPECTED, so it is registered separately
# rather than appended to CLASS2_SRCS (whose shared expected-dims guard would STOP).
ADDENDUM_LEAD_SRCS = [
    "/images/artwork/zyphra-zaya-diffusion-decoding-lead-infographic.webp",
    "/images/artwork/claude-code-auto-mode-tightening-lead-infographic.webp",  # Stage 7 2026-12-11 (P03-1)
]
ADDENDUM_LEAD_EXPECTED = (1248, 832)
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
    c3 = generate(CLASS3_SRC, CLASS3_RUNGS, CLASS3_EXPECTED, "class3")
    class_totals.append(("Class 3 (About portrait)", len(c3), sum(c3)))
    for name, count, nbytes in class_totals:
        print(f"{name}: {count} files, {nbytes} bytes")
        total_files += count
    print(f"TOTAL: {total_files} files, {sum(b for _, _, b in class_totals)} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
