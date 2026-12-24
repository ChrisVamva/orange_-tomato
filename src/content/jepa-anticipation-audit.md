# Replace the LLMs? Auditing LeCun's $1.03B World-Model Bet

**83.9% of the anticipation test, as released, ends inside the answer.** That figure is arithmetic, not interpretation: take the official validation annotations, keep the segments the released code keeps, apply the released sampler's own formula, and the context clip ends after the labelled action has begun in roughly five cases out of six.

**Short version.** V-JEPA 2's headline action-anticipation score is not reproducible from the released code and configs: under the released validation defaults, the sampled clip ends inside the labelled action for roughly 84% of train-filtered validation segments, and a third-party corrected-anchor rerun reports 13.5 against the published 39.7. I read the papers against the pinned code and configs and recomputed the anchor fraction from the official annotations for this article; no model was rerun. The frozen-feature gains and the robot demos survive audit with their conditions attached — what does not survive is the headline.

![Infographic: 83.9% of train-filtered EPIC-KITCHENS-100 validation clips anchor inside the labelled action under released defaults; frozen feature prediction beats pixels 73.7 to 68.6 but ties fine-tuned at 85.6 to 85.4; IntPhys 2 scores 56.40 against a human 92.44; robot planning spends 16 seconds per action.](/images/artwork/jepa-anticipation-audit-lead.webp)

> **The number: 83.9%.** Share of the 9,296 train-filtered EPIC-KITCHENS-100 validation segments whose released-default context clip anchors inside the labelled action — recomputed from the official annotations under the released sampler formula (clip ends at action-end minus 1 second). **What it means:** under the released pipeline, most "anticipation" cases show part of the action being anticipated. **What it doesn't mean:** that the paper's published 39.7 was produced by this default — provenance is unresolved — or that a correctly retrained probe would score at the third-party corrected figure of 13.5. **Takeaways:** (1) a score is a protocol, not a property; (2) frozen-probe wins and fine-tuned wins are different claims; (3) ask who supplied the subgoals before you credit the planner.

You have likely met the stronger claim behind that arithmetic. A model watches video, predicts what happens next inside its own learned representation — no pixels rendered, no tokens generated — and a robot arm upstairs plans its next move against a goal image. JEPA is that claim, named, funded, and benchmarked. The narrower question: which of its published results survive contact with the released code, the fine-tuned baselines, and the trial protocol? The answer is: some, with conditions attached. One flagship result does not survive at all as released.

## Three questions the money raises

**Why $1.03B?** Investors are paying a $3.5B pre-money valuation for an option on LeCun's world-model roadmap and team — fundamental research the CEO himself prices in years from commercial applications, bought for early customer engagement, not for a product that exists.

**What changes for users?** Nothing at the interface: goals still arrive as human-supplied images and instructions, no end-to-end JEPA agent is demonstrated in the sources reviewed, and the robot in the demos deliberates 16 seconds per step.

**What changes for operating costs?** No audited dollar-per-task comparison against a language-model pipeline exists in the sources reviewed; the priced item in the record is compute — 800 candidate actions across 10 refinement rounds, 16 seconds per step on a single RTX 4090 — heavyweight latent planning in place of token-by-token generation.

## The bet: prediction instead of tokens

Yann LeCun's 2022 position paper, *A Path Towards Autonomous Machine Intelligence*, assigns JEPA, the Joint Embedding Predictive Architecture, to the world-model slot in a six-part agent architecture. The JEPA idea is simple to state at point of use: two encoders turn signal into vectors; a predictor guesses the vector for a hidden or future part from the vectors it can see; training minimises the distance in that learned space. Because the target is a representation the encoder chooses, the model can discard what cannot be predicted instead of spending capacity on noise. Pixel reconstruction and next-token prediction both force the opposite spend.

In March 2026 the bet acquired a balance sheet. AMI Labs, co-founded by LeCun after his departure from Meta, raised $1.03 billion at a $3.5 billion pre-money valuation to commercialise world models. The terms deserve the same precision as the benchmarks: CEO LeBrun described fundamental research that could take years to reach commercial applications, with no near-term revenue plans. Funding at that scale evidences investor belief in a team and a roadmap. It evidences nothing about whether a particular anticipation score was measured correctly.

Hold the roadmap and the results apart, then. No audited result in the sources reviewed here demonstrates the six-module agent end to end; the experiments audited below test encoders/predictors with external probes or planners, and the robotics demos use human-supplied goals. That is not a dismissal — components are how programmes start — but it sets the standard for each claim that follows: what exactly was tested, under what protocol, against what baseline?

