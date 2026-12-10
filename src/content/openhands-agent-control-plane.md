# The Control Plane, Not Another CLI: What OpenHands Index Actually Measures

**Short version.** The OpenHands Index is an open, inspectable leaderboard whose rows are model-harness-task composites, not model rankings. On the rows I inspected, the raw winner is not the price-per-solve winner: Claude Fable 5 costs about $6.84 per solved task against $3.42 for Claude Opus 4.8 and $0.56 for open-weight MiniMax M3. I did not run the evaluation harness here — no benchmark executed — so what I can assert today is the published row data, the public harness code, and the bounds of a future reproduction, not a fresh verified run.

![Two-panel graphic: the raw OpenHands Index winner, Claude Fable 5 at 81.0% on SDK v1.18.1 costing $5.54 per task, beside the price-per-solve reorder at $6.84 per solved task versus $3.42 for Opus 4.8 and $0.56 for open-weight MiniMax M3. Caption notes the rows are published data with no harness run performed here.](/images/artwork/openhands-agent-control-plane-lead-infographic.webp)

Every coding agent ships its own CLI now, and each CLI assumes its own workflow. I started from a practical question: if you standardize on one agent control plane instead of per-model CLIs, what does switching a backend actually cost, and what would you need to reproduce before trusting a leaderboard as buying evidence? I read the OpenHands repos, the Software Agent SDK documentation and examples, the index announcement, the benchmark harness code, the SDK paper, and an independent mirror of the index. Nothing here is a run: I inspected public code and data, I did not install or execute the harness.

The move itself is real. OpenHands' Agent Canvas runs OpenHands plus third-party agents — Claude Code, Codex, Gemini CLI, Pi, OpenCode, or any Agent-Client Protocol (ACP)-compatible agent — across local, Docker, VM, and cloud backends, while the Software Agent SDK provides Python, TypeScript, and REST APIs and an agent server. One workflow, swappable backends: that is the control-plane claim. The OpenHands Index is the benchmark built to measure what it buys.

## How to read one Index row

Every index row is a composite. Take the current leader, Claude Fable 5: the row names the model, the SDK version it ran on (v1.18.1), its average score across five benchmark categories (81.0%), its average cost (about $5.54 per task), its average runtime (458.6 seconds), and per-benchmark results with downloadable run archives and visualizations. That is six components in one row: model plus SDK version plus harness plus cost plus runtime plus links. The score alone means nothing without the SDK version, and the cost alone means nothing without the task mix.

This is why the mirror at BenchLM refuses to treat the index as a model ranking. It displays the index for reference and excludes it from its own weighted scoring, keeping one row per model with separate fields — model, SDK version, score, cost, runtime, and logs. The reason is structural, not stylistic: a row measures a model-harness-task combination, so ranking models by it would attribute a harness effect to the model. This article adopts that separation in every chart.

## The vendor-run disclosure

The index's task mix is not neutral. The launch post states the selection method directly: "we looked at statistics from production traffic to the OpenHands Cloud, found several important areas where users tend to rely on coding agents to perform work. Within each area, we found a representative dataset that we could evaluate on". The datasets — SWE-bench Verified, commit0, a verified SWE-bench Multimodal, SWT-bench, and GAIA — were chosen because OpenHands Cloud users actually do those tasks.

What that establishes and what it does not: the index measures the tasks a coding agent's own platform sees. It does not measure the general population of software tasks, and the dataset selection reflects one vendor's traffic, not an independent sample. I found no third-party reproduction of the index results: the evaluation code and every published row are run by All Hands AI, and none of the 2026 index results appear on the public SWE-bench leaderboard, which only lists runs the SWE-bench team itself performed or checked. The index is the strongest open-infra evidence in this batch — public repos, public harness, public rows — and it remains a vendor-run benchmark.

## Price-per-solve

The raw leaderboard order and the price-per-solve order are different things. I recomputed cost per solved task from the published rows: cost per solved task = average cost ÷ (average score ÷ 100), where average cost is the row's mean cost per task across the five benchmark categories. The unit is US dollars per task, following the row data's cost-per-task field and the independent GILD trace; the index API itself does not label currency or units.

