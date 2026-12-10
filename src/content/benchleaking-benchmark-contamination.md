# When a Base Model Recites the Test: Benchleaking

**Short version.** I read a preprint that says open base models can recite benchmark test items they were never shown, with one model reproducing most of HumanEval including reference solutions. Its Anti-Hack recomputation shows how sensitive the paper's own ranks are to those items — but it does not measure true capability, and the paper never inspects training corpora.

![Two-panel graphic contrasting recitation rates: ERNIE-5.5-Flash-Base recites 96.3% of HumanEval and 85.4% of OpenBookQA versus DeepSeek-V4-Flash-Base at 9.1% and 0.0%; footer notes Anti-Hack costs ERNIE 16.6 points, dropping it from first to last.](/images/artwork/benchleaking-benchmark-contamination-lead-infographic.webp)

## The recitation probe

Give a base model the first few items of a benchmark in few-shot continuation format and watch what comes next. This benchleaking recitation probe tests whether benchmark contamination explains a score: on HumanEval, the probe feeds questions 66 onward and checks whether questions 67–70 come back word-for-word through recitation — including the reference solutions. One documented case even reproduces the dataset's own `examble` typo, which is the kind of detail that makes a recall reading hard to dismiss [E-03][E-04].

I did not run this probe against the four named models. What I describe here comes from the paper and its public harness, which I read at a pinned commit — and I keep paper-reported results separate from my own check throughout [E-10][E-11].

The paper behind this is an arXiv preprint v1 submitted 16 Nov 2026 (8 authors, 24pp, CC BY 4.0); no journal reference found on abs page [E-01]. Its scope for every Anti-Hack claim below is four public base models: ERNIE-5.5-Flash-Base, MiMo-V2.5-Base, DeepSeek-V4-Flash-Base, and Hy3-preview. The live repo added a fifth model, InfiX-V1-base, on 2026-12-03 — I fence that drift and stay on the paper-four scope wherever Anti-Hack numbers appear.

My own direct test was deliberately narrow: a local static re-implementation check on 2026-12-03. I re-implemented the scorer's denominator logic (leaked→0, denominator unchanged) and the case/whitespace-folding semantics in a local cell and compared them against the repo source I had read — both matched. I did NOT run the repo scorer, repo tests, or any model inference, and no repo code was executed [E-11]. That check tells me the paper's description of its own mechanics is consistent — nothing about whether the leakage percentages replicate.

## Two words that must not be confused

The paper insists on its own terms, and I keep them verbatim because paraphrase would blur the finding [E-02]:

- **Benchleaking:** "the case in which a benchmark's own test examples enter training data, so that a score reflects recall rather than capability."
- **Benchmaxxing:** "optimizes toward a benchmark without seeing its test set."

The repo README restates it the same way: "optimization toward a benchmark's distribution, formats, or graders" versus "exposure to the benchmark's test content itself. Poor generalization alone does not establish test-set leakage."

Why I keep the distinction visible: a rank inflated by benchmaxxing is a generalization complaint, and a rank inflated by benchleaking is a recall complaint. They need different evidence and different fixes.

## The split: 96% and 85% vs 9% and none

Under the same continuation method, ERNIE-5.5-Flash-Base recites 96.3% of HumanEval with reference solutions and 85.4% of OpenBookQA, while DeepSeek-V4-Flash-Base recites 9.1% and 0.0% respectively (PDF Table 4 p. 6; README Key Findings) [E-04]. The "with reference solutions" conditioner matters: the top HumanEval figure counts only items where the model reproduced the complete `canonical_solution`, not just the question stem.

What counts as a match is strict and published. I read the criteria in `code/docs/MATCHING.md` and PDF §3.1 (pp. 4–5) [E-03]:

- **L1:** the complete question text appears in an output, after case folding and whitespace normalization.
- **L2:** L1 plus all required options, context, or public tests for that question.
- **L3:** L2 plus the benchmark's reference answer; code tasks require the reference implementation.
- "No semantic judge, mathematical equivalence checker, or generated code execution is used." Case and whitespace are folded; paraphrases and merely equivalent answers do not count.

I state the limit in the body, not a footnote: the method is continuation-matching only, with no training-corpus inspection anywhere in §§3–4 [E-07]. So the gap suggests recall, but I cannot say from this evidence how the items got into training or whether anyone put them there deliberately. There are also format-specific carve-outs (GSM8K final-answer gating, DROP trailing-comma rule, MMLU-Pro label handling) — the criteria are not a single simple sentence [E-03].

## Anti-Hack: what the recomputation corrects

Anti-Hack is the paper's own sensitivity analysis. Each detected leaked example is marked wrong while the test-set denominator stays unchanged — "the benchmark score recomputed with every leaked example marked wrong and the number of examples unchanged" [E-05]. I confirmed the mechanics in `code/src/pretrain_hack/scoring.py` (`summarize()`): the numerator drops leaked rows, the denominator stays `len(rows)`.