## What JEPA predicts — and what fine-tuning does to the gap

The cleanest controlled comparison in the record comes from the original V-JEPA paper. Same ViT-L/16 architecture, same VideoMix2M data, same multi-block masking, same 90,000 steps — only the prediction target changes: pixels, or features from a target encoder.

| Training target | Kinetics-400, frozen backbone | Kinetics-400, fine-tuned |
|---|---|---|
| Pixels | 68.6 | 85.4 |
| Features | 73.7 | 85.6 |

*Source: Bardes et al. 2024, Table 2 (single center view, attentive probe for frozen; end-to-end fine-tuning for the right column).*

Read the left column and feature prediction wins clearly: +5.1 points on Kinetics-400, with smaller frozen gains on Something-Something v2 (66.2 vs 66.0) and ImageNet-1K (74.8 vs 73.3). Read the right column and the win collapses to +0.2. Both columns are the authors' own numbers, in the authors' own table. The defensible claim is the left one: predicting features produces a better *frozen representation* — better raw material when you cannot retrain the backbone. The indefensible version, the one headlines drift toward, is that feature prediction produces a better *finished system*. Fine-tuning erases the difference in this comparison.

That distinction generalises far beyond JEPA: whenever a pretraining objective is sold on frozen-probe scores, ask for the fine-tuned row before you price the advantage.

## The anticipation audit

The strongest claim in the V-JEPA 2 release is action anticipation on EPIC-KITCHENS-100: given a short clip of a person in a kitchen, rank what they are about to do. The paper reports 39.7 mean recall-at-5, a 44% relative improvement over the previous best, and — credit where the record is clear — its own ablation shows how little of that the predictor adds: encoder features alone reach 39.1; adding the predictor's imagined future frame reaches 39.7.

The protocol, as the paper states it, is strict. The context clip ends 1 second *before* the action segment starts. Appendix detail matches: anticipation point 0 means predicting the representation of the action's first frame from context that precedes it.

The released code implements the reverse. Three artefacts, each pinned at the commit the public issue links to:

- `evals/action_anticipation_frozen/eval.py` defaults the validation anticipation point to `[0.0, 0.0]`.
- Both released EK100 configs (eval and inference, ViT-g/384) set validation anticipation time to 1.0s and do not override the point.
- `epickitchens.py` computes the anchor as `sf*ap + (1-ap)*ef − anticipation_time`. At `ap = 0` that is stop-frame minus 1 second: the clip ends 1 second before the action *ends*.

| Protocol element | Paper states | Released defaults do |
|---|---|---|
| Context clip ends | 1s before action starts | 1s before action ends |
| Anticipation point 0 | First frame of the action | `stop_frame − 1s` |
| Validation point | Start-anchored (by definition above) | `[0.0, 0.0]`, no config override |

Training shares the convention: the released training config samples anticipation point in `[0.0, 0.25]` and time in `[0.25, 1.75]` seconds — matching the paper's stated training sampling, under the same reversed interpolation.

Arithmetic then does the rest. I recomputed the anchor position for every train-filtered validation segment from the official annotations: 9,296 segments — the same denominator an independent reader reported in the public issue — of which 83.9% anchor inside the labelled action, because most actions last longer than the 1-second offset. The median exposure across all 9,296 segments is 0.91 seconds.

Released code proves released-code behaviour. It does not prove which clips produced the paper's 39.7; Meta may hold an internal sampler that implements the paper's definition correctly, and as fetched on 23 December 2026 the public issue raising exactly this mapping has no reply from Meta in its thread. **The headline is not reproducible from the released artefacts under the paper's stated protocol.**

## The corrected number, labelled

A reader who traced the same code path has published the obvious experiment in the issue thread: released ViT-g/384 probe, released inference config, full train-filtered validation set, one config line changed to anchor at the action's start minus 1 second. The released default reproduces near the headline — 37.9 against the published 39.7. The corrected anchor, in third-party hands, reports **13.5**.

Label that figure correctly every time you cite it: third-party reproduction, not an Orange Tomato measurement. Settling it firsthand needs the licence-gated videos and a GPU; neither was available here, and no model was rerun here. The limitations cut both ways and both belong on the page. First, 13.5 under-states what a probe *retrained* with start-anchored training might reach, because the released probe was trained under the end-anchored convention. Second, the closeness of 37.9 to the published 39.7 is suggestive, not probative — consistent with the published pipeline sharing the released default, not proof of it.

