# Dime Tier Map: Ember 1.1 vs Haiku at $0.07–$0.10

**Short version.** I compared the live December 9 cut of the AA Intelligence
Index against Anthropic's pricing page: Muse Ember 1.1 Max scores about 41 at
$0.07 in / $0.35 out, ahead of Claude Haiku 5.5 Max's 37 at $0.10 / $0.50 on
both score and price — but Haiku bills five times base above 100,000 tokens,
so its claim holds only for sub-100k work. The old $0.10 Ember row is retired
and appears below as dated context only, never as a live option.

![Two-panel graphic: Muse Ember 1.1 Max scores about 41 at $0.07 in and $0.35 out, against Claude Haiku 5.5 Max at about 37 at $0.10 and $0.50 — with Haiku's price rising five times above 100,000 tokens, so its claim holds only for sub-100k work.](/images/artwork/dime-tier-map-lead-infographic.webp)

## The $0.10 shootout is dead

The original question for this piece was which $0.10 model wins the dime tier:
Muse Ember (36) or Claude Haiku 5.5 Max (37 at $0.10 in / $0.50 out) [D1, D2].
I re-pulled the AA leaderboard payload on December 9 — 292 model-variant
records in the v5.0.2 family — and the Ember half of that shootout no longer
exists live. The release record reads `"slug":"muse-ember","deprecated":true,
"releaseDate":"2026-11-09"`, and zero variant records for Muse Ember (Max) or
(Xhigh) appear anywhere in the 292-record payload [D1, D7]. The 36 figure and
the $0.10/$0.50 prices are un-re-pinnable against live AA: I can neither
confirm, deny, nor quote them from the current index [D1].

Muse Spark 1.3 went the same way: `"slug":"muse-spark-1-3","deprecated":true,
"releaseDate":"2026-09-02"`, zero live variant rows [D3]. (A distinct current
release, Muse Spark Open (Xhigh) at index 24.88, is not the pinned row.) The
12.5× input-price value story — Ember 12.5× cheaper than Spark at one point
apart — leaves with them: it recomputes correctly from the brief's own figures
($1.25 ÷ $0.10) but has no live footing, so I carry both retired rows below as
dated dossier context only, flagged U1 [D3, D7].

## The successor: Ember 1.1 Max at $0.07

The Ember line did not die; it moved. The same payload carries a successor
release record for `muse-ember-1-1` — not deprecated, released December 8,
2026, one day before my pull — with variant Muse Ember 1.1 (Max) at index
40.76129367865 (about 41), `price1mInputTokens 0.07`,
`price1mOutputTokens 0.35` [D1]. That is a higher score than Haiku at a lower
price on both axes — the $0.07 row undercuts the $0.10 row while beating it.

I state the comparison exactly as pinned, with nothing smoothed: Ember 1.1
Max ~41 at $0.07 in / $0.35 out, released December 8, 2026, not deprecated;
Claude Haiku 5.5 Max at index 36.5350486385192 (about 37) at $0.10 in / $0.50
out, not deprecated, released October 7, 2026 [D1, D2]. Attribution for every
score and AA price in this article: artificialanalysis.ai, AA Intelligence
Index v5.0.2 records pulled December 9, 2026. Same-version-family comparison
only; I rebuild on a v6 release or a new flash/small launch, since AA lags
launches by days.

## Haiku's boundary: the 100,000-token tier

Haiku's row survived verification cleanly — and Anthropic's own pricing page,
which I fetched the same day, corroborates the $0.10/$0.50 base exactly and
closes the open tiering question the brief carried [D2]. The embedded pricing
schedule for Haiku 5.5 reads input 0.1, output 0.5, with a `longContext`
object: threshold 100000 → input 0.5, output 2.5.

That is a five-times-base step-up above 100,000 tokens, and it narrows every
Haiku value claim in this piece to sub-100k-token workloads. Above 100,000
tokens there is no $0.10 Haiku at all. Any "Haiku wins at identical prices"
phrasing from the original framing is therefore dead on both halves: the
identical-price rival is retired, and the identical price itself expires past
the threshold [D2].

## The tier below: the $0.14–0.15 swarm, Solar, and Ling

Below both head-to-head rows sits the live budget tier, and I treat it
strictly as a tier — never a ranking, which is a hard constraint on this
piece. All four rows re-pinned exactly, scores and both prices [D4]:
MiniMax-M3.1-Flash at 29.0595214290458 (about 29), $0.15 in / $0.60 out;
Qwen3.8-Flash-Next at 28.4739925645252 (about 28), $0.15 / $0.47;
GLM-5.3-Flash (Max) at 27.742995221489 (about 28), $0.15 / $0.50; MiMo-V2.6-Flash
at 26.8287082454669 (about 27), $0.14 / $0.28.

Note the rounding: 28.47 versus 27.74 is not an exact tie in the payload, so
"tie, order arbitrary" is my editorial framing of the rounded display — any
ranking language over Qwen versus GLM would mislead, and I use none [D4].

Solar Pro 4 is the dominated contrast: index 14.1589437644357 (about 14) at
$0.30 in / $1.20 out — higher price than the swarm for a lower score [D5].
"Dominated" is my read of those numbers, not an AA label. Ling-3.2-air scores
23.4389508395346 (about 23) with null input and output prices — null is null,
never zero — so it stays table-only, excluded from any per-dollar comparison,
with no ratio invented [D6]. Its listed-via-aggregator attribution is still
unpinned (no aggregator page inspected), and its official price pin remains
open [D6, U2–U3].

## Source map

Desk research only; no live testing. Displayed integers are standard rounding of quoted floats. Earlier pins are not proof; every live figure was re-read at source on December 9.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| 292 `intelligenceIndex` records | artificialanalysis.ai models leaderboard embedded JSON payload (~1.5 MB, fetched Dec 9; `/text-to-text` returned a JS shell, discarded) | read from payload | T2 | Dec 9; payloads drift |
| Rate rows | Anthropic official pricing page embedded pricing JSON (~1.5 MB, same day) | vendor-claimed | T1 | Dec 9; recheck on change |

## Judgment: a map, not a winner

Ember 1.1 wins the head-to-head numbers outright, and I do not crown Haiku to
balance the story — the v1 risk inverted, and the honest output is a map. I hold
that map line, and I keep the retired rows fenced, the full swarm, and the Ling
watch-item, because Chris called all four that way at Stage 5 (map with no lean;
keep the context, the rows, and the watch-item).
Haiku keeps two things: the sub-100k-token band at $0.10/$0.50 and the only
vendor-pinned long-context schedule in the tier, which matters the moment a
workload crosses 100,000 tokens. The swarm below absorbs tighter budgets
without ranking its members; Solar marks the do-not-pick contrast; Ling stays
a watch-item until its pricing is pinned. The boundary on everything above:
same-version cut, December 9, 2026 — v6 or a new launch moves it.

## Judgment questions for Stage 5

1. Verdict strength (anchors: D1 counterevidence row, D2): the ledger supports
   "Ember 1.1 wins the numbers outright" — should the judgment lean that hard,
   or hold strictly to map-not-winner with no lean? Draft default: map, no
   lean.
2. Retired-row hardness (anchors: D1, D3, D7/U1): should the retired Ember-36
   and Spark rows stay visible as dated context, or be cut entirely to keep
   the piece live-only? Draft default: keep, clearly fenced.
3. Swarm depth (anchor: D4): four rows with exact prices — keep all four in
   the body, or compress to a range line and move exacts to method? Draft
   default: keep all four, tier framing mandatory.
4. Ling keep-or-cut (anchors: D6, U2–U3): with attribution still unpinned,
   keep Ling as a one-line watch-item or cut until the official pin lands?
   Draft default: keep one line, caveat attached.
