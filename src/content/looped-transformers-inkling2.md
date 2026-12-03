# Inkling 2 Mini: Do Looped Layers Reason More per Token?

**Short version.** I read the vendor benchmark table with its harness labels, the secondary coverage behind the 79.2% figure, and the token comparison against Qwen3.8-27B. The table shows named-harness Mini scores with pass@k and CoT-vs-no-CoT unstated on every row, and the token comparison shows about 38% more output tokens per index task at parity. I label the result vendor-only here because the defined 20-task check was not run, so the TRAIL-cited Artificial Analysis comparison and the Plotly local run stand as the independent balance.

![Orange Tomato robot and Miri the Researcher with a laptop and paper stack joined by a glowing loop, in a two-page-book illustration.](/images/artwork/looped-transformers-inkling2-lead.webp)

## The laptop claim

Thinking Machines released Inkling 2 Mini on 20 November 2026: a 26.4B-total / 3.4B-active mixture-of-experts model that stores 24 layers and replays the middle 12 three times, giving about 48 layer applications per token from 24 layers of weights. Each token is routed to 8 of 128 experts in each layer, and the vendor counts 5.4B active weight activations per token once looping is included. The checkpoint is about 20GB in mixed NVFP4 and MXFP8 precision, served on any Mac with at least 32GB of RAM via Ollama, with a context window of up to 1M tokens.

I find the premise worth checking because it is concrete: the same weights, applied twice more in the middle of the network, are supposed to buy deeper reasoning without a bigger model. The reader question I kept in front of me: does looping buy more reasoning per token, or does it spend more tokens to reach the same score?

What follows is vendor-only on the score side. The brief defined a bounded 20-task stratified SWE-bench Verified sample under mini-swe-agent v2.4.6, with harness version pinned and median output tokens per resolved task reported. That check was not run, so no resolved rate appears below and no sentence here claims a run happened. The independent weight comes from two reported sources I read: the TRAIL-cited Artificial Analysis token comparison and the Plotly local run.

## How the loop works

The mechanism, in plain terms: the 24 layers divide into four blocks of six, and the two middle blocks run three times with shared weights while the first and last blocks run once each. Nothing is added as parameters on a repeat pass; the model applies the same middle weights again, with each pass keeping its own KV cache and gated messages from the pass before, as the vLLM engineering post describes the serving side.

Two construction details matter for anyone tempted to treat this as a free lunch. First, the numerics: most weights were trained and deployed natively in NVFP4, with the last four layers in MXFP8, so the vendor claims no conversion loss between training and serving precision. Second, the pruning: training started with 8 experts chosen out of 384 per layer, then two-thirds of the experts were pruned mid-training down to the 128 most-used per layer, followed by 1T tokens distilled from a larger internal Inkling model plus SFT and RL (reported as 2.2T tokens and 2000 steps).

Thinking Machines frames this as doing more computation per token internally before verbalizing chain-of-thought, with shorter-but-legible reasoning chains and no rise in sabotage-test trends as loops were added. I keep that framing attributed to the vendor throughout, because "more computation per token" is only a win if it shows up as equal-or-better scores at equal-or-fewer tokens — which is exactly what the token comparison below tests.


The weights are publicly listed on Hugging Face as Apache 2.0 (identifier plus link; the full license text is not in the README, so I cite the identifier only), with the download counts I saw on 3 December 2026 recorded as dated observations. The variable-loop model is a separate research checkpoint, not a file inside Inkling-2-Mini, and its own card cautions against comparing the two directly because their later training stages differ. Serving support landed on day zero from vLLM on NVIDIA Blackwell, Hopper and DGX Spark hardware, with looping-aware KV handling and a DSpark speculative decoder; the post gives no vLLM version number, only a Docker tag, and its latency figures are single-GB200 forward-pass-only vendor numbers.

## What the vendor table actually says

The vendor compares Inkling 2 Mini against sub-100B models and warns that evaluation setups vary by model, so I read small gaps as the vendor says to read them: cautiously. Every Mini score below carries the same two gaps — pass@k not stated, CoT vs no-CoT not stated — and I print them each time rather than letting a bare percentage imply a fully specified setup.

