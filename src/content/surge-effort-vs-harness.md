# Thinking Effort vs Harness: Surge's Test

**Short version.** I read Surge's benchmark of Opus 5.5 in Claude Code across four harness setups and found vanilla xhigh thinking effort gaining 11.3 points at roughly 3.5 times the cost, ahead of the tested harness tweaks per run. The comparison Surge names but never runs — identical dollar or time budgets — stays untested, so no effort-beats-harness verdict survives budget matching. Every figure below is Surge's, vendor-run, on one model and one task set.

![Infographic: points gained over medium-effort vanilla with costs vs medium vanilla — vanilla xhigh effort +11.3 at about 3.5x; Claude /goal + /code-review +3.3 at 1.8x; Superpowers plugin +2.4 at about 1.1x; Compound Engineering about 0 at 8x with no statistically clear gain. Equal-budget ranking never run; worked example $0.12 to $0.41, score 14 to 100, one task only.](/images/artwork/surge-effort-vs-harness-lead.webp)

> **The number:** vanilla xhigh effort, +11.3 points at ~3.5x the cost of medium.
> **What it means:** on Surge's 100-task run, raising thinking effort bought more quality per run than any tested harness addition (+2.4 at ~1.1x; +3.3 at 1.8x; roughly nothing clear at 8x).
> **What it doesn't mean:** that effort wins when budgets are matched — Surge states that experiment was never run.
> **Takeaways:** fund effort or orchestration only against your own measured tasks; read every figure as vendor-run; hold the equal-budget cell open.

You face two ways to spend on an AI agent run: more thinking effort from the model, or more orchestration around it — a skills plugin, built-in review commands, a multi-agent plan-and-review loop. I read Surge's December 13 post because it holds the model fixed and prices both levers on the same 100 tasks, and the per-run answer is blunt: thinking harder won.

What I checked was narrow and entirely Surge's. I read the full post text on December 14. The setup held Opus 5.5 fixed inside Claude Code across 100 real software-engineering tasks drawn from Surge's sudo L7 benchmark, with underspecified prompts and expert-written rubrics across eight dimensions of engineering behavior. The harness comparisons ran at medium thinking effort, with one additional vanilla run at xhigh. I did not re-run anything, and the per-configuration charts on the page are images — every number I use comes from Surge's prose, not from a chart I measured.

The numbers, priced, with Surge's labels. Vanilla Claude Code at xhigh effort improved its score by 11.3 points over medium effort. Superpowers, a skills plugin enforcing plan-and-test discipline, gained 2.4 points at roughly 1.1 times the cost. Claude Code's built-in /goal followed by /code-review gained 3.3 points at 1.8 times the cost. Compound Engineering — plan, work, and review phases with specialized reviewer agents — cost 8 times vanilla without, in Surge's words, "a statistically clear improvement in our experiment". Two readings of the harness side stay open in the same paragraph: the additions genuinely helped, so this is effort-wins-per-run, not harnesses-do-nothing.

Where the extra thinking showed up was verification. Against medium effort, xhigh improved 14.9 points on Verification and Thoroughness, 9.8 on Persistence, and 7.0 on Thought Partnership on the sudo L7 rubric dimensions. The worked example I kept is a single task, not an average: a video-editing crash fix. The medium-effort agent patched the immediate cause and stopped, while the xhigh agent traced a fallback path and caught a second crash. Task score rose from 14 out of 100 to 100 out of 100; agent cost rose from $0.12 to $0.41 — "an extra 29 cents" for a working fix on that task. Across the run, xhigh cost about 3.5 times medium-effort vanilla.

The missing cell is the one that would settle your spending question. Surge names it directly: "There are some interesting experiments we haven't run yet. Would combining xhigh effort with /goal and /code-review produce even better results? How would the setups compare under identical dollar or time budgets?" I rechecked for a rerun, a second-model replication, or pinned versions and variance before drafting and found none. So the equal-budget ranking stays marked untested, and I hold that absence as an absence, not as a verdict for either side.

