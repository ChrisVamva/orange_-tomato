# Agent Crash Recovery: What a Crashed Agent Actually Remembers

**Short version.** When an AI agent crashes mid-run, I found that current tools restore model memory and conversation history but nothing tells the resumed agent which external actions already fired. The SDK I inspected reports the uncertainty and stops — verifying the outside world and preventing a duplicate charge stays the operator's job. Vendor speed figures and preprint results below are reported as claimed, not independently confirmed.

![Six-panel comic: Miri the Researcher and Orange Tomato investigate a crashed agent run — a darkened control room, a torn timeline with an uncertain step, and captions urging rebuild from records, restore the thread, find the last checkpoint, and verify before continuing.](/images/artwork/agent-runtime-state-and-recovery-comic-1.webp)

## The run that stopped at turn 14

Suppose an agent is fourteen turns into reconciling travel bookings: it has already called the airline API, updated two records, and queued a refund. Then the server restarts. The operator opens the dashboard, sees the full conversation history intact, and expects the agent runtime to pick up where it stopped.

That expectation is the trap. The history shows what the agent *said*, including the tool calls it issued. It does not show what the outside world *did* — whether the refund call fired before the crash, timed out after firing, or never left the machine. A resumed agent that replays the plan from its history can charge a card twice while sincerely reporting that it resumed cleanly. The question behind my investigation is narrow: after a crash, does anything in the agent runtime know which external side effects already happened?

I read the release notes and session documentation of the OpenAI Agents SDK at `v0.24.0-alpha.7` (8 November 2026), the TPU Sync and NVIDIA Snapshot announcements (9–10 November 2026), and the Octopus and Hibana preprints (3 and 7 November 2026) to answer it.

## Remembering is not resuming

Part of the confusion is the word memory. An agent that recalls a decision from last Tuesday is demonstrating knowledge persistence: notes, wikis, standing instructions, retrieval over past work. That is the subject of *What the Agent Remembers*, and it is explicitly outside my scope here.

Runtime execution state is a different substance. It is the live picture mid-task: which step is running, which tool call is in flight, which effects have landed on systems outside the agent's machine. Knowledge persistence answers "what do I know"; execution state answers "what have I done, and what was left half-done". Sessions in the SDK store the former — conversation history, automatically persisted across turns. Nothing I inspected stores the latter as a settled fact. That other half — knowledge upkeep of notes, wikis, and standing instructions — is the subject of *What the Agent Remembers*, explicitly outside my scope here. That gap is why crash recovery for agents is under-discussed: the history looks complete, so the missing half is invisible until a duplicate charge makes it visible.

## The five layers of agent state

To keep the moving parts apart, I use a working framework — five layers of agent state, ordered roughly from slowest-changing to most volatile. It is an editorial device, not an industry standard and not an Orange Tomato standard: nobody cited here uses these names.

**Layer 1 — Durable knowledge.** Notes, wikis, instruction files. Survives everything; changes only when curated. Excluded from my scope by design.

**Layer 2 — Conversation context.** The turn history the SDK persists through sessions: user input, assistant responses, tool calls and their recorded results. Survives a crash if the backend survives — SQLite or an application-owned store. What it records about a tool call is the *intention and the reported result*, not the external fact.

**Layer 3 — Model KV state.** The key-value cache and weights that make inference fast. This is the layer the infrastructure industry is currently industrializing: TPU Sync tiers KV blocks across HBM, host DRAM, shared storage, and the data-center network; NVIDIA Snapshot captures initialized GPU and CPU memory so a replica restarts in seconds instead of minutes; Octopus shares KV prefixes across branched agent executions on one GPU; Hibana keeps each agent's state resident across turns on unified-memory devices. All of it restores *the model's working memory*. None of it records whether an API call fired.

**Layer 4 — Tool and side-effect state.** The ledger of external effects: which calls were issued, which are confirmed, which are unknown. This is the structural turn of the piece — the only layer that can answer the reader's question, and the layer the SDK's newest release addresses explicitly.

**Layer 5 — Authority and approval state.** Leases, tokens, permissions: whether the resumed agent is still allowed to act. I found only thin direct support for this layer in the inspected sources, so I present it as a named gap rather than an evidenced claim. I judge it, nonetheless, the most practically dangerous layer for operators today: a resumed agent acting on a stale lease or an expired approval can fail silently where a double charge at least leaves a receipt. That ranking is my judgment, not a measured result — the evidence for Layer 4 is stronger, and the Layer 5 warning stands as a caution, not a finding.

## The uncertain effect

The SDK's term for the core problem is refreshingly honest: the *uncertain* tool effect. A process can stop after a tool applies its effect and before the SDK records the result. On reopen, the SDK does not guess and does not replay. It raises `LocalRecoveryRequired` before any new model request and hands the operator the unresolved calls — thread, turn, call ID, name, arguments — for explicit reconciliation.

The documented procedure is manual on purpose: check each effect against trusted application records or the system that owns the effect; keep the conversation closed if the outcome cannot be confirmed; then reconcile with a truthful result, which the SDK writes into history without running the call again. And the sentence that carries the load-bearing claim is one line in the storage documentation: "Storage does not guarantee exactly-once external actions".

There is a second edge the docs state plainly. Reconciliation settles the *recorded* call, but a new call ID can still request the same business effect — so duplicates across retries need a durable application key identifying the operation across calls and process restarts. The SDK does not supply that key. Any operator expecting the framework to make retries safe by itself is expecting something the documentation disclaims.

Readers from distributed systems will recognize the shape: this is the idempotency problem wearing an agent costume. Databases solved the analogous half a century ago with write-ahead logs and at-least-once delivery plus idempotent receivers. One honest counter-reading deserves space: an operator could argue idempotency was always the tool's responsibility and the SDK was never the right place to look. I give that view real weight — the evidence supports it — but I read the trajectory differently, for reasons the judgment section states.

