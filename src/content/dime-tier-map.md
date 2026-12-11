# Dime Tier Map: Ember 1.1 vs Haiku at $0.07–$0.10

**Short version.** I compared the live December 9 cut of the AA Intelligence
Index against Anthropic's pricing page: Muse Ember 1.1 Max scores about 41 at
$0.07 in / $0.35 out, ahead of Claude Haiku 5.5 Max's 37 at $0.10 / $0.50 on
both score and price — but Haiku bills five times base above 100,000 tokens,
so its claim holds only for sub-100k work. The old $0.10 Ember row is retired
and appears below as dated context only, never as a live option.

![Two-panel graphic: Muse Ember 1.1 Max scores about 41 at $0.07 in and $0.35 out, against Claude Haiku 5.5 Max at about 37 at $0.10 and $0.50 — with Haiku's price rising five times above 100,000 tokens, so its claim holds only for sub-100k work.](/images/artwork/dime-tier-map-lead-infographic.webp)

## The $0.10 shootout is dead

Muse Ember 1.1 Max scores about 41 at $0.07 — ahead of Haiku's 37 at $0.10 on both axes.

Re-pulling the AA leaderboard payload on December 9 — 292 model-variant records in the v5.0.2 family — found no live Ember row to answer it. The release record marks `muse-ember` deprecated (releaseDate 2026-11-09), and zero variant records for Muse Ember (Max) or (Xhigh) appear anywhere in the payload, so the 36 figure and the $0.10/$0.50 prices are dated context only, not live quotes. Muse Spark 1.3 is likewise deprecated (released 2026-09-02) with zero live variant rows — a distinct current release, Muse Spark Open (Xhigh) at about 25, is not the pinned row — so the 12.5× input-price story ($1.25 ÷ $0.10) recomputes from the old figures but has no live footing.

## The successor: Ember 1.1 Max at $0.07

The Ember line did not die; it moved. The same payload carries `muse-ember-1-1` — not deprecated, released December 8, 2026, one day before the pull — with variant Muse Ember 1.1 (Max) at about 41, $0.07 in / $0.35 out. Claude Haiku 5.5 Max sits at about 37 at $0.10 in / $0.50 out, not deprecated, released October 7, 2026. That is ~41 at $0.07 vs Haiku 37 at $0.10: a higher score at a lower price on both axes.

> **The number: ~41 at $0.07 vs Haiku 37 at $0.10.**
> **What it means:** Muse Ember 1.1 (Max) scores about 41 at $0.07 in / $0.35 out, ahead of Claude Haiku 5.5 Max at about 37 at $0.10 in / $0.50 out on both score and price.
> **What it doesn't mean:** Haiku's $0.10 price holds only below 100,000 tokens — above that threshold there is no $0.10 Haiku at all.
> **Takeaways:** 1) The old $0.10 Ember shootout is retired. 2) Ember 1.1 Max wins the head-to-head numbers outright. 3) Workload length decides whether Haiku's price applies.

## Haiku's boundary: the 100,000-token tier

Haiku's row survived verification cleanly, and Anthropic's own pricing page, fetched the same day, corroborates the $0.10/$0.50 base and closes the open tiering question. The embedded schedule reads input 0.1, output 0.5, with a `longContext` tier: threshold 100000 → input 0.5, output 2.5.

That is a five-times-base step-up above 100,000 tokens, and it narrows every Haiku value claim to sub-100k-token workloads. Above 100,000 tokens there is no $0.10 Haiku at all.

## The tier below: the $0.14–0.15 swarm, Solar, and Ling

Below both head-to-head rows sits the live budget tier. If your budget forces you down here, you are choosing a tier, not a winner: the swarm clusters at about 27–29 for $0.14–$0.15, well below Ember 1.1 Max at about 41 for $0.07, and no ranking inside the swarm survives rounding. All four rows re-pinned exactly, scores and both prices: MiniMax-M3.1-Flash at about 29, $0.15 in / $0.60 out; Qwen3.8-Flash-Next at about 28, $0.15 / $0.47; GLM-5.3-Flash (Max) at about 28, $0.15 / $0.50; MiMo-V2.6-Flash at about 27, $0.14 / $0.28. The rounded 28s hide a small payload gap, so treat Qwen against GLM as a tier, never a ranking.

Solar Pro 4 is the dominated contrast — "dominated" is my read of those numbers, not an AA label: about 14 at $0.30 in / $1.20 out, a higher price than the swarm for a lower score. Ling-3.2-air scores about 23 with null input and output prices — null is null, never zero — so it stays table-only, excluded from any per-dollar comparison, with no ratio invented; its listed-via-aggregator attribution is still unpinned (no aggregator page inspected) and its official price pin remains open.

## Source map

Desk research only; no live testing. Attribution for every score and AA price: artificialanalysis.ai, AA Intelligence Index v5.0.2 records pulled December 9. Displayed integers are standard rounding of quoted floats. Earlier pins are not proof.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| 292 `intelligenceIndex` records | artificialanalysis.ai models leaderboard embedded JSON payload (~1.5 MB, fetched Dec 9; `/text-to-text` returned a JS shell, discarded) | read from payload | T2 | Dec 9; payloads drift |
| Rate rows | Anthropic official pricing page embedded pricing JSON (~1.5 MB, same day) | vendor-claimed | T1 | Dec 9; recheck on change |

## What to do with this map

If your work stays below 100,000 tokens, Ember 1.1 Max takes the head-to-head on both axes — about 41 at $0.07 against Haiku's about 37 at $0.10 — and the retired $0.10 rows above stay dated context, not options. Haiku keeps the sub-100k band and the only vendor-pinned long-context schedule in the tier, which matters the moment a workload crosses 100,000 tokens and its price rises five times base. Below $0.10, pick from the swarm as a tier, skip Solar, and keep Ling on watch until its pricing is pinned. The boundary on all of it: a same-version cut from December 9 — a v6 release or a new flash/small launch moves this map, and AA lags launches by days.
