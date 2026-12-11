# The Harness Is the Price Tag

**Short version.** I read Arena's HarnessTax audit and found the same model can cost up to twice as much in a different harness at nearly the same success rate — so I now price the harness separately from the model. The tax starts with the first call's context, but the result holds only for the two tested benchmarks and pinned September versions.

![Two-panel graphic: Claude Code costs about 2.0 times as much as Pi on SWE-bench Lite at equal quality with success within ±2%, illustrated by Claude Fable 5 at $1.33 versus $0.67 per attempt for 97.8% versus 96.7% solved — a 1.1-point gap at roughly double the spend.](/images/artwork/harness-tax-audit-lead-infographic.webp)

You're choosing a coding agent by comparing models — but the same model can cost you about 2.0× as much in a different harness at nearly the same success rate. What if the bill you pay is set less by the model you pick than by the harness it runs inside — Claude Code, Codex CLI, or Pi?

## The setup: 21 pairs, same tasks, fixed prices

Arena and Berkeley Sky Lab tested 21 model–harness pairs — seven models in three harnesses (Claude Code 2.1.224, Codex CLI 0.146.0, Pi 0.85.1) — on the same 30 sampled tasks from each of two benchmarks, SWE-bench Lite and Terminal-Bench 2.0, with three attempts per task, high-effort native settings, a 100-turn cap, and each benchmark's official evaluator. Costs use one fixed direct-API price list dated September 1, 2026, applied equally to each model across harnesses. Means are averaged across each task's three attempts and then across tasks, with 95% confidence intervals from 10,000 bootstrap resamples. For your team, that means the model shortlist alone does not fix your bill — the harness you pair with it can roughly double it.

For SWE-bench Lite the containers had no external network access, the default web tools in Claude Code and Codex were disabled, and hosted tool declarations were rejected at the API level. That control matters: it keeps the comparison on the harness rather than on browsing luck.

## The ratios: cost moves, success barely does

Across shared models, Claude Code costs about 2.0× as much as Pi and 1.6× as much as Codex on SWE-bench Lite, and 1.5× as much as Pi on Terminal-Bench 2.0, using geometric means of cost ratios — while the average harness effect on success stays within ±2% and about ±5% respectively.

> **The number: 2.0×.**
> **What it means:** On SWE-bench Lite, Claude Code costs about 2.0× as much per equal-quality attempt as Pi across shared models, while success stays within ±2%.
> **What it doesn't mean:** It does not extend past the two tested benchmarks and pinned September versions, and the heaviest harness still holds the absolute record.
> **Takeaways:** 1) Price the model and the harness separately. 2) Success barely moves while cost-per-equal-quality does. 3) The first call's context starts the tax.

The worked example is Claude Fable 5 on SWE-bench Lite: 97.8% of attempts solved in Claude Code, 96.7% in Codex, 96.7% in Pi — at $1.33 versus $0.67 per attempt in Claude Code versus Pi, with 15.3 versus 15.4 turns per attempt. Turn definitions vary across harnesses, so read turn parity as context, not proof of equal work. The money point stands: roughly double the spend for a 1.1-point success gap.

## Where the money goes: the first call

The tax starts before the agent does anything clever. Across all seven models, Claude Code's mean initial context runs over 10× Pi's, with longer instructions and larger tool schemas — instruction characters of 2,873 for Pi, 18,114 for Codex, and 76,995 for Claude Code, corresponding to provider-reported input tokens of 1,972, 11,308, and 27,011.

Pi's side is deliberate minimalism: four tools — read, write, edit, bash — yet on the Pareto frontier for both benchmarks, a framing Pi's own README confirms when it describes skipping subagents and plan mode by default. Total spend also depends on caching, generated tokens, and later calls, so the first call sets the direction of the tax rather than its full amount. The abstract extends the same mechanism to re-sent context, including definitions of tools the model never calls.

## The pairing surprise: 9 of 12 won from outside

Provider-specific tuning does not guarantee the best pairing. Across the six Anthropic and OpenAI models on both benchmarks, an alternative harness takes the highest observed success rate in nine of twelve comparisons.

Two cases carry the point. Sonnet 4.6 solves 68.9% of attempts in Codex versus 66.7% in Claude Code on SWE-bench Lite at a similar cost. GPT-5.6 Sol reaches 83.3% in Pi versus 78.9% in Codex on Terminal-Bench 2.0 at about half the cost — $0.42 versus $0.76. The post notes the counterweight itself: OpenAI describes GPT-5-Codex as optimized for Codex, so I treat the pairing result as empirical, not as a law.

## What you can inspect

- Open the [post body](https://arena.ai/blog/coding-agents-harness-tax), pub 16 Sept 2026, upd 18 Sept 2026 — setup, measurement details, three findings.
- Check Figures 1–2 and 4 for ratios and 95% CI whiskers.
- Open the [companion site](https://harnesstax.github.io/) — traces, token accountant, dataset, code.
- Check the [paper abstract](https://arxiv.org/abs/2612.05657) (submitted 4 Dec 2026) for eight models and four benchmarks; orientation only.
- Open [Pi's README](https://github.com/earendil-works/pi) for the minimal-harness default.
- Pin versions and the September price-list date before you budget — both drift fast.

## Source map

Desk research only: no agent sessions, no workload replication. Ratios and counts quoted from the post after body checks, not re-derived from traces.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Cost decomposition + cache-hit handling | live post body + companion site + arXiv abstract + Pi README (traces not re-pulled) | vendor/post-claimed | T1 | as read |
| Prior framing credit | Portkey's earlier "Harness Tax" (post ref 10) | attributed | T2 | as cited |
| Contrary frame (study's own ending) | two open-source benchmarks possibly seen in training; richer harness features excluded; Fable 5 97.8% in Claude Code holds the absolute record | reported limits | T1 | as published |

## Pricing your next harness choice

Next time you compare models, hold the model fixed and price the harness as its own line item — in dollars on API billing, in quota burned faster on flat subscriptions, in time-to-first-token on local models (the last two inferred, not measured). No named harness is "better" overall; the frame is cost-per-equal-quality. What would change your reading is a replication on your own workload, pinned versions, tasks, and price list: same model, two harnesses.
