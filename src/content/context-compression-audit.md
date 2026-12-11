# Do Compression Layers Save Tokens or Just Bytes?

**Short version.** I read two compression layers at pinned commits — context-mode and headroom — and found byte savings on bench-selected payloads while session tokens move only on compressible payloads once the fixed overhead is counted. The boundary holds throughout: desk-only reading of vendor-reported figures at pinned commits, no own-workload replication, and every percentage below travels with its payload, baseline, and fixed cost.

![Two-panel graphic: 99.4% of bytes kept out of context on large outputs, against about 2,000 fixed tokens per session on small tasks.](/images/artwork/context-compression-audit-infographic.webp)

You run the same compression layer twice and get two different bills: feed it repetitive tool output or JSON logs and the context collapses, feed it prose or small conversational turns and the bill barely moves or rises. Both vendors publish their own losing cases alongside their wins; read those first, and ask which payload justifies a layer's fixed overhead.

Both layers below are read at pinned commits, both pushed 2026-12-09: context-mode (`mksglu/context-mode`) at `143b33c6` and headroom (`headroomlabs-ai/headroom`) at `6f1cd68a`, with every figure a vendor-reported claim and ratios recomputed from stored inputs where recorded.

## The two layers

Context Mode is a free, local plugin — hooks plus an MCP server plus a per-project SQLite FTS5 index — serving 11 harnesses, at 35,281 stars on 2026-12-09, under ELv2 source-available terms cited from the root LICENSE file. Its fixed cost is about 2,000 tokens of tool schemas and hooks on the measured small-task run (v1 about 6,300), and a separate prefix check attributes about 1,200 tokens to 9 extra tools (36 versus 27 tools in init) and one 210-byte SessionStart line.

Headroom is a local compression layer — a library call (`compress(messages, model=…)`), a local HTTP proxy, a CLI/agent wrapper, and an MCP server (`headroom_compress`, `headroom_retrieve`, `headroom_stats`) — routing JSON arrays to SmartCrusher, source code to an AST-aware path, and prose to Kompress-v2-base, with originals cached locally and retrievable, at 81,785 stars on 2026-12-09, under Apache-2.0. Retrieval is TTL-bounded (30-minute proxy, 1-hour MCP/local), the code-aware path is opt-in and disabled by default on the library path, and the anonymous beacon ships on by default — ratios, counters, provider, model, OS, and arch, never prompts, completions, code, or paths, off via `HEADROOM_BEACON=off`, stated purpose compression-quality regression detection — "that is the whole purpose; there is no other use" — anonymous.

## A saving without a payload is not a saving

Before any saving is quoted: context-mode's bench file defines saving % as `1 − arm/off`, so a negative value means the arm used MORE tokens than off — never a saving. Small tasks: raw medians 36,184 (off) → 38,210 (v2), i.e. 5.7% worse-than-off, about 2,000 tokens of tool schemas and hooks fixed, with v2 `ctxCalls: 0` across all 15 small sessions. Large tasks: raw medians 55,897 (off) → 60,390 (v2) — the medians rose — i.e. 19.6% worse-than-off as the per-task median of `1 − v2/off` (per-task values −74.5, −29.4, −9.7, +27.8); the ratio of the two medians (about 8.0% higher) is a different statistic and is not quoted. The plain reading is carried verbatim: `v2 does not yet cut session tokens` in this run.

## The byte-vs-token split

The most-quoted number below is a byte number. Across 36 bench rows with 10 KB or more of raw output, median of 5 runs per row, measured as `ctx_bytes` against `raw_bytes`, the plugin keeps a median of 99.4% of output bytes out of context, payload by payload — with token translations in the README labelled estimates at 4 bytes per token, never quoted as measured tokens. Examples at the pin include 281,261 bytes to 3,266 bytes and 442,893 bytes to 2,019 bytes. The figure does not apply below 10 KB (the 6,917-byte Context7 row is excluded), and the bench ran on an earlier build rather than the pinned commit's build.

Headroom's proof table is the token-side counterpart, and every percentage below travels with its Before/After baseline plus the fixed local-call cost. One default local `compress()` call on four seeded generated payloads, with `seed=20260902`: code search 17,199 → 13,597 tokens (3,602 reclaimed, about 21%); SRE incident 55,957 → 24,340 tokens (about 57%). Codebase exploration 58,801 → 33,895 tokens (about 42%); issue triage 46,067 → 32,429 tokens (about 30%); 178,024 → 104,261 tokens in total (about 41%). The docs mirror carries the same four pairs with the warning that the counts are not production telemetry, and the percentages move with seed (code search 21%, SRE 56–57%, triage 29–30%, exploration 41–50% over five seeds), so each is read as a shape of that payload, not a product-wide rate.

A hosted Context Mode Gateway exists as a separate service with its own account and subscription, while the plugin stays free and local.

## Payload walk: what compresses, what does not

