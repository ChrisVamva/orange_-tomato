# Which Harness Anti-Patterns Survive Contact With Real Work?

**Short version.** I read Anthropic's Dec-8 harness guide and re-derived its cost deltas from the published endpoints: a verification ritual adds about 23% (44 tickets, Claude Opus 5.5); a per-call reviewer about 89% and forced delegation about 55% on the same toy benchmark — sample sizes unstated beyond the ritual. An independent seven-model rebuild confirms the ritual's direction on every model and adds a refusal finding, but fails to reproduce the booster effect. No percentage here travels beyond the measured setups, and the closing names what would change that.

![Two-panel graphic: a verification ritual adds about 23% per ticket across 44 tickets, against a per-call reviewer at +89% and a delegation mandate at +55%.](/images/artwork/anthropic-unhobbling-lead-infographic.webp)

## Opening

If you run a harness on Claude models, the expensive question is what to strip. Anthropic's developers published a guide on December 8 that sorts harness anti-patterns into three habits: patching gaps Claude no longer has, prescribing how Claude must solve problems, and hiding the resource signals Claude plans around [U-01]. Each habit comes with a measured token cost from the team's own toy support-desk benchmark — a verification ritual adding about 23% per ticket across all 44 tickets, with no gain in accuracy [U-02]. I read the guide because the numbers are inspectable, and I read an independent rebuild alongside it because toy-ticket percentages deserve a second source before they touch a production harness.

What I checked was narrow and documented. I read the full guide on December 10: the three anti-pattern groups, the worked measurements, the overall guidance, and the two audit commands it ships in the `claude-api` skill [U-01], [U-08]. I read the independent rebuild the same day — JP Caparas's Sulat piece from December 9, which re-creates a small support-desk test (16 tickets, four mock tools) and runs seven models through the same prompt lines: Claude Opus 5.5, GPT 6.2 Sol, Gemini 4 Neon, Kimi K3.1 Pro, DeepSeek V4.1 Flash, MiniMax M4, and GLM 5.4, counting tokens rather than dollars, one run per cell [U-10]. I pinned the skill at commit `c82f95b` (December 4, the harness-audit update) and noted the earlier `prompt-audit` commit behind it [U-08]. The guide's chart values come from figure captions and alt text — the images expose no data payload — so I copied the endpoint pairs into the run dossier and recomputed every percentage from those stored inputs; the arithmetic confirms the published roundings [U-02–U-07]. The skill's 115 KB body I did not open, so I cite the commands and their pins, not their behavior [V3].

Three mandates, three bills — each scoped to what the guide actually measured. The verification ritual, a line telling the agent to look an order up again after any refund or escalation, raised cost per ticket from 1.59¢ to 1.95¢, about 23%, on average across all 44 tickets [U-02]. A reviewer model checking every tool call before it runs raised cost from 1.81¢ to 3.42¢, about 89%, without improving accuracy [U-03]. Requiring Claude to send fact-finding to a specialist — rather than just making one available — raised cost from 1.63¢ to 2.52¢, about 55%, with the specialist running its own lookups while Claude looked the same order up anyway [U-04]. A booster line, "be extra careful on every ticket," raised cost from 1.59¢ to 1.77¢, about 11%, by triggering a refund-history check [U-06]. I keep the sample-size discipline the captions force on me: only the ritual states 44 tickets; the other three report averages without a stated n, and I do not lend them the ritual's [V1].

The failure mode that isn't a surcharge is the budget. The guide shows Claude a token countdown on every tool result; with a 6,000-token budget for a 12-ticket shift, nothing enforces the limit, but as the countdown runs low Claude stops and writes hand-off notes that nothing picks up — 37 of 90 late-shift tickets resolved, 41%, against 90 of 90 with the same countdown from 40,000 tokens [U-05]. Late shift means the last five tickets across 18 shifts, and 37 of 90 recomputes to 41.1% from the stored endpoints. The mechanism matters more than the number: a visible limit sized below the work reads as a stop signal, not a plan-around signal.

The guide also ships the fix: run `/doctor prompt-audit` over Claude Code instructions, or `/claude-api prompt-audit` and `/claude-api harness-audit` over custom-harness prompts and code, from the pinned skill [U-08]. The guide's own demo planted eight anti-patterns one at a time and reports the audits cut cost per ticket from 2.23¢ to 1.72¢, about 23%, with accuracy moving 99.1% to 99.9% — and calls that illustrative, because the patterns were self-planted [U-07]. The rebuild's audit is the more useful data point: on a planted prompt, the prompt audit cost $1.87 and about three minutes over 20 turns, returned 11 findings, and cut tokens 18% to 50% against the planted version; with the ritual line then removed by hand, the cost came back to within 9% of baseline on every model, Opus 5.5 finishing under it [U-10]. Notably, the audit kept the double-check line — it flagged the ritual rather than removing it, because it could not see what the refund tool returns — so the ritual is the saving the audit will not take on its own [U-10].

