
# The Middle of the Leaderboard Is Lying to You

**Short version.** I mapped 22 mid-tier models on Artificial Analysis data and found one model that beats two pricier rivals on both price axes — while two $0.10 models outscore every price peer by 7+ points. My buying rule is now dominance first, price second, budget tier before the middle. The map holds only for the December pins and standard tiers; contributor discounts and prompt-length tiers sit outside it.

![Infographic: MiniMax-M4 (index 47 at $0.80/$3.10) beats Muse Spark 1.3 (37) and Qwen4 Max (43) while charging less on both price axes; a $0.10 budget pocket (Haiku 37, Ember 36) sits 7+ points above all sub-$0.15 peers.](/images/artwork/mid-tier-value-map-lead-infographic.webp)

## Opening

A team choosing a model for agent work usually reads the mid-tier as a ladder: higher price, higher score. I started from a different question after pulling the Artificial Analysis Intelligence Index v5.0.2 data of 5 Dec 2026: what if the middle of the leaderboard is not a ladder at all, but a map — with a dominated pair nobody should buy and a budget pocket nobody should miss?

I worked from the 22-model pull with both price axes, re-pinned all six load-bearing prices against official vendor pages on 7 Dec, and rechecked the leaderboard mirrors for rescoring. What follows is what the evidence supports, where it stops, and the two-rule framework I take from it.

## The setup: 22 models, two prices, one index

The Artificial Analysis Intelligence Index v5.0.2 is a nine-evaluation composite covering knowledge work, coding, science, and general ability — scores compare only within the same major version. The Dec-5 pull matched 22 mid-tier models by slug with index, input/output price, creator, and release date; 611 of the 777 listed models have no index at all (null means unmeasured, never zero), so I treat the map as the measured middle, not the field.

Two methodological notes before the numbers. First, every claim below is conditional on current pricing — vendor pages drift, and I re-pinned the six load-bearing figures on 7 Dec 2026. Second, the index was still v5.0.2 at recheck with no rescoring of this set; a version bump would break comparability outright.

## The dominance pair: M4 beats two pricier rivals twice over

MiniMax-M4 (index 47, $0.80/$3.10, released 3 Dec 2026) sits above Muse Spark 1.3 (37, $1.25/$4.25) and Qwen4 Max (43, $1.50/$4.50) while charging less on *both* price axes. That is strict dominance, not a tradeoff: on an output-heavy workload, Spark 1.3 and Qwen4 Max cost more per token *and* score lower. Qwen4's own price page confirms the $1.50/$4.50 pins as of 7 Dec.

The worked consequence is concrete. A team standardizing on Spark 1.3 for agent coding at default pricing pays roughly 1.6× the input price and 1.4× the output price of M4 for ten fewer index points. Step 5 (40, $1.00/$2.70) is the honest occupant of the mid-price band — the best mid-tier score at a mid-tier price, and the model the dominated pair should be compared against, not each other.

## The budget pocket: $0.10 models, 7+ points clear

At the cheap end sits a sharper surprise. Claude Haiku 5.5 (37) and Muse Ember (36) both price at $0.10/$0.50 — and both sit 7 or more index points above every other sub-$0.15 model: GPT-6 Luna (28), MiniMax-M3.1-Flash (29), GLM-5.3-Flash (28), Qwen3.8-Flash-Next (28). Ember's launch blog confirms the $0.10/$0.50 positioning as deliberate price-per-task design.

The score-per-dollar ladder (input) makes the pocket visible: Haiku 370, Ember 360, Luna 280, M4 ~59, Ling-3.2-air 46, Fable ~8. Two orders of magnitude separate the pocket from the frontier — which is exactly why the ladder intuition fails: price predicts rank poorly in the middle and inversely at the extremes.

## The new arrival: Ling-3.2-air gets priced

The Dec-5 pull listed Ling-3.2-air (23) with no price — unjudgeable on value. At the 7 Dec recheck it carries a list price of $0.50/$1.00, which slots it at 46 score-per-dollar: firmly mid-pack, not budget tier, and no threat to either finding above. I note the attribution honestly — the figures are aggregator-listed with an official Ant pricing page in existence but row-level figures unverified — and the draft retires the "unjudgeable" line rather than carrying it.

## The boundary: the discount that trains on you

One price undercuts the entire map: Muse Spark 1.3 Contributor mode at $0.10/$0.20. It is excluded from the dominance analysis on purpose — Meta uses Contributor traffic to improve its products. A team that can spend its own prompts as training data faces a different map; a team that cannot should compare standard tiers only. Similarly, Haiku 5.5's $0.10 input applies to prompts up to 100K tokens, with different pricing beyond — a one-line scope, not a footnote burial.

## What you can inspect

- The [AA Intelligence Index methodology](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index) — nine evaluations, v5-only comparability.
- The [AA changelog](https://artificialanalysis.ai/changelog) — Dec 3–7 entries; the v5→v6 watch for map invalidation.
- The six pinned vendor pages (all re-read 7 Dec 2026): MiniMax pricing overview; Alibaba Cloud Model Studio pricing; StepFun pricing; Meta pricing + Ember launch blog; Anthropic platform pricing; OpenRouter Ling-3.2-air.
- The vault corpus: `Reasearh workflow/AA sessions/AA 19-model comparison.md`, `AA output-price comparison.md`, and both scatter SVGs (input-price and output-price exhibits).
- The run package: `Reporting Center/Pi/outputs/aa-model-comparison/` — claim map C1–C7, tiered provenance S1–S10.

## Source map

Desk research only: no model evaluations, no API spend. Dominance relations re-derived, score-per-dollar recomputed from recorded inputs; index values quoted, not re-measured.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Method + changelog | AA methodology + changelog | read | T2 | as read |
| Prices | six vendor pricing pages + Dec-5 pull tables | vendor-claimed, dated pins | T1 | prices drift; recheck |
| Leaderboard mirrors | mirrors as cited | attributed | T3 | as read |
| Contrary frame (method's own ending) | third-party task-cost mix undisclosed (kept out of load-bearing claims); 611 unscored models = measured middle only | reported limits | — | — |

*Companion notebook: the 22-model dual-axis table with dated pins.*
## What I do with a broken ladder

My default reading: I check strict dominance before price — any model beaten on both axes at lower index leaves the shortlist — and I check the $0.10 tier before the middle, because a 7-point gap at equal price is the cheapest intelligence on the map. No model is "best" overall; the frame is fitness-to-workload. What would change my reading is repricing (a vendor move redraws the map), rescoring (AA re-measures a tier leader), or a version bump (v6 ends v5 comparability). Until then the boundary holds — December pins, standard tiers, measured middle.
