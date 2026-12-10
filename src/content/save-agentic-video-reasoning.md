# SAVE and Agentic Video Reasoning: When the Loop Pays

**Short version.** I read the SAVE preprint (arXiv 2611.15079v1, 11 November 2026), which priced agentic video-reasoning loops against native inference on two Google-family backbones with token and dollar accounting. Most of the evaluated loops failed to beat native inference and often cost more; the paper's minimal SAVE method won five of six backbone–benchmark settings and lost the sixth — Gemma 4 on EgoSchema — to A.I.R., 72.4% to 74.3%. The advantage concentrated where a fixed frame budget would sample answer-relevant events too sparsely: long video, temporally concentrated evidence. All of it is single-preprint and author-reported — no independent reproduction as of 2 December 2026, and every dollar figure is dated to the paper's run.

![Infographic: SAVE won 5 of 6 backbone–benchmark settings, beating VideoLucy by 9.9 points at 79% lower cost, with its edge concentrated where events last ≤1% of a video (+35.42 points, 64.58% vs 29.17%) and on video ≥15 minutes (+8.84 points); its one loss was Gemma 4 on EgoSchema, 72.4% to A.I.R.'s 74.3%, all from a single unreproduced preprint dated 11 November 2026.](/images/artwork/save-agentic-video-reasoning-lead-infographic.webp)

If you have a pile of video and a model that can already watch it, the tempting next
step is an agent loop on top: let the model look at a bit, decide what to look at next,
and keep going until it can answer. Each hop costs tokens, and tokens cost money. The
question is whether the loop buys enough accuracy to pay for itself, or whether it just
re-watches, in expensive increments, what a single dense pass over the video would have
seen anyway.


I looked at one recent attempt to answer that with numbers instead of intuitions:
**SAVE: Less is More in Agentic Video Reasoning**, a preprint posted to arXiv on
11 November 2026 (v1, [arXiv:2611.15079](https://arxiv.org/abs/2611.15079)) by
Tymoteusz Wilk, Sergey Prokudin, and Xi Wang. Its controlled evaluation of
agentic video reasoning is the evidence for everything below. I re-derived its
headline result from the paper's own tables, checked its arithmetic, and dated its
cost figures; I did not run any models, and nobody else appears to have run theirs —
more on that at the end.

## What the experiment actually is

The paper's setup is deliberately boring, which is what makes it useful. Instead of
comparing systems that each picked their own backbone, preprocessing, and budget — the
usual way video-agent papers are compared — it holds the backbone fixed and varies
only the agentic scaffolding around it. Two backbones, both Google-family:
Gemini 3 Flash (accessed as `gemini-3-flash-preview`) and Gemma 4
(`gemma-4-31b-it` in two baselines' configurations). Six prior agentic
frameworks — VideoTree, VideoAgent, VideoLucy, VideoCuriousAgent, DeepVideoDiscovery,
and A.I.R. — plus SAOS, the authors' own one-shot variant of SAVE, native inference
(the backbone watching the whole video), a deliberately minimal Active Exploration
Baseline of the authors' own, and SAVE, their extension of it. Three benchmarks —
Minerva, EgoSchema, and VSIBench (tiny) —
make six backbone–benchmark settings in total.

The accounting is the part most comparisons skip. For Gemini 3 Flash the paper reports
both accuracy and monetary inference cost, priced from Google's API rates at run time,
with question-agnostic preprocessing amortised once per video and thinking tokens
counted as output. Gemma 4 ran locally on limited GPU memory, so its rows report
token counts rather than dollars, with at most 60 frames per model call for every
method — a constraint the authors describe as an explicit disadvantage for native
inference, which must push all its frames through at once. The subsets are
honest about shrinkage: 1,359 of Minerva's 1,418 samples, 491 of EgoSchema's 500,
400 of VSIBench's questions.

One limit to carry through every number that follows: the paper never states the
per-token prices it used, so its dollar totals cannot be independently recomputed from
the paper alone — I checked the token arithmetic instead, and the input-plus-output
sums match the stated totals within rounding. These are the authors' numbers,
from a single unreproduced preprint, priced at API rates that will not stay still. Every dollar figure below carries that 11 November 2026 date.

## Where the evaluated loops break

The core finding is negative, and the paper states it plainly: across both backbones,
the agentic frameworks "do not consistently improve video reasoning performance,
irrespective of the evaluated framework". With Gemini 3 Flash, none of the prior
agentic methods beats native inference on any of the three benchmarks, while several
spend dramatically more — VideoCuriousAgent's Minerva run cost $235.76 against native
inference's $80.54, for 51.7% accuracy against 64.8%.

The sharpest cut comes from SAOS, the authors' own one-shot variant of SAVE, restricted
to a single visual query. On
Minerva it scored 57.5% — above every elaborate agentic framework — at $13.12 total,
less than a tenth of VideoCuriousAgent's bill. If one well-placed look beats
multi-step exploration, most of what the loops add is overhead.

There is a bookkeeping subtlety here that matters if you quote the abstract. Its
headline — SAVE exceeds "the highest-accuracy evaluated prior agentic baseline by 9.9
percentage points with 79% lower cost" — is computed against VideoLucy (56.5%,
$154.13 → $32.04), because SAOS is the authors' own one-shot ablation of SAVE rather
than one of the six prior frameworks, so it sits outside that "prior agentic baseline"
set. Measured against SAOS instead, SAVE scores 8.9 points higher but costs 2.4 times
as much. Both statements are true; which one you hear depends entirely on where
the SAOS line is drawn.

The paper's own explanation for the pattern is not that loops fail at some task — it
is that once the backbone is standardized, most of the measured benefit of elaborate
scaffolding dissolves, and what remains is a competition in how well each method
covers the video's context. On that reading, the elaborate frameworks were
partly borrowing their headline results from differences in backbone, budget, and
preprocessing that the controlled design removes.

## The sparse-event exception

Negative results fill six cells of the paper's table; SAVE wins five of the six
backbone–benchmark settings against every prior agentic method. The sixth it loses,
and the loss is instructive:

| Setting | SAVE | Best prior agentic |
|---|---|---|
| Gemini 3 Flash · Minerva | 66.4% | VideoLucy, 56.5% |
| Gemini 3 Flash · EgoSchema | 76.0% | A.I.R., 73.9% |
| Gemini 3 Flash · VSIBench (tiny) | 57.1% | DeepVideoDiscovery, 51.9% |
| Gemma 4 · Minerva | 62.4% | VideoLucy, 58.4% |
| Gemma 4 · EgoSchema | 72.4% | **A.I.R., 74.3%** |
| Gemma 4 · VSIBench (tiny) | 52.6% | DeepVideoDiscovery, 49.1% |

On Gemma 4 over EgoSchema, A.I.R. finishes 1.9 points ahead and VideoLucy (73.2%) also
passes SAVE, which ties native inference at 72.4% — on three-minute egocentric clips,
where the paper's own ablations suggest broad context is usually enough and scene-level
queries saturate the benchmark. That is the opposite corner of the problem space
from where the method's advantage lives, and the article's summary of this paper
should never say "always wins."

Nor does SAVE beat native everywhere else. Native Gemini 3 Flash still leads on
VSIBench-tiny (59.2% to 57.1%), and the minimal Active Exploration Baseline — one
frame query per step, the frame plus a Whisper transcript, a running summary instead
of a fancy memory — is itself competitive at 52.8% on Minerva, cheaper than most of
the agentic baselines (though DeepVideoDiscovery and VideoAgent undercut it on cost
there). The baseline matters because it bounds the claim: most of SAVE's edge
over the elaborate agents comes from being a *simple* agent, not an elaborate one.

Where the edge genuinely grows is the paper's second experiment. The authors matched
input-token budgets between SAVE and a calibrated dense pass on Minerva — $31.45 for
the dense control versus $31.70 for SAVE — and split the results by video length. Below five minutes the paper calls the two methods comparable — 66.32% vs
67.36%, p=0.776, with the dense control numerically ahead. From 5 to
15 minutes, SAVE leads by 6.31 points (p=0.009); at 15 minutes and above, by 8.84
points (p=0.001).

Their synthetic benchmark isolates the other half of the pattern. Each of its 384
videos contains an answer-relevant event whose location is trivial, so the only
question is temporal resolution: how small a slice of the video the event occupies.
When an event lasts at most 1% of the video's duration, SAVE beats the token-matched
dense control by 35.42 points (64.58% vs 29.17%, p=0.0015); as the event's share
grows, the advantage shrinks toward nothing. The authors' principle: active
exploration pays when a fixed processing budget would represent the answer-relevant
evidence too sparsely — long video, temporally concentrated events.

Two honesty notes belong next to that result. The synthetic benchmark is the authors'
own construction, designed to isolate temporal resolution by making localization
trivial — it demonstrates the mechanism, it is not external validation. And the
paper's limitations section concedes the study covers a finite set of frameworks, two
backbones, three benchmarks, no ultra-long benchmark like LVBench where video-wide
preprocessing might fight back, and no latency measurements.

## What this means for your pipeline

The paper's own implication is modest: favor simple frameworks over elaborate ones,
and point agentic exploration at long-form video where selective evidence acquisition
has the clearest advantage over native inference. Everything dollar-priced here
is Google-family API spend as of 11 November 2026 — a dated snapshot, not a tariff. I leave the recommendation where the authors left it, because nothing in
this record has been independently reproduced — my job here is to show where the edge
showed up, not to hand out a deployment rule on one laboratory's accounting.

## What you can inspect

- The preprint: [abstract](https://arxiv.org/abs/2611.15079) ·
  [full HTML v1](https://arxiv.org/html/2611.15079v1) ·
  [PDF](https://arxiv.org/pdf/2611.15079) — Table 1 carries the six-setting summary;
  Appendix D the full token and cost breakdowns.
- The official code repository: [github.com/Tymoteusz-Wilk/save](https://github.com/Tymoteusz-Wilk/save)
  (pinned at commit `f1b3e860b7b6`, 14 Nov 2026) — evaluation code for SAVE and the
  baseline reimplementations, plus the synthetic-data generator. The paper's HTML
  carries no link to its own code; the route runs through the
  [project page](https://github.com/Tymoteusz-Wilk/save-project-page).
- The [alphaXiv mirror](https://www.alphaxiv.org/abs/2611.15079), whose discussion
  section held the project-page link and, as of 2 December 2026, nothing resembling an
  independent reproduction.

## Source map

Preprint abs + full HTML v1 + tables, inspected 2026-12-02 (v1 only, submitted 11 Nov 2026). No model run, no code executed, no benchmark reproduced; every quantitative claim is the paper's own, re-checked for internal consistency.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| 5-of-6 + "cheaper than all but one" + 9.9pt/79% | preprint tables (re-derived from extracted values; token arithmetic spot-checked ±0.1K) | preprint-claimed + recomputed | T3 | 2026-12-02 |
| Code repo | located and described, not executed | read, scoped | T1 | 2026-12-02 |
| VideoSlate context (arXiv 2610.16357, 12 Oct 2026; Scholar page unfetchable) | arXiv metadata alone; dated context, never corroboration | metadata only | T3 | 2026-12-02 |
| Scope fence | cost + accuracy under shared backbones; contamination is a separate hygiene problem | scoped | — | — |

## Judgment

My reading stays at the paper's own altitude: in this evaluation, elaborate agentic
video loops mostly failed to justify themselves against the backbone they wrapped, a
minimal exploration policy was already competitive, and SAVE's advantage concentrated
in long video where the answer-relevant events are brief. I keep the
advice at describe-only — the finding is one preprint, unreproduced, on two
Google-family backbones, and until a second laboratory reproduces the table I would
not convert it into a deployment rule. I keep the dated dollar figures alongside
the ratios rather than rounding them away: the specific numbers are the paper's real
contribution, and their exact datedness is what will make them catch fire when the
pricing moves. VideoSlate gets one sentence, no more — it is contemporaneous
evidence of where the field is moving, verified only to exist, and that is exactly the
space it has earned.

What would change this judgment: an independent reproduction of the paper's tables, a
result on a non-Google backbone, or a v2 that moves any of the numbers — any of those
reopens the question, and until then this is one laboratory's accounting, not a
settled law of video agents.