What the rebuild says back is mixed, and I keep the divergences beside the claims. The ritual holds everywhere: +30% to +39% more tokens on all seven models, with no ticket changing outcome — lookups per ticket rising from 1.0 to 1.6 while the second lookup returns the same record [U-10].

| Model | Baseline tokens/ticket | Ritual delta |
|---|---|---|
| Claude Opus 5.5 | 2,836 | +35% |
| GPT 6.2 Sol | 1,221 | +34% |
| Gemini 4 Neon | 1,703 | +39% |
| Kimi K3.1 Pro | 1,953 | +33% |
| DeepSeek V4.1 Flash | 2,208 | +32% |
| MiniMax M4 | 2,560 | +30% |
| GLM 5.4 | 1,700 | +30% |

That range is bigger than the guide's 23%, and the two are not the same measure — tokens on 16 short tickets where a lookup dominates, against cost on 44 [U-10]. The booster did not reproduce at all: Opus 5.5 moved −2%, the other six +1% to +4%, plausibly because the rebuild has no refund-history tool for the line to trigger [U-06]. The reviewer overshot the guide by multiples — +139% on Opus 5.5 up to +583% elsewhere — and cost accuracy too, which the author attributes to his own reviewer build rather than to Claude — which cuts both ways, since the vendor's clean-accuracy result is likewise implementation-specific [U-03]. The budget effect needed a tighter vise than the guide's: 6,000 tokens never ran low on short tickets, but at 1,500, Opus 5.5 stopped after ticket six and DeepSeek V4.1 Flash after ticket seven — the early-stop direction reaching a non-Claude model [U-05]. And the rebuild adds a finding the guide only anticipates: a think-out-loud `<brainstorm>` line made Opus 5.5 refuse 5 of 5 single tries and 16 of 16 stacked, arriving as a normal response with no tool call and no customer reply — silent unless the harness checks `stop_reason` [U-09].

## What you can inspect

- Run the prompt audit over your own instructions, read what it flags and what it refuses to decide — the ritual line is the one it left standing [U-07], [U-08].
- Check `stop_reason` in the loop whatever else you change; a refused turn arrives quietly [U-09].
- Strip in this order on Claude harnesses: the re-lookup ritual, the per-call reviewer, the delegation mandate — each measured with no accuracy gain on the vendor benchmark [U-02], [U-03], [U-04].
- Drop boosters as an effort signal; the one measured saving failed to reproduce and the calibrated control is the effort parameter [U-06], [U-11].
- Measure before and after on your own tasks with pinned versions, as the guide itself instructs — and keep what weaker models still need, since narrow structure helps less capable models and becomes a ceiling only as they improve [U-11].

## Source map

Source audit only; no replication was run. Everything below travels with its pin; vendor figures stay theirs.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Anti-patterns + cost deltas (+23/+89/+55%) | Lance Martin, "Unhobbling agent harnesses" (claude.dev, 2026-12-08; not the anthropic.com index) | vendor-claimed + recomputed from figure captions | T1 | 2026-12-08 |
| 7-model rebuild, direction corroborated | JP Caparas, Sulat News, 2026-12-09 (method disclosed; author an OpenAI/Firecrawl/Devin ambassador) | attributed replication | T3 | 2026-12-09 |
| Audit commands as published | `anthropics/skills` `claude-api` @ `c82f95b` | pinned file | T1 | recheck on repo push |
| NOT established | per-condition samples beyond the ritual; unopened skill behavior; no independent must-delegate test | unverified | T3 | open items, cost-only as the guide states |

*Companion notebook line: figures and pins live in the run record, not in the prose above.*
## What changes the judgment

I would strip the ritual, the per-call reviewer, and the delegation mandate first on a Claude harness: each adds measured cost with no accuracy gain on the vendor's benchmark, and the rebuild confirms the ritual's direction on every model it tried. I would treat boosters as uncalibrated effort signals rather than savings — the one measured saving failed to reproduce — and I would check `stop_reason` in every loop regardless, because a refused turn arrives quietly. Whatever I strip, I would run the audit's suggestions through a before/after eval on my own tasks: no percentage here was measured on a production workload, and the one line I would not strip on the vendor's word alone is whatever a weaker model in the fleet still needs. Nothing here converts a toy-benchmark delta into a general saving — a same-harness eval with pinned commits on my own tickets is what would change the call.
