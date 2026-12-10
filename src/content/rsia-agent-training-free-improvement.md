# Can an Agent Improve Without Retraining? RSIAgent and the Cost of Exploratory Memory

**Short version.** RSIAgent changes durable memory rather than model weights: a curriculum agent proposes practice, an actor agent executes and updates memory, and a verifier checks grounded outcomes. The reported OSWorld and ALE benchmark gains come from selected, partially mixed RSI entries and retained baselines rather than fully matched repeated runs, and I would make exploration and verification cost central to the claim. I found no independent matched rerun in this source pass.

![Orange Tomato and Miri the Researcher compare an open book showing frozen-memory and retraining paths.](/images/artwork/rsia-agent-training-free-improvement-lead.webp)

I call the mechanism environment adaptation with reusable memory, not a model capability change. An agent explores a digital environment, records what it learns, freezes that memory, and uses it on later tasks. The process does not update model parameters. “Recursive self-improvement” is the project's name and the authors' attributed claim [C1][C3].

The harder question is what “better” contains. In the reported OSWorld aggregate, 41 scores are replaced with RSI entries while the other 41 tasks retain baseline scores [C5]. In the ALE aggregate, 19 RSI entries replace baselines across 67 tasks, with 48 baseline scores retained [C6]. The table is a manuscript-reported mixed aggregate, not a matched one-to-one rerun.

## Three agents, one frozen memory

RSIAgent separates the loop into three roles [C2]. The curriculum agent decides what to practice next from the target, accumulated memory, and previous outcomes. The actor agent uses code-as-policy to interact with software and reconcile verified experience into memory. The verifier agent inspects environment feedback and returns PASS, FAIL, or UNVERIFIED judgments. The verifier does not read the actor's private reasoning or memory.

This division matters because it changes how a score can improve. A more capable verifier can accept stronger work. A more persistent memory can reuse a procedure that happened to succeed. The actor can also inherit rules that a local verifier accepted too quickly.

The paper describes a broad-then-deep exploration cycle [C3]. Broad recursive self-exploration asks the curriculum agent for varied projects and runs actors and verifiers in parallel. After a wave, experiences are consolidated into memory. Deep recursive self-exploration then selects harder practice for likely gaps, attempts a target task, and updates memory before another round.

After exploration, the memory is frozen. At test time, the curriculum agent and memory updates are disabled; the actor executes with the accumulated procedures and the verifier checks the result [C3]. The weights did not move. The context and durable memory did.

## The cost of “no retraining”

No parameter update can still be expensive.

The public OSWorld reference example nominally budgets eight broad-exploration projects, permits up to four to run concurrently, and uses curriculum review to decide whether deep practice continues [C9]. The broad budget is checked after completed waves, not used to interrupt an ongoing wave [C9]. The public baseline lock pins OSWorld-v2 2026.08.08, 108 task IDs, a seed, role models, evaluator configuration, and provider routing [C10]. The public runner can plan and execute both baseline and RSI arms [C15].

Those details show what must be counted. An operator is paying for the practice projects, actor calls, verifier calls, environment runs, retries, fallback routing, and task selection before the final held-out task appears. The paper explicitly calls this additional test-time exploration a substantial cost and admits that finite budgets and stopping policies affect performance [C12].

“Training-free” therefore describes model updates, not system cost. A frozen memory can make later execution cheaper only if it outweighs the exploration and verification used to build it. The published aggregate does not provide matched wall-time, call, or dollar accounting across every historical result [C9][C10].

## What the benchmark table actually contains

The reported headline differences are easy to summarize [C7]. On OSWorld 2.0, partial credit moves from 71.97 to 78.98 and binary accuracy from 37.80 to 42.68. On ALE Near-term, partial credit moves from 83.75 to 84.82 and binary accuracy from 49.25 to 50.75.

But each difference has to be read beside the reporting construction [C5][C6].

- OSWorld covers a provisional 82-task offline set. T082's setup failure is counted as zero. The RSI row replaces 41 recorded non-diagnostic entries, including retries and regressions, with baseline scores retained for the rest.
- ALE covers all 67 Near-term tasks. The RSI row combines 19 reported entries with 48 baseline scores. The authors disclose local corrected grades, public-label-transfer qualifications, and a no-BRS Tax Form variant.
- The OSWorld stage-ablation tasks were selected from an exploratory cohort for improvements over recorded baselines [C14]. The four-task mean combines two historical frozen-memory evaluations for each full-RSI task [C14].
- Public comparison scores retain their original harnesses and budgets [C7]. The cross-system table is not a matched evaluation protocol [C7].