What the pair of numbers establishes, without overreach, is a reproducibility failure with a price tag: correct the anchor and the flagship anticipation result falls by roughly two-thirds (third-party corrected-anchor figure; see the retraining caveat above). A claim that depends on where the clip ends has not been tested under matched training and anchoring — whatever a correctly matched test might later show.

## Physics check: the harder benchmark

If anticipation was the headline, intuitive physics was the runway. IntPhys 2 presents paired synthetic videos, identical up to a critical frame, one then violating physics — an object passing through a solid, vanishing, teleporting. Chance is 50%. On the original IntPhys, V-JEPA 2-h scores 87.22. On IntPhys 2, with more complex scenes, the same model scores **56.40** (per-subset scores carry best-of-hyperparameters volatility, per the benchmark authors). Human: 92.44. The other predictive models and multimodal LLMs excerpted here cluster near chance (overall scores roughly 49–56).

One caution belongs beside the number, and it does not rescue it. Near-chance performance on a synthetic violation task bounds a specific claim — intuitive-physics discrimination under this protocol — rather than measuring general physical competence. Within that bound, the gap is not close: the model that supposedly learns the world's regularities from video pretraining detects a solid passing through a solid barely better than a coin toss, on the benchmark built to ask exactly that.

The pattern is consistent: a result can be genuine inside its protocol and still not carry the headline built on top of it: frozen features (real) sold as finished-system advantage (0.2pp); anticipation (untested as released) sold as forecasting (39.7); action recognition (real) coexisting with near-chance physics discrimination (56.40). The protocol is the claim.

## Robots, subgoals, and sixteen seconds

The robotics results are the strongest evidence in the record, and they price their own conditions in the paper's abstract: planning with *given subgoals*. V-JEPA 2-AC freezes the video encoder, trains an action-conditioned predictor on 62 hours of DROID teleoperation (no task labels, no rewards), and plans by cross-entropy sampling: 800 candidate actions per round, ten refinement rounds, horizon one step, ranked by distance between predicted and goal-frame features. In two labs absent from the training data, on unseen objects, pick-and-place reaches 80% for the cup and 65% for the box, averaged across labs at ten trials per skill per lab. Single-goal grasping — no intermediate images — drops to 65% cup and 25% box.

Read the conditions as part of the result, because the authors printed them: pick-and-place received two intermediate goal images from the team (grasp the object; object near destination — four, ten, then four steps); camera positions were tried before one that worked across experiments was selected; the planner spends **16 seconds per action** on a single RTX 4090; the Cosmos video-generation baseline it beats on speed runs 80 samples at four minutes per action. "Zero-shot" in this record means no demonstrations collected or fine-tuning done in the deployment labs. It does not mean no human task engineering, and 16 seconds of deliberation per step is a laboratory planning budget, not a control loop.

The 2026 follow-ups extend the pattern rather than breaking it. V-JEPA 2.1, under identical planning settings, lifts cup grasping from 60% to 70% in its own 3-second re-evaluation (not comparable to the single-goal 65% above) — one trial in ten — and reaches 80% only by changing the budget to a deeper search at 14 seconds per action. H-JEPA's three-level hierarchy lifts simulated Visual AntMaze success from 18% to 73.3%, while its own appendix reports no clear gain from projected costs on Push-T and Cube, and its DROID evaluation measures offline fidelity against recorded trajectories without controlling a robot.

Even the mechanism's foundation is unsettled in print: LeJEPA proposes an isotropic-Gaussian regulariser, eliminating collapse without stop-gradients or teacher-student architectures; a November 2026 critique argues SIGReg only weakly enforces isotropy in practice. Two unreplicated preprints, one live dispute — a buyer of the roadmap is buying that dispute too.

## What you can inspect

Run all five on the next world-model headline before you budget around it.

- **Frozen probe or fine-tuned baseline?** Feature prediction wins frozen (+5.1) and ties fine-tuned (+0.2) in the controlled comparison. Demand both rows.
- **Who supplied the subgoals?** Intermediate goal images, camera selection, and step budgets are part of the system that produced 80%. Price them as engineering labour.
- **What planning compute per action?** 800 samples × 10 rounds at 16 seconds per step is a valid laboratory result and an invalid real-time claim. Horizon and latency travel with the score.
- **Which benchmark generation?** 87.22 on the saturated original IntPhys; 56.40 on IntPhys 2; humans at 92.44. The harder, current instrument is the billing address for the claim.
- **Was the protocol reproduced from released code, anchor by anchor?** One config default moved the flagship score from the high thirties to 13.5 in third-party hands — probe trained under the released convention, so a retrained probe might score higher. Reproduce the sampler before you quote the score.

