# Gemini Helium GA: The 55 Is Bought at Maximum Thinking

**Short version.** I read Google's 18 December 2026 GA post, the Gemini API pricing docs, Artificial Analysis's Helium and Opus 5.5 pages, and the Helium model card, all on 21 December 2026. The supported finding is ladder-shaped: AA independently scores Helium from 21 at minimal thinking to 55 at xhigh, and the 55 — $3.80 per index task, 166k output tokens, 11.4 minutes — is a maximum-thinking measurement, while Google's efficiency percentages (40%+ fewer output tokens at default thinking, 20–30% lower internal coding costs) are Hydrogen-relative internal measurements that AA does not test. What remains unverified is whether any given rung produces usable output on your tasks; that is a success-rate-per-dollar measurement only your logs can make.

![Infographic: Gemini Helium's five thinking levels scored by Artificial Analysis from 21 at minimal to 55 at xhigh, with minutes per task rising per rung, pricing tiers, and the top-rung comparator against Claude Opus 5.5.](/images/artwork/gemini-helium-ga-lead.webp)

55 is Helium's Artificial Analysis Intelligence Index v5.1 score at its xhigh thinking level — the top rung of five. Your worker-model decision is not priced by the $1.50/$7.50 per-token sticker, because Helium's score and minutes per task both move as you turn the thinking dial: the same model scores 21 at minimal and 55 at xhigh, with time per index task rising from 0.8 to 11.4 minutes across that range. Google launched Helium GA on 18 December 2026 explicitly for high-volume, parallel-subagent work — scoped edits, bug fixes, file lookups under a larger coordinator's plan. Whether that positioning holds in your swarm depends on a choice the headline hides: which rung your tasks need, and what a completed task costs there. Everything below prices that choice rung by rung.

> **The number: $3.80.** Artificial Analysis reports $3.80 as Helium's average cost to evaluate one Intelligence Index task at xhigh. **What it means:** at maximum thinking, Helium reaches the same index score as Claude Opus 5.5 at max effort (55) for $3.80 against Opus's $12.22 per index task — about 31%, recomputed from AA's two published figures. **What it doesn't mean:** it is not the cost of a Helium call at the default thinking level, not your cost per completed subagent task, and not evidence for Google's internal 40% token or 20–30% coding-cost percentages, which AA does not measure. **Takeaways:** (1) the 55 is the price of maximum thinking, not the price of the model; (2) at the default High rung AA scores Helium 50 in 6.5 minutes per task — the rung your bill lives on if you leave the default unchanged; (3) your economics are success rate × cost at your rung, and AA publishes cost per task only at xhigh.

## The claim, with its labels attached

You are being sold a successor, not a bargain bin: Helium is adapted from Gemini Hydrogen, rolled out 18 December 2026 across the Gemini API, AI Studio, Antigravity, Gemini for business, the Gemini app, and AI Mode in Search for Pro/Ultra subscribers, and installed as the default model behind the new Gemini agent. Google positions it as the parallel worker under a larger coordinator — research, file lookups, and implementation tasks handed off while a model like Gemini Neon plans the harder, open-ended work — and illustrates the pattern with a swarm of 25 Helium testers whose reports Neon triages. Read that vignette as positioning, not measurement; the measurements come with their labels in the same sentences.

The efficiency claims are Hydrogen-relative and, where coding is concerned, internal. At its default thinking setting, Google says, Helium matches Hydrogen's top intelligence score while using over 40% fewer output tokens; in internal live coding tests it lowers *estimated* costs by 20% to 30% at medium thinking and completes coding turns up to two times faster at xhigh. The discipline claims carry the same provenance: in Google's internal evaluations, unrequested actions fall by more than half, fabricated claims nearly halve, repeat file reads drop 54%, and developers cancel or revert 40% fewer edits in live internal coding tests. Your final caveat for this section, stated once: AA corroborates the index scores and the per-token prices below; none of these percentages is corroborated by AA or by any independent measurement I located in-window, so treat them as Google's hypotheses about its own predecessor, measured on Google's own workloads.

Two third-party numbers Google reports deserve your separate attention, because their provenance differs. On Zapier's refreshed AutomationBench v1.5, Google reports Helium at 52.0%, ahead of some larger frontier models. On SWE-sweep at xhigh, Google reports 9.1% against Hydrogen's 5.3% with the mini-SWE harness at lower cost per task, and 18.9% against 13.5% with the Antigravity CLI harness driving parallel subagents. Both are vendor-reported values from third-party harnesses — better than internal-only, weaker than AA's own runs — and the draft's source map keeps them in that tier.

## The ladder

You do not buy "Helium's intelligence." You buy one of five thinking levels, and AA has measured all five on the same index (v5.1, nine evaluations from AA-Briefcase to Terminal-Bench 4.1) :

| Thinking level | AA Intelligence Index v5.1 | Minutes per index task |
|---|---|---|
| Minimal | 21 | 0.8 |
| Low | 25 | 1.1 |
| Medium | 40 | 3.0 |
| High (default) | 50 | 6.5 |
| Xhigh | 55 | 11.4 |

Three facts in that table do the work for your planning. First, the default rung is High, and AA scores it 50 — the same headline number Google cites for Hydrogen's top score, arrived at, on Google's internal account, with over 40% fewer output tokens. Second, the ladder is steep where it matters: Medium buys you 40 of the 55 points in 3.0 minutes; Xhigh adds 15 more points and nearly quadruples the time to 11.4 minutes — and even the final step, High 50 to Xhigh 55, costs 6.5 → 11.4 minutes for five points. Third, Minimal — the level Google reintroduced via the API for latency-sensitive routing and high-volume workloads moved from earlier Flash models — scores 21 at 0.8 minutes per task: fast, and by index standards weak, which bounds but does not settle whether your scoped subtasks survive it. Your missing data, stated once: AA publishes cost per task and output tokens per task only at Xhigh on the pages opened, so the per-rung dollar figures your budgeting needs are, for now, yours to measure.

## What the 55 costs

Your comparator, both at their top rung: Claude Opus 5.5 at max effort also scores 55 on AA's index, at $12.22 per index task, $4.00/$20.00 per 1M tokens, and 202k output tokens per task. Helium at xhigh reaches the same 55 at $3.80 per task and 166k output tokens — $3.80 ÷ $12.22 ≈ 31% of Opus's cost per index task, recomputed from AA's published figures. The 55 is bought at maximum thinking on both sides of that ratio; your reading should keep both rungs named whenever the ratio travels.

Your counterweight travels with it. At that same Xhigh rung, AA calls Helium "very verbose": 166k output tokens per index task against a 64.2k median, 11.4 minutes per task against a 9.2-minute median, 26.23 seconds to first answer token, at 243 output tokens per second. One sentence reconciles the two vendors' numbers without bending either: Google's 40%-fewer-tokens claim is at default (High) thinking against Hydrogen, while AA's verbosity is measured at Xhigh, where more thinking means more tokens by design — different rungs, so both can hold, and neither refutes the other. What neither gives you is the number your finance review will ask for: cost per *completed task on your workloads* at the rung you will actually run. The index tasks are AA's nine-evaluation suite at AA's settings, not your tickets.

## Pricing as billed

Your invoice is per processed token, thinking included. Google's pricing docs bill every token the model processes — output price explicitly includes thinking tokens; when grounding is used, internal tool instructions are counted as processed tokens as well. The tiers as fetched on 21 December 2026: Standard at $1.50/$7.50 per 1M tokens with implicit caching only at $0.075 (explicit caching is not supported); Batch and Flex at half price ($0.75/$3.75, caching $0.0375); Priority at $2.70/$13.50 (caching $0.135). Context is 1M tokens, with up to 128K default synchronous output and up to 1M via background long decode per the model card.

Your free-tier reading matters if you prototype on it: Standard free tier is free of charge for input, output, and caching, but Batch and Flex are not available on the free tier, and usage on the free tier is marked "Used to improve our products" — Yes on the free tier, No on paid tiers. Prototype economics and production economics are different documents; price your swarm on the paid rows.

## What you can inspect

- **Your rung.** Run each candidate level — Minimal, Low, Medium, High — against your real subtasks and record success rate, minutes, and billed tokens per *completed* task. Your usable rung is the cheapest one whose failures your coordinator can afford to catch.
- **Your coordinator's catch rate.** Helium's positioning assumes a larger model plans and triages. Your system-level quality is the pair's, not the worker's index score; test the handoffs, not just the worker.
- **Your percentage claims.** Treat the 40% / 20–30% / 2× figures as hypotheses pinned to Hydrogen and Google's internal workloads. Your logs against your incumbent worker are the replication that counts.
- **Your cache expectations.** Caching is implicit-only at $0.075 on Standard. If your harness assumes explicit cache control, your design, not the price list, has to change.
- **Your free-tier data term.** Free-tier usage may be used to improve Google's products. Keep prototype traffic and production traffic on different tiers on purpose.

## Sources and method

I read Google's [18 December 2026 GA post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) by Koray Kavukcuoglu; the [Gemini API pricing docs](https://ai.google.dev/gemini-api/docs/pricing) Helium section (Standard, Batch, Flex, Priority rows); Artificial Analysis's [Gemini Helium](https://artificialanalysis.ai/models/gemini-helium) page including its five-rung table and its [Claude Opus 5.5](https://artificialanalysis.ai/models/claude-opus-5-5) comparator page; and the [Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/), all on 21 December 2026. No model calls were made and no benchmark was reproduced for this audit; Google's internal percentages are attributed as Google's, AA's measurements as AA's, and the one derived ratio (31%) shows its inputs. AA performance figures are rolling-window measurements as fetched on that date.

Notebook line: the sentence that does the most work in this record is AA's ladder itself — 21 at minimal, 55 at xhigh, same model, same price list.

## Judgment

My judgment: give Helium a priced trial at the rung your tasks need, and do not make it your swarm's default on the strength of the 55. The ladder is the finding: AA measures a real capability curve (21 → 55) with time costs rising faster than scores at the top, and with both models at their top rung Helium reaches Opus 5.5's index score for about 31% of its per-task cost. The efficiency percentages that would settle your bill — token savings at default thinking, coding-cost reductions, turn-time gains — remain Google-internal and Hydrogen-relative, with AA's xhigh verbosity sitting in the other pan until someone measures your rung on your tasks. What would change this judgment: independent replication of the token and coding-cost claims at named rungs; AA publication of per-rung cost and tokens per task; and multi-turn, agentic cost-per-completed-task data from outside Google. Until then, your safest reading is the narrow one: a credible worker candidate with a priced ladder, vendor percentages that stay Google's, and a headline that belongs to its top rung.

