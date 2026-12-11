# Agent Finished the Spreadsheet: What MKA Benchmark Scores Prove

**Short version.** I inspected two of the ten public tasks behind the MKA agent benchmark and confirmed in Artificial Analysis's own methodology that its judge grades deliverables without seeing the original input files. The top two models sit within statistical noise of each other while differing about fivefold in cost per task for nearly identical benchmark scores. I see no threshold in this evidence that would let these scores reduce human verification of professional deliverables.

![Infographic comparing the top two MKA benchmark models: 57% versus 54% Climb WSR on the left against a 5.1× cost gap of $31.97 versus $6.29 per task on the right, noting the judge never sees the input files.](/images/artwork/mka-benchmark-graded-deliverables-lead-infographic.webp)

## The Finished Deliverable

The slide deck looks finished. Ten slides, floor by floor, each coordination failure between plan, section, and elevation documented with cropped drawings and a written width where the dimension chain disagrees by a single centimeter — 1.99 meters against 2.00.

That deck is the output of one of the ten public showcase tasks in the Multimodal Knowledge Agent benchmark, known as MKA. The task hands the agent twelve files — five floor plans, two sections, four elevations, plus the review standard — and asks for an exception-only audit: every opening the drawings disagree about, nothing else. A second public task hands over eight files — a backlash-damper system diagram, a flowchart, a methods paper, a lab activity sheet, a spec in two formats, a style guide, a template — and asks for a six-slide lab deck that simulates the system's periodic response. The benchmark itself is larger: 200 private tasks across ten sectors and 83 occupations, built by Google DeepMind and hosted on a public leaderboard run by Artificial Analysis under a partnership between the two — a relationship I disclose here because the same parties designed the test and publish the scores. The ten public tasks are the only ones I could inspect directly; the 200 scored tasks are private.

MKA matters because it tests something earlier benchmarks barely touched: agents reading visually dense project files — blueprints, schematics, scans, maps — and producing the deliverable a professional would produce, in xlsx, pptx, docx, pdf, and other working formats. That is a meaningful advance over multiple-choice evaluations. The question I set out to answer is whether the headline numbers — a 57% mean share of harder-criterion weight satisfied per task across single eight-hour runs — let a manager trust the deliverable without a full line-by-line audit.

## How the Benchmark Works

Each model runs as an agent in an open-source harness called Stirrup: a Linux sandbox holding the input files, with internet access, a code-execution tool, web search and page-fetch tools, and an image viewer for models that accept images. The agent gets up to 250 turns and eight wall-clock hours per task, then submits its deliverable files through a finish call. Grading is done by another agent: GPT-6 Luna (medium), in a separate sandbox without network access.

Scores come from expert-written rubrics — 14,284 criteria across the 200 tasks, roughly 71 per task, each carrying a weight from 1 to 5. Each criterion is labeled Climb or Regression by a frozen panel of four prior-generation models: Regression criteria check baseline competence the older models already pass; Climb criteria are the harder ones that separate strong models. The headline metric, Climb WSR, is the average share of Climb-criterion weight satisfied per task. One detail from the pitch did not survive inspection: the supposed 75%-factual / 25%-visual rubric split appears nowhere in the paper or in Artificial Analysis's methodology, so I do not use it; the documented structure is weights, Climb/Regression labels, and primary-versus-secondary objectives.

Two scope facts shape everything that follows. Each model runs once per task — the leaderboard reflects single rollouts, not a reliability distribution. And the leaderboard moves: the figures I cite are the 10 November 2026 snapshot, already superseded on the live page by newer entries.

Put the rubric arithmetic next to the error arithmetic that follows: at roughly 71 criteria per task, a 2.4% false-pass rate on the high-weight criteria studied means that in a 70-criterion deliverable, the expected number of wrongly credited criteria is closer to two than to zero.

## The Grader in the Dark

Here is the structural finding, stated in Artificial Analysis's own methodology documentation: the judge "receives the task prompt, the collected files, the agent's final response, and each criterion's description and weight. It does not see the input files." The DeepMind paper says the same thing in plainer terms: the grader's workspace "contains only the candidate's deliverable files and final text response," because "MKA rubrics are self-contained, with each criterion stating the expected value, tolerance or property directly, so grading checks the deliverable against the rubric without re-solving the task."

I could see the self-containment working when I read the architect task's rubric: every criterion names the expected finding, its classification, and the exact source location — which drawing, which grid band, which elevation height — down to the stair windows that sit above +4.00. The rubric anticipates the answers. But anticipating answers is not the same as verifying provenance. For derived quantities — a simulated phase portrait, a ranked table of staffing feeders traced across two charts — the judge can check the stated expected value while having no way to establish whether a matching figure was correctly derived from the inputs or merely conforms to the rubric's wording. The rubric set does push back in one place: finding-level criteria demand original drawing crops showing both sides of each disputed relationship, judged on visible content rather than captions — so visual evidence is forced into the deliverable itself.

The much-quoted agreement figure does not close this gap, because it measures something else. In the expert-graded study, the autorater agreed with human domain experts on 96.2% of criterion judgments, with a Cohen's kappa of 0.91 and task-level correlation of 0.966. But that study covered 50 tasks, filtered to high-weight criteria with the easy passes trimmed to balance the mix — and the humans saw the input files while the autorater did not, which tests whether the rubrics are sufficient for grading alone, not whether the judge would catch a hallucinated figure that contradicts the inputs yet satisfies the rubric's wording. These are different claims, and keeping them apart decides whether the 96.2% agreement can substitute for checking a deliverable yourself. The error breakdown sharpens the point: a 3.8% per-criterion error rate against the human majority — roughly one miss in 26 criteria — of which 2.4 points are false passes, the judge crediting a deliverable the experts failed, mostly through boundary leniency.