DeepSWE v1.1: 48.2%, flagged Best, under mini-swe-agent v2.4.6; pass@k not stated; CoT status not stated. SWE-bench Pro v2 Hard: 77.9%, flagged Best, under the same mini-swe-agent v2.4.6 harness; pass@k not stated; CoT status not stated. Terminal-Bench v2.1: 71.6%, flagged Second-best behind Qwen3.8-27B at 73.0%, under the vendor-named harness "Inkling 2 Mini in pi v0.83.0"; pass@k not stated; CoT status not stated. Vals Index v2.2: 46.5%, flagged Best; harness not stated; pass@k not stated; CoT status not stated. SWE-bench Multilingual: 73.7% under "bash only," flagged Best in the announcement table but Second-best in the Mini card because a Beam 1.0 column at 78.0% appears there; pass@k not stated; CoT status not stated.

Mini rows and Small rows belong to different models, and I kept them apart by name, parameter counts, and architecture: Mini is the 24-layer looped 26.4B-total model above, while Small is a 48-layer non-looped 594B-total / 17B-active model routing 8 of 384 experts. The score gaps confirm the split rather than threaten it — DeepSWE 48.2% versus 72.1%, Pro Hard 77.9% versus 86.3%. No Small number appears in the Mini verdict.

One more absence limits every row: I found no train-test decontamination disclosure on the announcement, the Mini card, or the Small card. The onlydecontamination-adjacent line anywhere is "held-out loss" in a scaling-law sentence. I record that as "no disclosure found," which constrains the scores without accusing them.

## The 79.2% quarantine

Secondary coverage reports 79.2% on SWE-bench Verified; I could not attribute it to a harness in the vendor's primary table.

That sentence is the whole quarantine, and the 79.2% figure appears nowhere else in the verdict. VentureBeat's 21 November 2026 coverage prints the number with no harness and no pass@k anywhere near it; its only chain-of-thought discussion is a generic explainer, not an evaluation-setting attribution. Metarix reproduces a vendor-reported table dated to the 20 November model card with a "bash only" label on the row, but that label is a vendor harness string repeated inside a secondary — not an independently confirmed harness — and no pass@k is stated there either. The MarkTechPost page returned a page but no retrievable article text behind its bot challenge, so I cite nothing from it.

Separately, the vendor's own table does contain a 79.2% row under "bash only" — flagged Best in the five-column announcement table but Second-best in the eight-column Mini card because Beam 1.0 scores 80.1% there. I keep that vendor row fenced off from the secondary claim: the secondary 79.2% never inherits "bash only" as a confirmed harness from it.

## The token bill

Before any verdict, the counterweight. TRAIL Labs Research, published 28 November 2026, reproduces Artificial Analysis's Intelligence-Index efficiency table as its Table 5: at index parity (both models near 20), Inkling 2 Mini averages about 152K output tokens per index task against about 110K for Qwen3.8-27B — 152/110, about 38% more output tokens for the same score — while time per task runs 9.0 against 38.2 minutes and cost $0.59 against $3.53. On the compute proxy of active parameters times tokens, the same source puts Inkling about 2.8x lower than Qwen3.8-27B despite the higher token count, because fewer active parameters fire per token. The baseline is Qwen3.8-27B only, not any other Qwen variant, and the measurement underneath is Artificial Analysis's from 20 November 2026 — TRAIL cites it rather than re-running it, so I cite the chain as TRAIL citing Artificial Analysis. The within-model loop effect (reasoning tokens falling from the thousands as passes rise) compares the same model at different pass counts and says nothing about beating other models token-for-token; I do not let it soften the cross-model 38%.

In the same section, the bounded local signal. Plotly's private 43-question analytics exam — synthetic wind-fleet warehouse, private answer key, agentic analytics with multi-turn tool calling — scores Inkling 2 Mini 36/43 hosted via OpenRouter and Prime Intellect against 33/43 locally on a 2024 Mac mini with an M4 Pro chip and 64GB of memory, served through Ollama 0.40.17 pre-release with the same harness, questions and grading as the OpenRouter run, with a 6.5-minute median per question locally and five questions hitting the 60-minute cap and counting as misses. Plotly itself warns that one run is a single sample with scores moving up to three points between repeat runs, so a one- or two-point gap reads as close to a tie. I treat 36/43 and 33/43 as reported facts about that exam on that hardware, not as general coding ability: the local slowness mechanism Plotly names is about 28 tokens written per second and reads of 200–280 tokens per second with prompt-cache pressure past long contexts.