| Model (SDK version) | Average score | Cost per solved task |
|---|---|---|
| Claude Fable 5 (v1.18.1) | 81.0% | ≈ $6.84 |
| Claude Opus 4.8 (v1.18.1) | 71.9% | ≈ $3.42 |
| GPT-5.5 (v1.18.1) | 65.9% | ≈ $3.50 |
| MiniMax M3, open weights (v1.18.1) | 57.2% | ≈ $0.56 |

Claude Fable 5 wins on raw score but is the most expensive per solved task in this set. Claude Opus 4.8 solves fewer tasks but at roughly half the cost per solve; open-weight MiniMax M3 solves the fewest in this comparison at a tenth of the flagship's cost per solve. The "cost of the extra solves" is the real trade-off: buying the top raw score means paying several times more per solved task, and the per-task costs swing widely within a row — Fable 5's commit0 tasks averaged $12.49 while its SWE-bench tasks averaged $1.43. The price-per-solve table is the number a build-vs-buy decision needs; the leaderboard order is not.

## The swap test

The control-plane claim is composability: the same workflow running a different backend without rebuilding it. The SDK's surface supports the test by construction — the model is selected in the `LLM` constructor, tools are added as named list entries, and the same conversation and workspace abstractions run locally or in ephemeral Docker/Kubernetes workspaces. The test itself is defined: take one task set, run it under one pinned harness with different tools or providers, and record score, cost, and runtime deltas.

I did not run that test, and I could not have run a faithful one here: a full reproduction needs the row's pinned SDK version, an LLM provider key, and Docker or a remote eval runtime, and the harness pins its SDK as a submodule at an exact commit rather than following the latest release. Two design paths exist. Re-running an existing row means using the SDK version that row records (v1.18.1 for the rows above) and the public benchmark harness at the pinned commit. Running a fresh evaluation on today's SDK v1.66.0 would produce new rows, not a re-verification of old ones. The benchmark code and per-row result archives are public; the execution is not, so I record it as designed and not performed.

## What you can inspect

- The index API returns the full composite rows: [index.openhands.dev/api/leaderboard](https://index.openhands.dev/api/leaderboard).
- The benchmark harness and its pinned SDK submodule: [github.com/OpenHands/benchmarks](https://github.com/OpenHands/benchmarks).
- The per-row run archives and visualizations linked in each row.
- The display-only mirror and its row separation: [benchlm.ai/benchmarks/openhandsindex](https://benchlm.ai/benchmarks/openhandsindex).
- The SDK repos, the SDK paper, and the launch post, all linked in Sources.

## Source map

Read-only inspection of public sources on 2026-12-03: no execution, no SDK install, no LLM API calls, no eval containers. Computations follow the recorded run-folder formula; cost-field unit inferred from the independent trace and labeled.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Repo state (94,818 stars) + SDK (1,442 stars, v1.66.0 @ `8d806dc`) + harness (MIT, submodule @ `43376f1`) | GitHub API + repository reads (+ PyPI 1.66.0) | read from file | T1 | 2026-12-03; stars drift |
| 33 scored rows + result links | Index API full snapshot | read from payload | T1 | 2026-12-03 |
| Canonical announcement | openhands.dev/blog/openhands-index | vendor-claimed | T1 | 2026-12-03 |
| Paper | "The OpenHands Software Agent SDK," arXiv:2511.03690v2 (22 Apr 2026) | preprint | T3 | as cited |
| Prior SOTA trace | "SOTA on SWE-Bench Verified…," OpenHands blog (17 Apr 2025) + paper Table 4 | vendor-claimed | T1 | not compared: predates V1 SDK |
| Independent mirror + analyst | BenchLM openhandsindex (snapshot 16 Nov 2026); GILD Intelligence reading | attributed | T3 | as dated |

## What changes the judgment

I recommend price-per-solved-task as the primary procurement lens when you read a control-plane benchmark: the leaderboard order is a model-harness-task composite, and the cost-per-solve table is the number a build-vs-buy decision actually needs.

The warning here is Index-specific harness conflation — a row is a model-harness-task composite, not a model ranking, and I do not extend that lesson to benchmark-judge blindness, which is a different mechanism and stays out of this analysis.

No passing bar for a swap test is supportable from a dry-run boundary: until a swap actually runs under one pinned harness, the test reports deltas only, and I record it as not performed.

What would change my judgment is a run: reproducing published rows on their recorded SDK versions, or executing the swap under one pinned harness. Until then, the Index is strong open evidence of what a control-plane benchmark can be — and not an independent verification of the models it lists.
