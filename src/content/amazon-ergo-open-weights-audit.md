
# Amazon Ergo: the Open-Weights Release With a $20M Clause

**Short version.** I read Amazon's launch announcement, the model card, the license text, and the independent Artificial Analysis composite. Ergo is a real, checkable open-weights option — 1.1T parameters, 55B active, $1/$3 per million tokens on Bedrock — but the license gates hosted services over $20M in revenue behind a separate Amazon agreement, and Amazon's own table shows Kimi K3.1 Pro ahead on most public benchmarks. The launch story does not survive its own scoreboard.

![Two-panel graphic: Ergo's scale and Bedrock price beside its $20M license gate, and a scoreboard showing Kimi ahead in 8 of 9 public rows with Ergo's Artificial Analysis composite of 38.](/images/artwork/amazon-ergo-open-weights-audit-lead-infographic.webp)

## What shipped and what it costs

Ergo leads only FrontierSWE v2 (31.5) among the nine public rows in Amazon's own table. On 1 December 2026, Amazon Frontier Model Research released Ergo, its first open-weights model, with the launch date confirmed across the [launch announcement](https://www.aboutamazon.com/amazon-ergo), the [Bedrock model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html), and the [Hugging Face model card](https://huggingface.co/Amazon-FMR/Ergo). The headline numbers are large: 1.1 trillion total parameters with 55 billion active per token, a mixture-of-experts design routing each token to 8 of 256 experts plus one shared expert, a 1-million-token context window, and 131,072 tokens of maximum new-token output (≈128K), all as stated on the Hugging Face model card. The checkpoints come in three precisions — MXFP4 at 626 GB, MXFP8 at 1.17 TB, BF16 at 2.22 TB — with sampling defaults of temperature 1.0 and top_p 0.99, per the same card.

On Bedrock, the price is $1.00 per million input tokens and $3.00 per million output tokens globally ($1.10/$3.30 on the US profile), with cached reads at $0.03 and writes at $1.25; Standard, Flex, and Batch tiers share the same rate, per the Bedrock model card pricing table. These are vendor-stated prices, not independently reproduced billing figures. Availability runs through US-Geo and Global cross-region profiles only — in-region inference is not supported, and the regional table on the Bedrock model card confirms it row by row. Amazon claims over 400 output tokens per second on Trainium3, "more than twice as fast as comparable models" — the comparables unnamed, the methodology unstated — and a Turbo mode at 2,200 tokens per second in limited preview whose pricing will be announced later, as stated across the announcement, the Bedrock card, and the Hugging Face card; I carry both speed figures as attributed vendor claims.

One fact to file before going further: the two vendor documents disagree on the knowledge cutoff. The Bedrock card says May 2026; the Hugging Face card says June 2026. I cite both and withhold any claim that depends on the month.

## The license term that matters

The weights are free to run, fine-tune, modify, and redistribute under the [Amazon Ergo Open-Weights License](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md) — subject to conditions that make this license something other than MIT or Apache. The load-bearing one is §3: if a licensee (plus affiliates) exceeds $20 million in aggregate gross revenue in any consecutive 12-month period, it must sign a separate written agreement with Amazon before offering the model — or customized versions — as part of a Model-as-a-Service business, meaning third parties control the inputs or training data and receive the outputs via API or hosted endpoint, per §3 of the license.

The carve-outs matter as much as the term. Section 3 does not touch internal use, research, or non-hosted commercial activity, nor use of the model as a component powering the licensee's own product features, per the same §3. But the boundary between "my product's feature" and "a hosted model service" is a legal interpretation the license does not define — and every other duty (acceptable use, guardrails, notices, human oversight for consequential decisions, per §2 and Exhibit A) applies regardless. The license also bans training-data reverse engineering, per §4, and disclaims all warranties, as-is, per §§5–6.

The practical reading is narrow and stable: a team running Ergo inside its own systems is largely unaffected; a company selling hosted Ergo access above the revenue line needs Amazon's sign-off first. That is the clause to price into any business plan built on these weights.

## The score table, read honestly

Amazon's model card prints an evaluation table with an explicit provenance rule: bold marks the best open-weights score in each row, † marks results from independently run public leaderboards, and unmarked cells are Amazon's own runs. Read under that rule, the table does not tell the launch story. Kimi K3.1 Pro posts the row-best open score in eight of the nine public rows, plus Ergo's three internal FMR-Bench rows — AI SWE 65.4, Ultra Long Horizon 20.5, Code Quality 32.1, all pass@1 or rubric scores on Amazon-defined tasks with no public definition, sample size, or grading procedure.

> **The number: eight of the nine public rows.**
> **What it means:** Kimi K3.1 Pro holds the best open score in eight of the nine public rows in Amazon's own table, and Ergo leads only FrontierSWE v2 (31.5) among public rows.
> **What it doesn't mean:** It does not establish a like-for-like ranking, because harness versions, pass@k sampling detail, and chain-of-thought settings are unstated throughout.
> **Takeaways:** 1) The launch framing survives only inside the qualifier "first among U.S. open-weights models on all seven coding benchmarks we report." 2) Artificial Analysis scores Ergo 38 at $1.67 per task. 3) The $20M hosted-service license term binds above the stated revenue line regardless of any benchmark row.

| Public benchmark | Ergo | Leader |
|---|---:|---|
| DeepSWE | 74.2 | Kimi, 77.9 |
| Terminal-Bench 4.0 | 46.2 | Kimi, 63.3 |
| ProgramBench | 23.5 | Kimi, 24.1 |
| Terminal-Bench Science 0.1 | 21.3 | Kimi, 35.7 |
| FrontierML | 24.5 | Kimi, 29.6† |
| FrontierSWE v2 | 31.5 | Ergo |
| AutomationBench-AA | 70.0† | Kimi, 73.3† |
| GDPval-AA | 86.2 | Kimi, 89.0 (Inkling 2 Small, 88.4, also ahead) |
| Briefcase-AA Elo | 1615† | Kimi, 1672† |

