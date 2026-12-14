# Does GPT-6.3 Astra's "1 point behind, ~4x cheaper" survive its own table?

**Short version.** I checked OpenAI's price-parity claim for GPT-6.3 Astra against the launch table and the Artificial Analysis instrument that produced the figures. The composite survives and only the composite survives: 64 vs 65 on the Intelligence Index at $6.13 per task against $26.54, with the short-context qualifier doing heavy lifting. Two of OpenAI's own table rows undercut its broadest claim, and the fine print moves the price.

![Infographic: Artificial Analysis Intelligence Index at max effort — Fable 5.2 Max 65, Astra Max 64, Astra Persistent 63; cost per task $26.54 against $6.13, about 4.3x, with Astra's $6.13 splitting into $4.28 cached input plus $1.79 reasoning and answer. Short-context rates of 272K input tokens or fewer, live boards 2026-12-14.](/images/artwork/gpt-6-3-astra-price-parity-audit-lead.webp)

## 1. The deal as priced

The question is whether GPT-6.3 pricing survives contact with the Artificial Analysis Intelligence Index that produced its headline figures: a cost per task comparison of GPT-6.3 Astra against the boards that scored it.

OpenAI's pitch for GPT-6.3 Astra is the rarest sentence in this industry: prices are unchanged. Input stays $8 per million tokens, cached input $0.40, output $40 — the same as GPT-6.2 Astra. I verified that on the launch post and then on the pricing docs, where the essential qualifier lives: those rates are short-context rates, for requests at or under 272K input tokens. Cross that line and the long-context tier applies: $16 in and $60 out. Whether the entire request reprices at that point is the brief's reading, not the docs': pricing.md defines only the boundary — "Short context: ≤272K input tokens. Long context: >272K input tokens." — and states no request-scoping mechanics. Batch remains the escape hatch at half rate, and there is no Flex option on this model family at all.

So the "parity" in the question is real, published, and bounded by a context window. Everything that follows is about whether the performance half of the claim earns the price half.

> **The number:** 64 vs 65 on the Intelligence Index at $6.13 per task against $26.54 — about 4.3x — with roughly $4.28 of Astra's $6.13 in cached input against $1.79 of reasoning plus answer. **What it means:** on the labs' own accounting, Astra trails Fable 5.2 by a point on the composite while costing roughly a quarter of the per-task spend, because the workload caches. **What it doesn't mean:** that every workload saves the same — a cache-hostile or long-context mix reprices the gap from scratch. **Takeaways:** (1) the composite gap and the cost gap both check out as reported; (2) the saving is input-dominated, not uniform; (3) the short-context qualifier carries the price half of the claim.

## 2. What the composite actually says

The instrument under audit is Artificial Analysis's Intelligence Index v5.0.2, nine evaluations weighted 40% public and 60% private by index weight. Its live headline reads: Claude Fable 5.2 at max effort scores 65, GPT-6.3 Astra at max scores 64, Astra's persistent mode 63. A one-point gap on the composite. That part of the sentence checks out.

The cost half checks out too, on the labs' own accounting. Artificial Analysis builds cost per task from input, cache-hit, cache-write, reasoning, and answer prices divided by task count. The page payload puts Astra's max-effort task at $6.13 against Fable 5.2's $26.54 — a factor of about 4.3. The decomposition tells you where the advantage lives: roughly $4.28 of Astra's $6.13 is cached input, against $1.79 of reasoning plus answer. This is a caching story before it is a pricing story, and any workload that defeats the cache starts unwinding the 4x from the inside.

## 3. Where the numbers hold

The launch table's best rows are genuinely strong. Vals Code Migration v1.1 at 89.6% beats Opus 5.5's 80.5% and Fable 5.2's 85.8% outright. Terminal-Bench 4.1 at 67.3% and $4.40 a task against Fable's $49.98 makes the post's own TB41 line — "at one-tenth of Fable's cost per task" (launch-post results section) — arithmetic, not adjectives. That 67.3 is a snapshot, though: the live TB41 board now shows Kimi K3.1 Pro at 68.2 with Astra at 66.7 (Xhigh) and 66.2 (Max) — see §5. Terminal-Bench-Science is an Astra lead on the live board: 82.9% at max, with persistent and Xhigh both at 79.0%. And the persistent-mode results OpenAI reports are large deltas, not rounding: 78.5% versus 67.3% at max on the math-research evals and 76.5% versus 60.8% on KernelGen, with up to 24 hours allowed per problem.

## 4. Where OpenAI's own table disagrees

Then I read the table against the vendor's broad claim, and twice the table wins. The claim, quoted verbatim from the launch-post results section: "At medium effort, a setting people more commonly use for day-to-day work, GPT‑6.3 Astra achieves the highest scores and the lowest cost per task across key benchmarks". That sentence introduces three medium-effort bar charts — AA index (Astra 57.2, +2.3 pts), TB41 (0.606, +5.5 pts), FrontierCode (0.448, +7.9 pts) — whose comparator sets are Claude Opus 5.5 and Gemini 4 Neon only. Fable 5.2 appears in none of them. The max-effort table rows, with Fable in the frame, read differently: 64.0 against Fable's 64.8; 48.4% against Fable's 48.8%. The post discloses no per-model effort settings, so the medium-vs-max slice difference is my inference, not the post's disclosure. The live Artificial Analysis board confirms the FrontierCode row independently: Fable 5.2 Max 48.8, Astra Max 48.4.

It gets worse before it gets better. On that same FrontierCode board, the predecessor GPT-6.2 Astra at Xhigh scores 49.0, against the new model's 48.4 at Max. The board's 49.1 figure now resolves to a named model: Claude Fable 5.2 (High, Default Fallback). On the live Briefcase board, re-pinned 2026-12-14 ~19:00 UTC: GPT-6.3 Astra (Max) 1752.5 (shown as 1753; CI −11/+13) and Claude Opus 5.5 (Xhigh) 1753.42 (shown as 1753; CI −9/+10). Above them sit Claude Fable 5.2 (Max) 1776.35 (shown as 1776; CI −10/+12), Claude Opus 5.5 (Max) 1790.4 (shown as 1790; CI −9/+10), and Claude Sonnet 5.5 (Max) 1805 (−9/+10). The one-point composite gap is a composite-level truth; board by board, the figures read differently. And the medium-effort sentence sits next to the verified composite triple — Fable 5.2 Max 65, Astra Max 64, Astra Persistent 63. The per-effort ladder values (Medium 57 among them) could not be re-verified against the rendered model page at edit time. The triple carries the rebuttal, not the ladder.

None of this touches the composite. All of it touches the idea that the composite describes every workload.

## 5. The asterisks with dollar signs

Three more qualifications belong in the price, not the footnotes. The long-context tier: a workload that crosses 272K input tokens is priced at the $16/$60 tier, and at that point the 4.3x ratio against Fable needs recomputing from scratch. I could not do it, because no token-matched comparison exists from either lab. Persistent mode is not a free upgrade: on Terminal-Bench-Science it scores 79.0 against max's 82.9, losing about four points for the extra time. And the boards move. Since commissioning, Briefcase drifted 1755 to 1753, and the Terminal-Bench 4.1 post figure of 67.3 reads about a point higher than the live max of 66.2. The AutomationBench gap reads −0.2 live rather than the brief's −1. I used live figures throughout and said so where they differ. Board figures re-pinned live 2026-12-14 ~19:00 UTC; same-day drift applies.

There are also things I could not verify and therefore do not assert. No independent rerun of these results exists in the sources I checked. No Ultrafast tier is documented for 6.3 Astra at all. No METR verdict surfaced, and the Coding Agent Index figure stays brief-sourced.

## What you can inspect

1. **The price qualifier.** Compare the launch post's pricing paragraph ($8/$0.40/$40, unchanged from GPT-6.2) against the pricing page footnote and pricing.md boundary: the quoted rates are short-context rates at or under 272K input tokens, with a $16/$60 long-context tier above it.
2. **The two contradicting rows.** Read the launch post's max-effort table rows for the Intelligence Index (64.0 vs 64.8) and FrontierCode-AA 2.0 (48.4% vs 48.8%) against the medium-effort sentence and its three charts — and check which models each chart actually includes.
3. **The live boards.** Re-open the Artificial Analysis Briefcase, Terminal-Bench 4.1, FrontierCode-AA 2.0, and Terminal-Bench-Science boards on the day you decide: figures drifted during this audit alone (Briefcase 1755 to 1753; TB41 post-67.3 vs live-max-66.2), and same-day drift applies.
4. **The silences.** Search the checked sources for an independent rerun of any headline cell, an equal-output-token cost comparison, an Ultrafast tier for 6.3 Astra, or a METR verdict — each absence below is a finding, not an oversight.

## Source map

| Claim | Source + link | Label | Tier | Freshness |
|---|---|---|---|---|
| $8/$0.40/$40 unchanged from 6.2 | OpenAI launch post pricing paragraph, https://openai.com/index/introducing-gpt-6-3-astra/ | OpenAI launch post, Dec 11 | T1 | Rechecked 2026-12-14 |
| ≤272K qualifier; long tier $16/$60/$0.80; Batch half-rate, no Flex; no 6.3 Ultrafast row | OpenAI pricing docs Standard/Fast/Ultrafast/Batch tables, https://developers.openai.com/api/docs/pricing.md, plus pricing page under-272K footnote, https://openai.com/business/pricing/ | OpenAI pricing docs + pricing page | T1 | Rechecked 2026-12-14 |
| 64.0/$6.13 vs 64.8/$26.54; 48.4/$7.78 vs 48.8/$43.37; 89.6/$46.77; 67.3/$4.40 vs $49.98; 78.9/$10.28; persistent 78.5/76.5; 3× usage; +25% API | OpenAI launch post results tables + persistent section, https://openai.com/index/introducing-gpt-6-3-astra/ | OpenAI launch post, Dec 11 | T1 (vendor rendering) | Rechecked 2026-12-14 |
| 65 / 64 / 63 headline; cost/task method; $6.13 vs $26.54 payload; effort ladder 63/64/62/61/57/43 | AA Index page, https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index, plus AA model page, https://artificialanalysis.ai/models/gpt-63-astra | AA Index page + AA model page | T2 | Rechecked 2026-12-14 |
| 40/60 weight split; 9-eval list; independence statement | AA methodology, https://artificialanalysis.ai/methodology/intelligence-benchmarking | AA methodology | T2 | Rechecked 2026-12-14 |
| Briefcase Astra Max 1752.5 (shown 1753; CI −11/+13); Opus 5.5 Max 1790.4; Fable 5.2 Max 1776.35; Opus 5.5 Xhigh 1753.42; Sonnet 5.5 Max 1805 | AA Briefcase board, https://artificialanalysis.ai/evaluations/aa-briefcase | AA Briefcase board | T2 | Re-pinned live 2026-12-14 ~19:00 UTC |
| TB-Science 82.9 / 79.0 / 79.0 | AA TB-Science board, https://artificialanalysis.ai/evaluations/terminal-bench-science | AA TB-Science board | T2 | Live 2026-12-14 |
| AutomationBench Neon Xhigh 79.3; Astra max 76.2; Fable max 76.4 | AA AutomationBench board, https://artificialanalysis.ai/evaluations/automationbench-aa | AA AutomationBench board | T2 | Re-pinned live 2026-12-14 ~19:00 UTC |
| FrontierCode leader Claude Fable 5.2 (High) 49.1; 6.2-Xhigh 49.0; Fable max 48.8; Astra max 48.4 | AA FrontierCode board, https://artificialanalysis.ai/evaluations/frontiercode-2-0 | AA FrontierCode board | T2 | Re-pinned live 2026-12-14 ~19:00 UTC |
| TB41 Kimi 68.2; Astra Xhigh 66.7, max 66.2 | AA TB41 board, https://artificialanalysis.ai/evaluations/terminalbench-4-1 | AA TB41 board | T2 | Re-pinned live 2026-12-14 ~19:00 UTC |
| Codex 0.177.3 default-model entry (Dec 11); Bedrock/Vertex notes | Codex changelog, https://developers.openai.com/codex/changelog/ | Codex changelog | T1 | Rechecked 2026-12-14 |

Companion notebook line: the claim IDs, pins and quote checks live in the run record (`02-evidence.md`), not in the prose above.

## What changes the judgment

My reading: if your workload fits under 272K tokens, caches well, and looks like the composite — agentic coding and science tasks at high effort — the parity claim survives, and the price is the story. If your workload is long-context, cache-hostile, or lives on any single board where another model's figure is the one to beat, price the long tier and the board, not the headline.

That is the composite-led verdict the evidence supports: 64 against 65 at $6.13 against $26.54 on each lab's own token mix, bounded by the short-context qualifier, the two rows where the launch table reads below Fable, and boards that move the same day. What would change it: a flagship price move or an index revision that voids these numbers; a token-matched comparison that reprices the long tier; or an independent rerun that moves any headline cell. Until one of those lands, the claim is true in the aggregate and unactionable without the asterisks — which is why the asterisks are the point.