## Sources and method note

Primary papers, pinned official code and configs, and the official annotations are dated 23 December 2026 in the evidence record, with the anchor recomputation recorded there (9,296 segments; 83.9% inside; 82.4% any overlap; train-filter rule and 4-second nominal clip window as released). Author-reported results are attributed in place: V-JEPA and V-JEPA 2 tables and protocols, IntPhys 2, V-JEPA 2.1, H-JEPA, and both LeJEPA preprints are preprint claims, versions pinned in the source map. The corrected-anchor score (13.5) is a third-party reproduction from GitHub issue #173, labelled as such wherever it appears. A right-of-reply request to Meta/AMI on the sampler finding remains outstanding; if a reply arrives before publication, the anticipation section must be updated to carry it.

## Source map

| Claim | Pinned link | Label | Tier | Freshness |
|---|---|---|---|---|
| Frozen vs fine-tuned (73.7/68.6; 85.6/85.4) | https://arxiv.org/html/2404.08471v1 | V-JEPA paper, Table 2 | Author-reported | 2024, read 2026-12-23 |
| Anticipation 39.7; encoder-only 39.1 | https://arxiv.org/html/2506.09985v1 | V-JEPA 2 paper, §6 + Table 20 | Author-reported | 2025-06-11 |
| Sampler default `[0.0,0.0]`; formula; configs | https://github.com/facebookresearch/vjepa2/blob/204698b45b3712590f06245fbfba32d3be539812/evals/action_anticipation_frozen/eval.py#L96 ; epickitchens.py#L132 ; configs/eval/vitg-384/ek100.yaml | Official code + configs, pinned commit | T1 code | Cloned 2026-12-23 |
| 9,296 segments; 83.9% inside | https://github.com/epic-kitchens/epic-kitchens-100-annotations | Official annotations; recomputed this run | Direct computation | © ea8b404, run 2026-12-23 |
| Corrected 13.5 vs default 37.9 | https://github.com/facebookresearch/vjepa2/issues/173 | Third-party reproduction (issue comment) | Attributed | 2026-08-14 |
| IntPhys 2: 56.40 vs human 92.44 | https://arxiv.org/html/2506.09849v1 | IntPhys 2 paper, Table 2 | Author-reported benchmark | 2025-06-11 |
| Robotics: subgoals, 16s/action, 80%/65% | https://arxiv.org/html/2506.09985v1 | V-JEPA 2 paper, §4 + Table 3 | Author-reported | 2025-06-11 |
| V-JEPA 2.1 grasp 60→70 (same settings) | https://arxiv.org/html/2603.14482v3 | V-JEPA 2.1 paper, Table 6 | Author-reported preprint | 2026-03-15 |
| H-JEPA AntMaze 73.3; Push-T no clear gain | https://arxiv.org/html/2610.06805v2 | H-JEPA paper, Table 1 + appendices | Author-reported preprint | 2026-10 |
| LeJEPA isotropy contested | https://arxiv.org/abs/2511.08544 ; https://arxiv.org/abs/2611.31216 | LeJEPA + critique preprints | Author-reported, unresolved | 2025-11 / 2026-11 |
| AMI $1.03B; CEO caveats | https://techcrunch.com/2026/03/09/yann-lecuns-ami-labs-raises-1-03-billion-to-build-world-models/ | TechCrunch (CEO on record) | Secondary news | 2026-03-09 |
| Six-module proposal, 2022 | https://openreview.net/forum?id=BZ5a1r-kVsr | LeCun position paper | Position paper | 2022-06-27 |

## What changes the judgment

I am keeping the charge at reproducibility failure: the released artefacts do not reproduce the stated protocol, and nothing in the record as fetched proves intent or provenance. The robotics credit stays at full size with its conditions priced beside it. The recommendation on offer here is the checklist, not a verdict on the roadmap itself. Three evidence events would change that answer, each tied to a claim above. A Meta reply producing an internal sampler or config that implements the paper's start-anchored protocol — with the published 39.7 reproduced under it — would move the finding from "not reproducible as released" to "reproduced internally, release defective," and the anticipation section would be rewritten around that distinction. An independent corrected-anchor rerun on licence-held data, or a retrained start-anchored probe with its score published, would replace the third-party figure with a measured figure and settle how much of the collapse is sampler and how much is training convention. A robotics demonstration at interactive latency with subgoals generated by the system rather than supplied would retire the conditions priced in the robotics section. None of those events is in the record as fetched on 23 December 2026; the five checks above price whichever arrives first.
