# The Token Is the Cheap Part: Why AI Bills Bleed on Review, Rework, and Failure

**Short version.** I read Capgemini's 12 November snapshot, the IDC tracker update, Reuters' reporting, and a Tenstorrent serving preprint, and I found the overrun is a measurement problem: 59% of surveyed enterprises run 24% over budget while tracking spend instead of cost per verified outcome. The token gap is real — open-weight tokens run 87% cheaper — but my three worked scenarios show delivery costs compressing that gap to less than a third at the outcome level. These are enterprise-survey perceptions from $1B+ firms, not an audited census, and every constructed figure below is labeled as such.

![Two-panel graphic: open-weight tokens cost 87% less, but cost per verified outcome compresses to $80.70 versus $58.01 — only about 28% less once review and retries are counted.](/images/artwork/ai-yield-cost-per-verified-outcome-lead-infographic.webp)

## The executive surprise

Token prices are at an all-time low, yet 59% of executives told Capgemini's researchers their AI spending came in significantly over expectations or budget over the past year — 24% over on average, with one in five overshooting by more than 30%. If the raw material keeps getting cheaper, why does the bill keep getting bigger?

Two facts about that survey belong next to its numbers, because they shape everything below. First, it covers 500 CXO-level executives at firms with over $1 billion in annual revenue across 10 countries — large-enterprise perceptions, not a census of every company using AI. Second, Capgemini is an IT consultancy that sells AI integration work; it has a commercial interest in enterprises spending more carefully on AI rather than less. I treat its findings as reported perceptions from big firms, and that frame stays on throughout.

## The 87% open-weight mirage

The most quoted figure in the coverage is that open-weight tokens cost 87% less than closed-model tokens, and that open-weight models handled 72% of OpenRouter traffic in September 2026 while accounting for just 27% of AI spending. Both figures come from Capgemini's data as reported by Reuters — they are vendor findings carried by independent reporting, not two independent measurements. I rechecked the arithmetic: 72% of volume at 27% of spend implies open-weight unit cost at roughly 14% of closed-model unit cost, about 86% cheaper — consistent with the stated 87% within rounding.

> **The number: 87% less.**
> **What it means:** Open-weight tokens cost 87% less than closed-model tokens on Capgemini data as reported by Reuters, with open-weight models handling 72% of OpenRouter traffic in September 2026 while accounting for just 27% of AI spending.
> **What it doesn't mean:** It does not mean a workflow costs 87% less, because volume share is not cost share and the workflow also pays for retries, tool and API calls, infrastructure, and human review.
> **Takeaways:** 1) The token discount is real, rechecked at roughly 86% from the 72%/27% split. 2) In the worked scenarios the gap compresses to roughly a 28% outcome gap ($80.70 versus $58.01). 3) A weak acceptance rate erases the open-weight win entirely.

The mirage is not the number. It is the inference buyers draw from it: that an 87% cheaper token means a nearly 87% cheaper workflow. Volume share is not cost share, and neither is the bill. Tokens are one line item in a workflow that also pays for retries when the first attempt fails, for tool and API calls around the model, for the infrastructure the workflow runs on, and for the human review that makes the output safe to use. Capgemini's own data points at the missing ledger: only a third of executives can confidently estimate indirect costs such as human oversight, rework, and governance. The discount is real; the accounting it invites is incomplete.

## The non-GPU infrastructure tax

I checked where the rest of the money goes, and infrastructure spending tells the same story at a larger scale. IDC measured $121.4 billion in AI infrastructure spend in Q2 2026 alone, up 53% year over year — and the fastest-growing part was not GPUs. Non-accelerated, CPU-based infrastructure grew 61.1% to $15.6 billion, outpacing accelerated systems at 52.2%, driven in IDC's words by agentic orchestration and data-pipeline workloads. Agents spend compute on sandboxing, tool routing, and document parsing, not just matrix multiplication. IDC's figures are analyst estimates built on vendor modeling, and elevated memory prices inflate the values — but the mix shift toward orchestration infrastructure is the finding that matters here.

Then there is the fabric between the chips. A Tenstorrent-affiliated team measured what happens when economical accelerators are pooled over fast on-chip links versus emulated TCP-class connections: with fast links their Galaxy cluster delivered 1.07 to 2.24 times the tokens per dollar of an eight-GPU RTX PRO 6000 Blackwell server, but over weak links throughput fell 23.5 to 67.4% and every cent of that advantage disappeared. The experiment is specific — long-context serving, coding-agent workloads, one hardware pairing, a three-year cost model — so it does not prove anything about enterprise cloud bills in general. It proves the principle the article needs: cheap silicon stays cheap only if the interconnect lets it.

## The formula for AI Yield

Capgemini reports that only one in five organizations calculates anything it calls AI Yield — in its definition, the verified value of an AI-assisted outcome after accounting for its full safe-delivery cost. That definition is value-minus-cost. The formula below is different: it is a cost-per-outcome ratio, and it is my editorial contribution, derived from the evidence above — not Capgemini's metric and not an industry standard.

**Cost per verified outcome = (direct tokens + retries and crashes + tool APIs + infrastructure operations + human review and rework) ÷ total verified successful tasks.**

Each component and where it comes from:

- **Direct tokens** — anchored in the 87% open-vs-closed gap and the OpenRouter volume/spend split, and in the 5.1× per-task cost spread ($31.97 vs $6.29) between near-identical-scoring models in MKA benchmark data.
- **Retries and crashes** — the category is anchored: Capgemini finds first-pass success rate is becoming the top-priority AI metric, with cost per completed task close behind. No inspected source gives a numeric retry rate.
- **Tool APIs** — the category is anchored in IDC's orchestration-workload demand. No per-call cost source was inspected.
- **Infrastructure operations** — anchored in IDC's $121.4B quarter and 61% CPU growth, and bounded by the Tenstorrent interconnect measurements.
- **Human review and rework** — the category is anchored in Capgemini's indirect-cost trio, which only a third of executives can estimate. No hourly or per-outcome source exists in the record.
- **The denominator** — total verified successful tasks. Capgemini's snapshot notes that among firms able to estimate coverage, only 45% of AI spending can be connected to verified business value. No source defines a "verified task," so the denominator is an editorial stipulation: an outcome counts when it is accepted for use without further rework.

## Three worked scenarios

For you, that denominator is the difference between a cheap token ledger and a bill that still lands 24% over budget: if you cannot say which tasks were accepted without rework, you cannot price the workflow, however cheap its tokens look.

Each scenario computes cost per verified outcome from the anchors above. Construction policy, stated once here: sourced figures come from the anchors above, and every other figure is a labelled construction whose assumption and basis are stated at its point of use. Full arithmetic is shown so you can recompute it.

**Scenario A — managed frontier-API workflow.** Token and tool cost per task: $31.97, measured in MKA benchmark data for the higher-cost model. I assume one in three tasks needs one full-cost retry — with its basis in Capgemini's finding that most firms cannot verify outcome value on the first pass — giving effective model cost of $31.97 × 4/3 = $42.63. I assume 15 minutes of human review per verified outcome at an illustrative $120/hour fully loaded, i.e. $30.00; no source prices review labor. I assume a 90% acceptance rate after review. Cost per verified outcome: ($42.63 + $30.00) ÷ 0.90 = **$80.70**.

**Scenario B — open-weight self-hosted workflow.** Token and tool cost per task: $6.29, measured for the lower-cost model at a near-identical score. Delivery is not free: I apply a 40% throughput penalty for weaker interconnects and orchestration overhead — deliberately set inside the measured 23.5–67.4% loss envelope — giving $6.29 ÷ 0.60 = $10.48, plus $4.00 of CPU orchestration overhead, with its basis in IDC's $15.6 billion non-accelerated buildout. Same retry assumption as A: $14.48 × 4/3 = $19.31. Same $30.00 review, with an 85% acceptance rate reflecting heavier review on open models. Cost per verified outcome: ($19.31 + $30.00) ÷ 0.85 = **$58.01**.

**Scenario C — human staff, no AI.** I assume $45.00 per resolved outcome fully loaded — a pure construction for comparison, with no source behind the number. Its purpose is the sensitivity point, not the price: at a 50% AI acceptance rate, scenarios A and B recompute to $145.26 and $98.62 respectively, both worse than the human baseline. The formula's verdict turns on the denominator — the verified-acceptance rate — more than on any token price.

The honest direction of these scenarios: review dominates both automation cases, and the 87% token gap compresses to roughly a 28% outcome gap (($80.70 − $58.01) ÷ $80.70). Open weight still wins here, but nowhere near 87% — and a weak acceptance rate erases the win entirely.

## What you can inspect

- Read Capgemini's 12 November 2026 press release for the survey findings and methodology (500 CXOs, >$1B revenue, 10 countries, September 2026).
- Check Reuters' 12 November 2026 report for the 87% / 72% / 27% figures.
- Read IDC's 6 November 2026 tracker blog for the Q2 2026 infrastructure data and $521B forecast.
- Read the Tenstorrent preprint arXiv:2611.02975 (v2, 6 November 2026) for the interconnect measurements.
- Open the Capgemini snapshot page noting 45% spend-to-verified-value coverage.

## Source map

Primary publications only, all opened and read 2026-11-30. No firsthand testing; nothing below describes an experiment I ran.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Enterprise AI adoption + snapshot figures | Capgemini press release + snapshot pages (sample scope + commercial interest stated at first use) | vendor survey claims | T1 | 2026-11-30 |
| Market reportage | Reuters report | news report | T2 | 2026-11-30 |
| Tracker figures | IDC tracker blog | analyst estimates | T2 | 2026-11-30 |
| Evaluation figures, sections 1-4 + abstract | arXiv preprint full text (not peer-reviewed; Tenstorrent-affiliated author) | preprint | T3 | 2026-11-30 |
| MKA $31.97/$6.29 | this publication's Article 02 run record | cross-referenced, not re-verified | T3 | as cited |
| Scenario figures | editorial constructions inside source-measured envelopes, labeled at each use | constructed | — | — |
| NOT opened | Capgemini snapshot PDF; OpenRouter raw data | not cited | — | — |

## The winning metric

AI Yield is my editorial name for this ratio, not Capgemini's metric — and enterprises are miscounting rather than unequipped: the counting unit is available now in their own data, and they manage spend-against-budget instead.

So price the accepted outcome, not the token: review labor, failed-loop retries, and interconnect-sensitive infrastructure collectively dominate, and the procurement question that survives the evidence is cost per accepted outcome. That holds for large-enterprise agentic rollouts of the kind surveyed; it does not generalize to SMEs, to consumer AI, or to deployments whose acceptance rates resemble the human baseline. What would change it: verified per-outcome cost data from enterprises that track the full ledger — if their review and retry lines turn out small, the formula still stands but the token regains its weight.