These are not hidden calculations. The preprint's appendices state that selected-run budgets and evaluation scopes are not fully matched [C5][C6]. The repository also says that public smoke success validates runtime mechanics, not reproduction of benchmark scores [C11]. A reader can inspect the lock, runner, task-selection appendix, and reporting notes. The missing piece is a fully matched third-party rerun.

## The strongest contrary evidence

The authors themselves identify two mechanisms that can undermine the memory loop [C12].

First, incomplete verification can approve work that does not satisfy the full rubric. The paper describes cases where a verifier returns PASS despite unsupported field values or an artifact discrepancy. Second, unreliable memory consolidation can preserve a bad interpretation. It gives form-completion examples in which a missing-data marker became a reusable rule.

A bad rule can survive because it enters the memory that later actor instances reuse. The failure is not reversed merely by freezing the memory. It is made persistent until a later round repairs or removes it.

Selection also works in the authors' favor [C8]. The documented OSWorld expansion directed practice toward tasks below full credit that lacked completed RSI lineages. Tasks already at full credit were not assigned additional exploration. That rule can create more room to improve, while the aggregate retains baseline scores for tasks that received no new RSI evaluation.

I found no independent matched OSWorld/ALE rerun in this source pass [C13]. This is a targeted not-found result, not a claim that no reproduction exists elsewhere. It means the main comparison remains author-reported evidence.

## A fairer unit of improvement

A benchmark gain becomes more useful when the comparison names a denominator, a repeated-run protocol, and an operating budget.

A matched study would hold the benchmark release, task list, seed, base model, verifier, tool environment, freeze point, number of repeated runs, and exploration budget constant. It would also report the cost of every arm, whether the final task appeared during practice, and how memory changes across rounds. ALE and OSWorld variants should not be merged into a combined method-effectiveness ranking unless their task populations and graders support the same claim [C5][C6].

Without those controls, “recursive self-improvement” can describe at least three different outcomes [C1][C3]:

1. fixed weights plus environment-specific memory;
2. extra exploration and verifier calls that improve execution on the reported tasks;
3. selected or mixed reporting that raises an aggregate.

The first is the mechanism RSIAgent publicly implements. The second is plausible and consistent with paid task-time work. The third is a reporting risk. The evidence does not establish that all three are the same result.

## What you can inspect

Before trusting a training-free improvement claim, check:

- the exact benchmark release and task IDs;
- the baseline and RSI protocols;
- task-selection and aggregation appendices;
- the memory freeze point;
- repeat counts and seeds;
- actor, verifier, evaluator, and fallback models;
- tool and environment versions;
- exploration and verification budgets;
- retained-baseline rules;
- an independent rerun with a matched protocol.

The public RSIAgent runner exposes more setup detail than a press summary, but setup detail is not a score reproduction [C11]. The reporting appendix is useful mainly because it reveals which entries are matched, mixed, retained, or qualified [C5][C6].

## Sources and method

I worked from the [RSIAgent arXiv preprint](https://arxiv.org/html/2609.15364) (2609.15364, HTML v2), the [public RSIAgent repository](https://github.com/AetherLabsAI/RSIAgent) at main revision `88d1486a067afcdfea9c0f29d79f39eac4ea886a`, its reporting notes, OSWorld entrypoint and baseline lock, and public issue/PR list. I inspected these sources on 2 December 2026. I ran no model, VM, benchmark task, or public-score rerun. No figure, result, or process is presented as firsthand testing.

The sources are author-reported preprint and repository evidence. Counterevidence and reporting limits come from the paper's own task-selection and aggregation appendices and failure analysis. OpenAlex metadata confirmed that the arXiv work is a preprint. A targeted search found no independent matched headline rerun, but that negative finding is not a comprehensive absence claim.

This distinction connects to [What the Agent Remembers](/) and [Agent Runtime State and Recovery](/), but it does not extend those articles' conclusions. I would keep this piece focused on fixed-weight exploration, freezing, benchmark reporting, and the cost of producing reusable memory.

*Notebook companion line: the run's claim ledger at `02-evidence.md` holds source IDs C1–C15 and the exact reporting limitations used in this draft.*

## What changes the judgment

The mechanism is clear enough to describe. I would not call the result transferable learning from the current reporting: “recursive self-improvement” is an attributed project label, while the demonstrated mechanism is environment-specific memory built with paid exploration and verification. That boundary is what the phrase “training-free” should preserve: fixed model weights, persistent environment memory, and a real budget for creating and verifying that memory.