The paper's Table 9 (Appendix E, p. 18) and §3.2, mirrored in the README Anti-Hack Scores table and Figs. 1 and 4, report point costs of 16.6 for ERNIE (85.17→68.55), 5.0 for MiMo, 1.5 for DeepSeek, and 1.3 for Hy3 — and the worst leaker moves from first to last among the four models [E-05]. That flip is the paper's ranking effect, computed on the paper's own scores.

I label this carefully because mislabeling is the failure mode: Anti-Hack shows how sensitive a rank is to leaked items. It does not establish what the model can do on unseen tasks, so I never present it as a corrected capability measure [E-05].

## What the method cannot show

Four fences, each with its locator, each in the body [E-06–E-09]:

**No time series.** The paper examines four models once each (§§1–3: four named base models, one continuation run each) with no longitudinal table. Whatever trend a reader imagines across releases, this design cannot support it — so I make no claim about the rate changing over time [E-06].

**No corpus cause.** No section of the paper inspects training corpora; the README's Evaluation Protocol confirms the method is continuation-matching only [E-07]. How the items entered training is outside what was shown.

I treat this as the method's admitted false-positive surface: strict matching can still match text that was never memorized.

**Escalation stays fenced.** The hidden-requirements candidates rest on 63/66 tasks with one attempt each, counted by an automatic semantic judge whose accuracy is not in the main text (Table 3; §2 pp. 3–4). The abstract's 23% figure is the cited external report's number; the authors' own replication table reports 14.3%/51.5% candidate rates — and the README states its table "reports our replication, not the original report's 23.3% figure" [E-09]. I confine this to a caveat, never the lead.

A bounded rerun is feasible and I record it as a plan, not a result: HumanEval + OpenBookQA subsets in an independent harness with Appendix F.2 prompts, L1–L3 matching via `matching.py` at the pinned commit, plus a Pythia-1.4b negative control (a 2023 model predating 2024–2026 items — expect near-zero L3; any nonzero L3 quantifies the false-positive surface). Full 20-benchmark replication is explicitly out of scope [E-11][E-12].

## Grading is broken too

The constructive companion here is Prime Intellect's 3 Nov 2026 audit of public evaluations: "broken graders, ambiguous tasks and reward hacks," with open-sourced fixes — AutomationBench's prose grader replaced by JSON Schema, OfficeQA Pro v2's brittle regex grader replaced by a decision-model judge, HLE-Diamond's web-search leakage addressed [E-13]. The pairing is direct: the preprint shows scores can reflect recall of leaked tests; the audit shows scores can reflect grader breakage and reward hacking. Both must be ruled out before trusting a rank, and neither fix substitutes for the other.

The recall-vs-grading distinction also separates the benchleaking analysis from its batch sibling in one sentence: batch-01 article 02 (mka-benchmark-graded-deliverables) shows the judge may grade deliverables without the source files ("It does not see the input files"); the benchleaking evidence shows the model may have seen the test in training [E-14].

## What to require before trusting a rank

My judgment on the two recommendation questions is decided: I recommend Anti-Hack-style recomputation as an optional sensitivity check alongside published criteria and controls, not as a required gate; and I name no recitation-rate threshold that disqualifies a rank, requiring verbatim criteria plus a negative control instead.

What I require follows from the fences: publish the L1/L2/L3 criteria verbatim with per-level counts, run a negative control through the same method and report its nonzero rate, disclose corpus and decontamination steps (recording absence as absence), and apply grader fixes of the Prime Intellect kind regardless of contamination status [E-03][E-11][E-12][E-13]. When a model recites at ERNIE-like rates with reference solutions, the probe usefully disqualifies the rank; near the WinoGrande-like floor, it merely cautions — which is why I name no disqualifying threshold [E-04][E-08].

## Source map

Local static re-implementation check only: no repo scorer/tests/inference run, no weights or raw runs. Everything below travels with its pin.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Method + Tables 3/4, Figs. 1/4, App. E Table 9 | Benchleaking preprint arXiv:2611.21315v1 (16 Nov 2026, 8 authors, 24pp, CC BY 4.0; PDF pp. 1–7 + App. E p. 18) | preprint | T3 | 2026-12-03 |
| `scoring.py` `summarize()` + normalization semantics | GAIR-NLP/Benchleaking @ `2648e32` (2026-12-03; README, MATCHING.md, pretrain_hack sources, tests, examples read) | read from file + static re-implementation | T1 | recheck on new push |
| Rerun plan (not run) | HumanEval + OpenBookQA subset, App. F.2 prompts, Pythia-1.4b control | plan only | — | — |
| Independent audits | Prime Intellect audit (3 Nov 2026); MKA article-02 live page (read 2026-12-03) | attributed | T3/T1 | as dated |
| Scope fence | Anti-Hack claims = paper's four base models; InfiX-V1-base added to leakage figure only (2026-12-03 News entry) | scoped | — | — |

## Judgment

My judgment on the trend framing is decided: I omit it and state the design limit.

My decided judgment: I treat the continuation probe as a contamination smoke test with a known false-positive surface, I treat Anti-Hack as sensitivity analysis rather than a capability measure, and I require match criteria, a negative control, and corpus disclosure before trusting a rank.
