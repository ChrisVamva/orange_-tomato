# Which Harness Anti-Patterns Survive Contact With Real Work?

**Short version.** I read Anthropic's Dec-8 harness guide and re-derived its cost deltas from the published endpoints: a verification ritual adds about 23% (44 tickets, Claude Opus 5.5); a per-call reviewer about 89% and forced delegation about 55% on the same toy benchmark — sample sizes unstated beyond the ritual. An independent seven-model rebuild confirms the ritual's direction on every model and adds a refusal finding, but fails to reproduce the booster effect. No percentage here travels beyond the measured setups.

![Two-panel graphic: a verification ritual adds about 23% per ticket across 44 tickets, against a per-call reviewer at +89% and a delegation mandate at +55%.](/images/artwork/anthropic-unhobbling-lead-infographic.webp)

A visible limit sized below the work reads as a stop signal, not a plan-around signal. With a 6,000-token budget for a 12-ticket shift, nothing enforces the limit, but as the countdown runs low Claude stops and writes hand-off notes that nothing picks up — 37 of 90 late-shift tickets resolved, 41%, against 90 of 90 with the same countdown from 40,000 tokens. If you run a harness on Claude models, the expensive question is what to strip: Anthropic's December 8 guide sorts anti-patterns into patching gaps Claude no longer has, prescribing how Claude must solve problems, and hiding the resource signals Claude plans around, each with a measured token cost from the team's toy support-desk benchmark.

The independent rebuild is JP Caparas's Sulat piece: a small support-desk test (16 tickets, four mock tools) across seven models, counting tokens rather than dollars, one run per cell. Guide percentages recompute from the figure-caption endpoints — the arithmetic confirms the published roundings — and the `claude-api` skill is pinned at `c82f95b`, behind an earlier `prompt-audit` commit, for its audit commands, not its unopened 115 KB body.

Three mandates, three bills — each scoped to what the guide actually measured. The verification ritual, a line telling the agent to look an order up again after any refund or escalation, raised cost per ticket from 1.59¢ to 1.95¢, about 23%, on average across all 44 tickets. A reviewer model checking every tool call before it runs raised cost from 1.81¢ to 3.42¢, about 89%, without improving accuracy. Requiring Claude to send fact-finding to a specialist — rather than just making one available — raised cost from 1.63¢ to 2.52¢, about 55%, with the specialist running its own lookups while Claude looked the same order up anyway. A booster line, "be extra careful on every ticket," raised cost from 1.59¢ to 1.77¢, about 11%, by triggering a refund-history check. Only the ritual states 44 tickets; the other three report averages without a stated n, so do not lend them the ritual's.

The guide shows Claude a token countdown on every tool result. Late shift means the last five tickets across 18 shifts, and 37 of 90 recomputes to 41.1% from the stored endpoints.

> **The number: 37 of 90 / 41%.**
>
> **What it means:** With a 6,000-token budget for a 12-ticket shift, Claude resolved 37 of 90 late-shift tickets (41%), against 90 of 90 with the same countdown from 40,000 tokens.
>
> **What it doesn't mean:** Nothing enforces the limit — as the countdown runs low Claude stops and writes hand-off notes nothing picks up, on a toy support-desk benchmark rather than a production workload.
>
> **Takeaways:** 1) The verification ritual adds about 23% across 44 tickets with no gain in accuracy. 2) The rebuild confirms the ritual's direction on all seven models, at +30% to +39% more tokens. 3) Check `stop_reason`, because a refused turn arrives quietly.

The guide also ships the fix: run `/doctor prompt-audit` over Claude Code instructions, or `/claude-api prompt-audit` and `/claude-api harness-audit` over custom-harness prompts and code, from the pinned skill. The guide's own demo planted eight anti-patterns one at a time and reports the audits cut cost per ticket from 2.23¢ to 1.72¢, about 23%, with accuracy moving 99.1% to 99.9% — and calls that illustrative, because the patterns were self-planted. The rebuild's audit is the more useful data point: on a planted prompt, the prompt audit cost $1.87 and about three minutes over 20 turns, returned 11 findings, and cut tokens 18% to 50% against the planted version; with the ritual line then removed by hand, the cost came back to within 9% of baseline on every model, Opus 5.5 finishing under it. Notably, the audit kept the double-check line — it flagged the ritual rather than removing it, because it could not see what the refund tool returns — so the ritual is the saving the audit will not take on its own.