Repetitive JSON is where both layers win, and the size of the win depends on the shape of the payload. Headroom clears about 90% or more on narrow repetitive payloads — the committed wiki v0.3.7 artifact records a 500-string array at 4.9K → 233 tokens (about 95% before the fixed local-call cost), while the current docs latency table shows 228 for the corresponding row. The same docs publish lower realistic figures that bound the 90%+ reading: structured logs 53–54%, non-duplicate JSON 26–54%, and Kompress on real prose 6–24%. The latency artifact itself is v0.3.7-era, covers JSON rows only, and has no committed `latency_results.json` behind it; table figures the docs label directional single-sample measurements, not a published repeatable benchmark suite.

Prose is the flat side of the walk, and it stays qualitative here: Headroom's README guidance is non-numeric on prose, with blocks under the Kompress `min_input_words` floor returning byte-identical and zero saved on that block, and readers directed to skip the layer for short prose. A documentation table elsewhere publishes a 92% figure on documentation text; that contrary figure is carried and resolved by scoping, with the README guidance staying qualitative and no `~0%` prose number asserted.

Context-mode's A/B run then shows what happens when the payload mix does not favour the layer: on the 36-session large-task run (4 tasks × 3 arms × 3 runs, 12/12 passes per arm), per-task variance is wide — big-tests 28% fewer tokens, multi-1 29% more, big-json 74% more (arm-vs-off deltas, not the per-task-median statistic above), confirmed at the pin — and the bench file's own quality gate was not met (M2 87.23 against a 90 target, guardsOk false).

On small tasks the same run costs the fixed overhead counted above, scoped to small-output tasks only, never a product rate.

Context-mode's own RESULTS.md offline-replay section reports a corpus saving of only 1.1% without the re-run bound and −1.5% with it (per-session median −17.0%), bounding the 99.4% byte headline (bench-selected rows at or above 10 KB) against real transcripts. Headroom's N=100 accuracy rows are noise at that sample size: GSM8K 0.870 → 0.870, TruthfulQA 0.530 → 0.560 (+0.030 inside the confidence interval, no detectable difference), SQuAD v2 97% at 19% compression, BFCL 97% at 32% — with no committed per-case raw files, no computed interval published, and gpt-4o-mini only.

The overhead economics cut both ways: the fixed cost (schemas, hooks, word-floor attempts) is paid once per session or call while savings accrue per compressible call, so the net follows payload mix and call volume, never a universal percentage. Where native compaction already covers the traffic without need for reversibility or cross-agent memory, the layer may not be needed at all.

> **The number: 99.4% vs 1.1%.**
>
> **What it means:** Across 36 bench rows with 10 KB or more of raw output, context-mode keeps a median of 99.4% of output bytes out of context, while its offline replay on real transcripts reports a corpus saving of only 1.1% without the re-run bound.
>
> **What it doesn't mean:** The 99.4% figure is a byte number on bench-selected rows at or above 10 KB from an earlier build, measured as `ctx_bytes` against `raw_bytes`, not a session-token saving.
>
> **Takeaways:** 1) Compress the payload, not the conversation. 2) Every saving travels with its payload, baseline, and fixed cost. 3) Skip the layer for short prose and small conversational turns, where the fixed overhead is paid for little back.

## Source map

Everything below travels with its pin; vendor figures stay theirs.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| context-mode small tasks +5.7% vs off (~2,000 fixed tokens) | `bench/RESULTS.md` + `ab-final2.json` @ `143b33c6` | vendor-claimed + recomputed | T1 | 2026-12-09; recheck on new push |
| large-task medians 55,897 → 60,390 (−19.6% per-task median) | same bench files @ `143b33c6` | vendor-claimed, plain reading quoted verbatim | T1 | 2026-12-09 |
| byte savings 99.4% median on ≥10 KB rows | `bench/RESULTS.md` §Summary @ `143b33c6` | vendor-claimed, conditional scope | T1 | 2026-12-09; corpus replay bounds it at 1.1% |
| Headroom Before/After pairs, 21–57% | `index_proof_table.txt` + `index_proof_table.py`, seed 20260902, gpt-5.6 tokenizer @ `6f1cd68a` | vendor-claimed + recomputed | T1 | 2026-12-09; counts move with seed |
| 90%+ repetitive JSON; 6–24% prose; sub-floor blocks byte-identical | README guidance + `bench_latency.py` v0.3.7-era rows @ `6f1cd68a` | vendor guidance, qualitative | T1 | 2026-12-09 |
| 35,281 / 81,785 stars; both pushed Dec 9 | GitHub API repo records | read | T1 | date-stamped; counts drift intraday |
| ELv2 (context-mode) from file; Apache-2.0 (headroom) | LICENSE files at the pins | read from file | T1 | 2026-12-09 |
| Gateway exists, hosted, separate account | README Gateway section @ `143b33c6` | pinned existence only; terms unpinned | T1 | recheck terms before citing |
| Beacon ships on by default (`HEADROOM_BEACON=off`) | telemetry + proxy/MCP docs @ `6f1cd68a` | read | T1 | 2026-12-09 |
| Retrieval TTLs (30-min proxy, 1-h MCP/local); code path opt-in, off by default | `kompress_compressor.py` + docs @ `6f1cd68a` | read | T1 | 2026-12-09 |

## What changes the reading

What would change the reading is an own-workload replication on the pinned versions. Until then, feed the layer the payload it can actually compress — repetitive JSON and logs — and skip it for short prose, because the fixed cost is paid either way.