Two rows carry the argument: Terminal-Bench 4.0's gap is wide enough that harness and scaffold details — unstated on the card — materially matter, while ProgramBench's 0.6-point margin sits inside plausible run-to-run noise. Two cautions travel with every row: harness versions, pass@k sampling detail, and chain-of-thought settings are unstated throughout, and the † rows reuse leaderboard results that also feed composite indices — the same figure must never count as two independent corroborations, and the AutomationBench-AA leaderboard snapshot the card never pins.

The announcement's framing survives only inside a qualifier: "first among U.S. open-weights models on all seven coding benchmarks we report" — a set Amazon selected, with the U.S. qualifier excluding the row leaders by construction. The held-out internal claim — beating every tested open model plus GPT-5.5 and Opus 4.8 on Amazon's own business tasks — cannot be checked from outside at all: no dataset, no sample size, no grader, no per-model scores. I carry it as an attributed claim with that caveat, never as fact. The cost anecdote — 14.3 minutes and $1.41 per AI SWE task, 50% faster than Kimi at about 10% lower cost — likewise arrives without Kimi's absolutes, the hardware basis, or the task sample.

The independent composite is kinder to Ergo's efficiency than to its rank. [Artificial Analysis scores it 38 on the Intelligence Index](https://artificialanalysis.ai/models/amazon-ergo) (methodology v5.0.2, nine named evaluations), at $1.67 per task and 7.8 minutes per task — quicker than the 13.7-minute median for comparable models, but generating 171M output tokens against a 106M median, a verbosity that taxes the $3-per-million output meter.

## Self-host or Bedrock

For teams weighing the download against the API, the card points to day-one SGLang and vLLM support, with BF16 as the designated Transformers checkpoint. The architecture post from the [SGLang, Miles, NVIDIA, and FMR collaboration](https://www.lmsys.org/blog/2026-12-01-amazon-ergo) fills in the serving picture — 64 layers, hybrid attention with 48 sliding-window-512 layers and 16 global layers. Three numbers decide your self-hosting math. First, memory: 32 KiB of global KV cache per token under FP8, or about 32 GiB for a full 1M-token sequence. Second, cache: prefix caching hit 99.04–99.08% across four DeepSWE runs on 8 GB300 GPUs, and host-memory HiCache offload lifted a 64-session benchmark from 52.6% to 98.2% hit rate while cutting step latency from 269 s to 75.3 s — a before/after that also expanded L1, so the gain is not HiCache's alone. Third, throughput: AgentX trace replays put Vera Rubin NVL72 at up to 76,115 tokens/s/GPU with a 655 tok/s single stream, and GB300 NVL72 at 43,874 tok/s/GPU peak with a 378 tok/s single stream (throughput counts cached input tokens; best config per concurrency); speculative decoding with the DSpark draft averaged about 2.9 accepted tokens per step for roughly double the single-request throughput — measured with the earlier block_size=7 draft, not the published block_size=8 checkpoint. Every one of these figures is vendor- or collaborator-measured with a stated setup and a reproduction lead in the SGLang cookbook — usable as engineering signal, not as independent fact.

Two things temper the self-host math. First, the stated compatibilities — Claude Code via LiteLLM proxy, Codex, Kiro, OpenCode — are asserted, not demonstrated in anything I inspected. Second, on Bedrock the privacy story is vendor-attested (zero retention, zero operator access, Nitro, optional Guardrails) while self-hosters inherit the whole safeguarding burden: their runtime data, their controls, their evaluations. And the safety posture itself rests on vendor-described evaluations — three areas, sandboxed agentic checks, prompt-injection resistance, a Framework assessment with unnamed firms — with methods, rates, and reports undisclosed and the full Safety Report still forthcoming. I make no safety claim for any deployment.

The honest bottom of this section is an open gap, not a verdict: without a worked cost sketch — weights and GPU/KV for long context against $1.67 per Bedrock composite task — no savings claim survives.

## Source map

Everything below travels with its pin; vendor figures stay theirs. I read all six sources from the originals on 2026-12-06 and ran no models.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Ergo launch scope + eval figures | [launch announcement](https://www.aboutamazon.com/amazon-ergo) + [HF model card + eval table](https://huggingface.co/Amazon-FMR/Ergo) | vendor-claimed | T1 | 2026-12-06; recheck on card update |
| License terms | [full license text](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md) | read from file | T1 | 2026-12-06 |
| Bedrock availability + terms | [Bedrock model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html) | vendor-claimed | T1 | 2026-12-06 |
| Composite score + cost/time/volume | [Artificial Analysis page](https://artificialanalysis.ai/models/amazon-ergo) + stated methodology | independent composite | T2 | 2026-12-06; scores move with re-runs |
| Day-zero community appraisal | [SGLang/Miles post](https://www.lmsys.org/blog/2026-12-01-amazon-ergo) | attributed analysis | T3 | 2026-12-06 |

## Judgment

I would point Bedrock-convenience teams at Ergo first: the price is stated, the harness paths exist, and the license only binds hosted services past the revenue line — while self-hosters should wait for a cost sketch against their own hardware. The development I would watch is an independent rerun of the coding claims with harness and sampling pinned: it is the only one that can move the score verdict. Turbo pricing and the Safety Report matter, but neither changes what the vendor's own table already shows. Put that table beside your hosted-service plan: until an independent rerun moves it, the $20M term — not the headline score — is the constraint your business plan has to price, and no future benchmark erases it.