## The 5× Price Gap

On the 10 November 2026 snapshot, Claude Fable 5.2 led with 57% Climb WSR at $31.97 per task; Gemini 4 Carbon scored 54% at $6.29; Claude Opus 5.5 scored 53%. I re-derived the ratio from the recorded figures: 31.97 / 6.29 = 5.08, about 5.1×. The paper's own list-price accounting tells the same story with different bookkeeping — $35.28 versus $5.63, about 6.3× — and adds the fact the leaderboard rounds away: the top three models are statistically indistinguishable, with Fable ahead of Carbon by 2.22 points and a 95% interval running from −0.94 to +5.49.

> **The number: 5.1× ($31.97 vs $6.29).**
> **What it means:** On the 10 November 2026 snapshot, Claude Fable 5.2 led with 57% Climb WSR at $31.97 per task while Gemini 4 Carbon scored 54% at $6.29 — about 5.1× the cost for nearly identical benchmark scores.
> **What it doesn't mean:** It does not establish a reliability difference, because the top three models are statistically indistinguishable, with Fable ahead of Carbon by 2.22 points and a 95% interval running from −0.94 to +5.49.
> **Takeaways:** 1) The gap decomposes into longer, more expensive trajectories and higher per-token prices. 2) Each model ran once per task, so the leaderboard reflects single rollouts, not a reliability distribution. 3) The judge grades without seeing the original input files.

What does the extra $25.68 per task buy? The paper's efficiency data points at trajectory length and token volume rather than a different quality tier: the leading model consumes 5.74× the total tokens, 2.93× the output tokens, 2.76× the turns (about 129 versus 47), and 2.85× the wall-clock time per task. Pricing itself is part of the story, isolated neatly by the fourth model: GPT-6 Astra uses the fewest tokens of all yet still costs more per task than Carbon, which separates the price of the meter from the length of the run. So the gap decomposes into two causes — longer, more expensive trajectories and higher per-token prices — and neither corresponds to a reliability difference the scores can resolve.

## From Benchmark Score to Office Reality

Translate the error rate into a manager's arithmetic. False passes are exactly the errors an audit exists to catch, because they certify as correct what a domain expert would fail. The single-run design adds a second discount: with one rollout per task, there is no measured variance, so nothing in the published numbers says whether a model's 57% reproduces at 57% on Tuesday. I treat cost per task as a question to ask alongside capability scores — not the decision rule, and not a detail to ignore.

None of this makes MKA a bad benchmark. It makes it a benchmark whose scores answer a narrower question than the headline suggests: how often a single long agent run produces a deliverable that satisfies a self-contained rubric, as judged without the source files. High-volume standard templating — where errors are cheap, visible, and reversible — may be a legitimate use case. High-liability audit or regulatory work is not discharged by these numbers; the verification the benchmark skips is the verification a manager still has to staff.

## What you can inspect

- Open the ten public showcase tasks, with full prompts, inputs, and rubrics, in the `google/multimodal-knowledge-agent` dataset (Apache-2.0), starting with the architect coordination audit and the mechanical-engineering lab deck.
- Read the judge design in Artificial Analysis's methodology page under the MKA grading section — including the sentence "It does not see the input files" — and in §3.2 of the DeepMind paper.
- Check the Climb/Regression rubric structure (14,284 criteria, weights 1–5) in the paper §§2–3.4.
- Compare the leaderboard snapshot figures (10 November 2026) against the live page, which has since moved.
- Read the agreement study's scope — 50 tasks, high-weight criteria, humans with inputs versus judge without — in §3.3 of the paper.

## Source map

Desk research only, 2026-11-30: no agent runs, no harness sessions, no leaderboard re-pulls. Ratios recomputed from recorded inputs.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Paper §§1–4 | DeepMind paper arXiv:2611.25228v1 | preprint | T3 | 2026-11-30 |
| Launch + evals + method | Artificial Analysis announcement (10 Nov 2026) + evaluations page + methodology (MKA sections) | vendor-partner claims | T1 | 2026-11-30 |
| Repo + dataset + rubrics | Stirrup repository record; public dataset listing; two showcase task folders incl. 764-line rubric | read from file | T1 | 2026-11-30 |
| Limits | 200 scored tasks private and unaudited; showcase-to-private transfer unestablished; DeepMind/AA partnership bounds leaderboard independence | reported limits | — | — |
| Excluded | 75/25 rubric split (not found in any primary) | not cited | — | — |

## What would change my conclusion

I read the blind-judge gap as specific to MKA's design; the wider pattern across LLM judges is a suspicion I note, not a finding I state. I set no verification threshold: nothing in the observed range earns less checking.

Back at that slide deck — ten slides, a written width, 1.99 meters against 2.00 — your decision is unchanged: blind grading against self-contained rubrics can rank single-run deliverable quality, but nothing in the record converts a 57% criterion-weight share into permission to skip verification. A repeated-measures study, an input-grounded judge comparison, or a priced audit-cost analysis would be what changes that.