## What the seven-model rebuild found

The ritual holds everywhere: +30% to +39% more tokens on all seven models, with no ticket changing outcome — lookups per ticket rising from 1.0 to 1.6 while the second lookup returns the same record.

| Model | Baseline tokens/ticket | Ritual delta |
|---|---|---|
| Claude Opus 5.5 | 2,836 | +35% |
| GPT 6.2 Sol | 1,221 | +34% |
| Gemini 4 Neon | 1,703 | +39% |
| Kimi K3.1 Pro | 1,953 | +33% |
| DeepSeek V4.1 Flash | 2,208 | +32% |
| MiniMax M4 | 2,560 | +30% |
| GLM 5.4 | 1,700 | +30% |

That range is bigger than the guide's 23%, and the two are not the same measure — tokens on 16 short tickets where a lookup dominates, against cost on 44. The booster did not reproduce at all: Opus 5.5 moved −2%, the other six +1% to +4%, plausibly because the rebuild has no refund-history tool for the line to trigger. The reviewer overshot the guide by multiples — +139% on Opus 5.5 up to +583% elsewhere — and cost accuracy too, which the author attributes to his own reviewer build rather than to Claude — which cuts both ways, since the vendor's clean-accuracy result is likewise implementation-specific.

The budget effect needed a tighter vise than the guide's: 6,000 tokens never ran low on short tickets, but at 1,500, Opus 5.5 stopped after ticket six and DeepSeek V4.1 Flash after ticket seven — the early-stop direction reaching a non-Claude model. And the rebuild adds a finding the guide only anticipates: a think-out-loud `<brainstorm>` line made Opus 5.5 refuse 5 of 5 single tries and 16 of 16 stacked, arriving as a normal response with no tool call and no customer reply — silent unless the harness checks `stop_reason`.

## What you can inspect

- Run the prompt audit over your own instructions, read what it flags and what it refuses to decide — the ritual line is the one it left standing.
- Check `stop_reason` in the loop whatever else you change; a refused turn arrives quietly.
- Strip in this order on Claude harnesses: the re-lookup ritual, the per-call reviewer, the delegation mandate — each measured with no accuracy gain on the vendor benchmark.
- Drop boosters as an effort signal; the one measured saving failed to reproduce and the calibrated control is the effort parameter.
- Measure before and after on your own tasks with pinned versions, as the guide itself instructs — and keep what weaker models still need, since narrow structure helps less capable models and becomes a ceiling only as they improve.

## Source map

Source audit only; no replication was run. Everything below travels with its pin; vendor figures stay theirs.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Anti-patterns + cost deltas (+23/+89/+55%) | Lance Martin, "Unhobbling agent harnesses" (claude.dev, 2026-12-08; not the anthropic.com index) | vendor-claimed + recomputed from figure captions | T1 | 2026-12-08 |
| 7-model rebuild, direction corroborated | JP Caparas, Sulat News, 2026-12-09 (method disclosed; author an OpenAI/Firecrawl/Devin ambassador) | attributed replication | T3 | 2026-12-09 |
| Audit commands as published | `anthropics/skills` `claude-api` @ `c82f95b` | pinned file | T1 | recheck on repo push |
| NOT established | per-condition samples beyond the ritual; unopened skill behavior; no independent must-delegate test | unverified | T3 | open items, cost-only as the guide states |

## What changes the judgment

Strip in measured order on a Claude harness, size the visible budget to the shift you actually assigned, and check `stop_reason` in every loop regardless — a refused turn arrives quietly. Then measure on your own tickets with pinned versions: no percentage here was measured on a production workload, and a same-harness eval on your own tickets is what would change the call.
