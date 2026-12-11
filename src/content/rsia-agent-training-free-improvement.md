# Can an Agent Improve Without Retraining? RSIAgent and the Cost of Exploratory Memory

**Short version.** RSIAgent changes durable memory rather than model weights: a curriculum agent proposes practice, an actor agent executes and updates memory, and a verifier checks grounded outcomes. The reported OSWorld and ALE benchmark gains come from selected, partially mixed RSI entries and retained baselines rather than fully matched repeated runs, and I would make exploration and verification cost central to the claim. I found no independent matched rerun in this source pass.

![Two-panel graphic comparing RSIAgent's author-reported gains: OSWorld 2.0 partial credit rising from 71.97 to 78.98 with 41 of 82 scores replaced, and ALE Near-term rising from 83.75 to 84.82 with 19 of 67 replaced — both mixed aggregates with baselines retained, not matched reruns.](/images/artwork/rsia-agent-training-free-improvement-lead-infographic.webp)

No parameter update can still be expensive: you pay for practice projects, actor calls, verifier calls, environment runs, and retries before the final held-out task appears. RSIAgent freezes the memory those runs build and reuses it on later tasks without updating model parameters, so your question is not whether the weights moved — they did not — but what the resulting score is made of.

In the reported OSWorld aggregate, 41 scores are replaced with RSI entries while the other 41 retain baseline scores: a manuscript-reported mixed table, not a matched one-to-one rerun, from environment adaptation with reusable memory — “recursive self-improvement” is the project's attributed claim, not a model capability change.

## Three agents, one frozen memory

RSIAgent separates the loop into three roles: a curriculum agent that decides what to practice next from the target, accumulated memory, and previous outcomes; an actor that uses code-as-policy and reconciles verified experience into memory; and a verifier that inspects environment feedback — PASS, FAIL, or UNVERIFIED — without reading the actor's private reasoning or memory.

You can see why the division matters: a more capable verifier can accept stronger work, a more persistent memory can reuse a procedure that happened to succeed, and the actor can inherit rules a local verifier accepted too quickly.

The paper describes a broad-then-deep exploration cycle. Broad recursive self-exploration asks the curriculum agent for varied projects and runs actors and verifiers in parallel. After a wave, experiences are consolidated into memory. Deep recursive self-exploration then selects harder practice for likely gaps, attempts a target task, and updates memory before another round.

After exploration, the memory is frozen: at test time the curriculum agent and memory updates are disabled, the actor executes with the accumulated procedures, and the verifier checks the result — the weights did not move, the context and durable memory did.

## The cost of “no retraining”

The public OSWorld reference example nominally budgets eight broad-exploration projects, permits up to four concurrent runs, and uses curriculum review to decide whether deep practice continues, with the budget checked after completed waves rather than used to interrupt one. The public baseline lock pins OSWorld-v2 2026.08.08, 108 task IDs, a seed, role models, evaluator configuration, and provider routing.

The paper explicitly calls this additional test-time exploration a substantial cost and admits that finite budgets and stopping policies affect performance.

“Training-free” therefore describes model updates, not system cost. A frozen memory can make later execution cheaper only if it outweighs the exploration and verification used to build it, and the published aggregate provides no matched wall-time, call, or dollar accounting across every historical result.

## What the benchmark table actually contains

On OSWorld 2.0, binary accuracy moves from 37.80 to 42.68. On ALE Near-term, partial credit moves from 83.75 to 84.82 and binary accuracy from 49.25 to 50.75.

Read each difference beside its reporting construction.

- OSWorld covers a provisional 82-task offline set. T082's setup failure is counted as zero. The RSI row replaces 41 recorded non-diagnostic entries, including retries and regressions, with baseline scores retained for the rest.
- ALE covers all 67 Near-term tasks. The RSI row combines 19 reported entries with 48 baseline scores. The authors disclose local corrected grades, public-label-transfer qualifications, and a no-BRS Tax Form variant.
- The OSWorld stage-ablation tasks were selected from an exploratory cohort for improvements over recorded baselines. The four-task mean combines two historical frozen-memory evaluations for each full-RSI task.
- Public comparison scores retain their original harnesses and budgets, so the cross-system table is not a matched protocol.

> **The number: +7.01 (71.97→78.98, 41/82 rows).**
>
> **What it means:** On OSWorld 2.0, partial credit moves from 71.97 to 78.98 (+7.01) in a reported aggregate where 41 of 82 scores are replaced with RSI entries and baselines are retained for the rest.
>
> **What it doesn't mean:** The aggregate is not a matched one-to-one rerun — 41 baseline scores are retained for tasks without new RSI entries, and the published aggregate provides no matched wall-time, call, or dollar accounting.
>
> **Takeaways:** 1) “Training-free” describes model updates, not system cost. 2) +7.01 is a mixed aggregate with baselines retained, not a matched rerun. 3) Ask for a matched rerun and the full exploration and verification bill before calling it transferable learning.