## What the infrastructure actually restores

Set the four infrastructure exhibits side by side and the pattern is consistent: every one of them restores the inside of the machine faster, and none of them settles the outside.

Google's TPU Sync, announced 9 November 2026, is described by Google as an open-source C++ library that moves KV-cache blocks and weights across HBM, pinned host DRAM, shared storage, and the network with asynchronous DMA. Google reports KV transfer latency cut by over 90% — Qwen3 235B median transfer from several seconds to roughly 230 ms — and average time-to-first-token reductions of 60% (235B) to 90% (480B) under low-concurrency testing. Those are Google's figures from internal July 2026 testing on TPU v7x hardware under controlled laboratory conditions, and I treat them strictly as vendor-reported.

NVIDIA Snapshot, announced 10 November 2026, checkpoints fully initialized GPU workloads on Kubernetes — CPU process image via CRIU plus CUDA state — and restores replicas in a reported 3.6 to 42.7 seconds, 8× to 36× faster than cold start on B200 GPUs with network storage. What it saves is precise and bounded: the release notes record that the KV cache is released before every checkpoint and is *not* part of the artifact, that image pulls and container setup sit outside the measured path, and that restore requires the same GPU model and driver. Nothing in the documented mechanism touches external service state — in-flight API calls, tokens, remote transactions — which I state as inference from the enumerated save set, not as a quoted limitation.

The two preprints work the same layer from the research side. Octopus runs branched multi-agent episodes as a GPU-resident DAG over shared KV prefixes: 89.6% KV hit rate, cross-branch hijacking cut from 57.9% to 2.7%, BrowseComp-Plus accuracy of 49.6% on a 4B model. Its branches get isolated logical windows over shared GPU state — a correctness mechanism for training-time search, with no crash-recovery or tenant-isolation claim in the sections I inspected. The pitch's "3.3× throughput, 2.8× memory" figures do not appear in the sections I read, so I do not repeat them. Hibana, on a single DGX Spark box, reports up to 3.4× more agentic tasks per hour and 3.9× higher decoding throughput than four named engines, serving models up to 125B parameters — I inspected the abstract only, and its state preservation is turn-to-turn residency, silent on tool effects.

The honest summary: Layer 3 has never had better tooling, and Layer 4 still has exactly one mechanism — the SDK's report-and-stop — plus whatever the operator builds around it.

![Six-panel comic: Miri the Researcher and Orange Tomato validate a restore — checkpoint boards, a scan for failure, rejecting stale state, a validation stamp, keys and tokens handled as secrets, and a shield check to verify the agent's state before resuming with guardrails.](/images/artwork/agent-runtime-state-and-recovery-comic-2.webp)

## What operators must build

The evidence does not support one rule for every shop — it supports preconditions. For each situation below, the condition comes first and the required build follows.

**If a tool can fire twice with real effect, key the business effect before the first call.** Non-idempotent tools (charges, bookings, writes) need a durable application key identifying the operation across call IDs and restarts; the SDK reconciles records but will not invent the key.

**If a resumed call's outcome is unknown, verify against the owning system before resuming.** Reconcile each uncertain effect with a truthful result checked against trusted records; if the outcome cannot be confirmed, keep the conversation closed.

**If the platform offers fast restore, budget it as a faster start, not a resumed workflow.** Snapshot-class checkpointing buys back initialization minutes; it buys back no knowledge of what fired. Never let a 30-second restore read as a clean resume.

**If planning capacity on vendor or preprint figures, reproduce first.** Lab speedups and benchmark accuracies describe their own rigs; budget against an independent run on the operator's hardware and workload.

**If a resumed session may hold stale authority, re-authorize before acting.** Leases, tokens, and approvals can expire across a crash; per my judgment above, this is the layer most likely to fail silently, so its check comes with the least evidence and the most caution.

## Source map

Primary sources inspected 2026-11-29. SDK documentation read, not executed: no code ran, no test cluster built; Hibana on abstract-only inspection.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| `v0.24.0-alpha.7` + state docs | `openai-agents-python` release page (publ. 8 Nov 2026) + `docs/sdk/state.md` @ `c27b24c` | read from file | T1 | recheck on new tag |
| TPU Sync | Google announcement (9 Nov 2026, Zhang & Yu) | vendor-claimed | T1 | 2026-11-29 |
| Snapshot benchmarks | NVIDIA technical blog, full tables (10 Nov 2026, Kahn et al.) | vendor-claimed | T1 | 2026-11-29 |
| Octopus Table 1 | preprint HTML abstract–§2 (Sha, Li & Zhao, arXiv 3 Nov 2026, v2) | preprint | T3 | as cited |
| Hibana | abstract only (Emara et al., arXiv 7 Nov 2026) | preprint, abstract-only | T3 | as cited |

## Where the guarantee ends

I conclude the gap is a closing tooling gap, not a permanent inheritance. The direction of travel is visible inside the evidence itself: durable root sessions, explicit uncertainty reporting, and application-owned reconciliation all arrived in a single SDK alpha, which suggests framework authors now treat crash recovery as their problem rather than the operator's alone. That is my reading of the trajectory; the facts underneath it are bounded — today, no inspected tool restores knowledge of external effects, and the one mechanism that crosses the machine's edge still asks the operator to verify. What would change that sentence: a framework that observes effect confirmation itself rather than recording the operator's, or a reproduced measurement showing otherwise.

*Companion notebook (scrollable, ten pages): [Agent Crash Recovery — the notebook](/notebook/agent-runtime-state-and-recovery-notebook).*