The limits travel with every figure. One model (Opus 5.5), one harness host (Claude Code), one task distribution (Surge's set). No harness versions or commits are pinned; per-configuration sample sizes and variance are not stated; no independent replication exists. One tension I could not resolve: the post says 100 tasks on sudo L7 while the sudo L7 paper's abstract describes a 60-task benchmark. I keep the post's "100 real software engineering tasks" as Surge's wording and flag the gap rather than smoothing it. A separate Vals harness benchmark I opened points the same direction on different ground: fixed-model scores differing little across stock harnesses while costs differ more. But it runs SWE-style tasks on stock harnesses only, so I carry it as context, never merged with Surge's figures. My method debt to the earlier `harness-tax-audit` piece is one line: it priced the harness as a line item from measured work, and I cite that method without re-arguing it.

## What you can inspect

- Hold the model fixed and compare effort against harness on your own task sample at matched spend — Surge's own recommendation is to benchmark additions on your tasks before adopting them.
- Read the per-run deltas with their cost multiples attached: +11.3 at ~3.5x, +2.4 at ~1.1x, +3.3 at 1.8x, roughly nothing clear at 8x — never the points without the price.
- Treat the worked example ($0.12 to $0.41, 14 to 100) as one task's story, not an average return on effort.
- Ask any harness claim for versions, sample sizes, and variance before comparing it with these figures — none are pinned here.
- Keep the equal-budget cell open: an identical-dollar or identical-time ranking is the experiment that would change the buying call.

## Source map

| Claim | Source + pinned link | Label | Tier | Freshness |
|---|---|---|---|---|
| Setup: Opus 5.5 fixed, 100 tasks, medium vs xhigh, underspecified prompts, expert rubrics, 8 dimensions | Surge AI blog, "We Benchmarked Coding Agent Harnesses. Thinking Harder Beat All of Them." (Dec 13, 2026) — https://surgehq.ai/blog/benchmarking-coding-agent-harnesses | Vendor-run | T2-with-caveats | First disclosure Dec 13, 2026; rechecked Dec 14 — no rerun/replication/versions |
| Headline deltas + cost multiples (+11.3; +2.4 @ ~1.1x; +3.3 @ 1.8x; ~0 @ 8x) | Same post, "Here's what we found" + recommendations | Vendor-run | T2-with-caveats | Same; prose pins only, charts-as-images not re-measured |
| Dimension deltas (+14.9 / +9.8 / +7.0) | Same post, "What did extra thinking actually buy us?" | Vendor-run | T2-with-caveats | Same |
| Cost anchors (3.5x; $0.12 → $0.41; 14/100 → 100/100) | Same post, video-editing example + recommendations | Vendor-run | T2-with-caveats | Same; single-task example |
| Scope bound + benchmark-on-your-own-tasks; versions/variance/replication absent | Same post, recommendations + closing; absence verified by targeted search of inspected text Dec 14 | Vendor scope caveat + not-found record | T2-with-caveats | Rechecked Dec 14 |
| Equal-budget cell untested | Same post, "There are some interesting experiments we haven't run yet…" | Vendor-stated gap | T2-with-caveats | Rechecked Dec 14 — still unrun |
| sudo L7 instrument context (60 tasks, 1,287 criteria, 8 dimensions, 85–86% grader agreement) | arXiv 2611.30517 abstract (Heiner et al.) — https://arxiv.org/abs/2611.30517 | Opened abstract, body uninspected | T2-abstract-only | Submitted Nov 23, 2026, rev Dec 2; non-load-bearing |
| Vals directional consistency (small score deltas, larger cost deltas; different instrument) | Vals AI Harness Benchmark (updated 12/9/2026) — https://www.vals.ai/benchmarks/harness-benchmark | Third-party, context only | T2-context | Opened Dec 14; never merged with Surge figures |

Companion notebook line: pins and verification notes for this article live in the run record (`02-evidence.md`), not in the prose above.

## What changes the judgment

My reading: on Surge's reported figures, the per-run effort lead holds for these configurations — xhigh effort bought the largest gain per run of anything Surge tested. It inverts or shrinks under matched budgets, on other models, hosts, or distributions, with newer versions, or under independent replication. Name the caution plainly: Compound Engineering cost 8 times vanilla without, in Surge's words, "a statistically clear improvement in our experiment" — on these tasks, at this spend, elaboration did not pay. That is a one-configuration caution, not a verdict on orchestration. What would void this framing: a Surge equal-budget rerun, a second-model replication, or pinned versions with stated variance. Until one of those lands, nothing here converts a vendor-run per-run lead into a verdict that effort beats orchestration. The most this article can say is what each lever cost per run, and which cell was never filled.