These are not hidden calculations: the preprint's appendices state that selected-run budgets and evaluation scopes are not fully matched, and the repository says public smoke success validates runtime mechanics, not reproduction of benchmark scores. The missing piece is a fully matched third-party rerun, and none was found in this source pass — a targeted not-found result, not proof that no reproduction exists elsewhere.

## The strongest contrary evidence

Incomplete verification can approve work that does not satisfy the full rubric — a mechanism the authors themselves identify. The paper describes cases where a verifier returns PASS despite unsupported field values or an artifact discrepancy. Second, unreliable memory consolidation can preserve a bad interpretation. It gives form-completion examples in which a missing-data marker became a reusable rule.

A bad rule can survive because it enters the memory later actor instances reuse, and freezing the memory makes it persistent until a later round repairs or removes it.

Selection also works in the authors' favor: the documented OSWorld expansion directed practice toward tasks below full credit that lacked completed RSI lineages, and tasks already at full credit received no additional exploration. That gives the aggregate more room to improve, while baseline scores remain for tasks with no new RSI evaluation, so the main comparison remains author-reported evidence.

## A fairer unit of improvement

Make the comparison name a denominator, a repeated-run protocol, and an operating budget: a matched study would hold the benchmark release, task list, seed, base model, verifier, tool environment, freeze point, repeats, and exploration budget constant, and report the cost of every arm, whether the final task appeared during practice, and how memory changes across rounds. Keep ALE and OSWorld variants separate unless their task populations and graders support the same claim.

Without those controls, “recursive self-improvement” can describe at least three different outcomes:

1. fixed weights plus environment-specific memory;
2. extra exploration and verifier calls that improve execution on the reported tasks;
3. selected or mixed reporting that raises an aggregate.

The first is the mechanism RSIAgent publicly implements, the second is plausible and consistent with paid task-time work, and the third is a reporting risk; the evidence does not establish that all three are the same result.

## What you can inspect

Before trusting a training-free improvement claim, check:

- Pin release, task IDs, both protocols, repeats, and seeds.
- Read selection and aggregation appendices for retained-baseline rules.
- Confirm freeze point, all role models, and tool/environment versions.
- Total exploration and verification budgets in calls and dollars.
- Look for an independent matched rerun; absent one, treat the headline as author-reported.

The public runner exposes more setup detail than a press summary, but setup detail is not a score reproduction.

## Source map

Author-reported preprint + repository evidence, inspected 2026-12-02. Counterevidence and limits come from the paper's own appendices and failure analysis.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Preprint full text | [RSIAgent preprint](https://arxiv.org/html/2609.15364) (2609.15364, HTML v2; OpenAlex confirms preprint status) | preprint | T3 | 2026-12-02 |
| Repo + notes + entrypoint + baseline lock + issues/PRs | [public repo](https://github.com/AetherLabsAI/RSIAgent) @ `88d1486a067afcdfea9c0f29d79f39eac4ea886a` | read from file | T1 | recheck on push |
| Negative search result | targeted search: no independent matched headline rerun (not-found, not absence proof) | search result | — | 2026-12-02 |

## What changes the judgment

So price the claim before you quote the gain: “training-free” should preserve fixed model weights, persistent environment memory, and a real budget for creating and verifying that memory. Until a matched rerun reports that bill beside the score, read “recursive self-improvement” as the project's attributed label for environment-specific memory — not as transferable learning.