The reader consequence is now visible: datacenter API cost against local latency. The vendor table's leads come with unstated pass@k and CoT on every row, the headline 79.2% stays quarantined, and the one parity-priced comparison charges about 38% more tokens per index task while costing less per task in dollars and minutes.

## Sidebar and context table

GLM-5.4 gets a sidebar mention only: Zhipu's 22 November 2026 loop-Transformer explainer plus one secondary and aggregator echoes gave me no independent benchmark table, so no numbers and no verdict attach to it here.

Frontier models appear only as a price-and-context table with no verdict: Claude Fable 5.2 and Mythos 5.2, Gemini 4 Neon, GPT-6.2 Astra and Sol, and Kimi K3.1 Pro. Their announcements are vendor-only where retrievable at all, and the only independent signal I use is BenchLM's 21 November replication-lag note — that launch-week ranks lean on the few fast boards and fill in over following weeks, with evaluator counts (Fable 5.2 at 19, Astra at 11, Carbon at 22, Neon at 4) showing how young some ranks are. That note explains the quarantine; it scores nothing.

## What you can inspect

No independent verdict is claimed here, and I say what would earn one. The defined check — a 20-task stratified SWE-bench Verified sample under mini-swe-agent v2.4.6, harness version pinned, resolved rate plus median output tokens per resolved task — was not run, so the article stays labeled vendor-only on scores with the TRAIL-cited comparison and Plotly run as the independent balance.

Before committing a machine and a workflow to a looped local model, I would measure three things on my own task family: the harness-pinned resolved rate, the median output tokens per resolved task priced against the 152K-vs-110K parity figure, and the local throughput with the cap-hit rate (Plotly's 6.5-minute median and five capped questions are the reference shape, not a prediction). The pruning, precision, and KV-handling details above tell me what to watch — per-pass caches and long-context pressure — rather than what to expect.

## Sources and method

I read the Thinking Machines announcement and the Mini and Small model cards on 3 December 2026 (all HTTP 200, benchmark text readable), the Hugging Face repository metadata and API for Inkling-2-Mini and the separate TML-d24-varloop-research checkpoint, and the vLLM day-zero engineering post. Vendor scores are cited as vendor claims with harness strings quoted and pass@k and CoT-vs-no-CoT recorded as not stated wherever the table omits them; the Beam-column Best/Second-best flips are disclosed where they occur. The 79.2% figure rests on VentureBeat and Metarix secondary coverage with no harness attributed, and the inaccessible MarkTechPost page is cited for nothing. Token, time, and cost figures are Artificial Analysis's 20 November 2026 measurement as reproduced in TRAIL's 28 November Table 5, with the Qwen3.8-27B baseline and parity definition stated. Plotly's 21 November exam figures carry that post's single-run, single-hardware, single-task-family limits. Frontier context uses vendor announcements where retrievable plus BenchLM's replication-lag explainer for quarantine rationale only. Download counts are 3 December 2026 API snapshots. No decontamination disclosure was found on the three vendor pages searched.

## What changes the judgment

I recommend a bounded local trial with the three measurements above, not a switch of workloads. What holds that default inside the evidence: the loop mechanism is real and inspectable, the named-harness vendor scores are checkable but caveated on every row, and the token bill at parity is higher while the dollar-and-minute bill is lower. I name no score threshold for "worth it" as supportable; cost-per-solved-task on the reader's own family is the only threshold I use. The 79.2% figure stays out of the verdict entirely in this default because it remains secondary-only with no harness. A harness-pinned independent rerun with pass@k and CoT stated, a decontamination disclosure, or a second parity-priced token comparison would change the judgment; until one lands, the boundary is that looping is worth testing locally with eyes open, not declared a winner.
