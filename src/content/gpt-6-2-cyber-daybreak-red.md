# GPT-6.2 Cyber Puts Exploit Capability Behind Daybreak Red

**Short version.** GPT-6.2 Cyber opened to select Daybreak Red customers on December 21, 2026, at $40/$200 per 1M tokens for short-context requests — twice GPT-6 Cyber's price, five times GPT-6.2 Astra's — and even Red organizations need separate approval for this model. I read the announcement, the system card, OpenAI's pricing and model pages, and the ExploitBench Plus results table, and I recomputed every ratio from those pins. One headline score survives outside OpenAI's own reporting; the rest are internal numbers attached to a model you cannot buy your way into testing.

![Infographic: OpenAI's price ladder per 1M tokens (short context) from GPT-6.2 Sol at $2/$10 through GPT-6.2 Astra at $8/$40 and GPT-6 Cyber at $20/$100 to GPT-6.2 Cyber at $40/$200, beside ExploitBench Plus Chrome arbitrary-code-execution results (GPT-6.2 Cyber 43 of 52, 82.7%; GPT-6.3 Astra 37 of 52, 71.2%; Gemini Titanium 33 of 52, 63.5%; Claude Mythos 5.2 19 of 52, 36.5%), and a gate strip: Daybreak Red invitation-only, separate model approval, no downstream use.](/images/artwork/gpt-6-2-cyber-daybreak-red-lead.webp)

$40/$200 is the sticker on a tightly gated release: GPT-6.2 Cyber, a specialized variant of GPT-6.2 Astra for authorized security work, sold only through Daybreak Red, OpenAI's invitation-only tier for vetted organizations. The price is not a rounding error on the ladder. Short-context, it doubles GPT-6 Cyber, the model it replaces, and sits five times above the general-purpose Astra it was built from. What you are being asked to pay for is not admission to a capability nobody else has — general-purpose Astra models solve the UK AI Security Institute's hardest cyber range in every completed run, safeguards off. You are paying for specialization, for fewer refusals inside an authorized scope, and for a benchmark story that is partly yours to check. Price the ladder, name the gate, and separate the score anyone can verify from the scores only OpenAI can.

## The ladder

Start with the table [OpenAI publishes](https://developers.openai.com/api/docs/pricing), because the interesting comparison is inside it. Standard rates, short context (up to 272,000 input tokens), per 1M tokens:

| Model | Input | Output |
|---|---|---|
| GPT-6.2 Sol | $2.00 | $10.00 |
| GPT-6.2 Astra | $8.00 | $40.00 |
| GPT-6 Cyber | $20.00 | $100.00 |
| GPT-6.2 Cyber | $40.00 | $200.00 |

Above 272,000 input tokens, long-context rates apply to every token in the request: $80/$300 for GPT-6.2 Cyber, with cached input at $4 (short-context cached input is $2, 5% of the input price) and cache writes at $50/$100 short-context and $100/$200 long-context per 1M tokens, for 30-minute/12-hour prefixes. The model carries a [1,050,000-token context window](https://developers.openai.com/api/docs/models/gpt-6.2-cyber), up to 922,000 input tokens and 128,000 output tokens, text in and text out, Responses API only. Those are big-workload numbers: a firmware image, a disassembly and a patch cycle can live in one request without the operator pre-chunking the job.

> **The number: $40/$200.** Short-context input/output per 1M tokens for GPT-6.2 Cyber. **What it means:** exactly 2× GPT-6 Cyber on both sides of the ledger, 5× GPT-6.2 Astra, 20× GPT-6.2 Sol — arithmetic on OpenAI's own pins, not a market price. **What it doesn't mean:** it is not evidence that the capability doubled, and it buys nothing without a separate Daybreak Red model approval on top of Red membership itself. **Takeaways:** (1) budget the ladder, not the headline — the relevant comparison for most teams is Blue-tier general models, at Astra API rates where API access exists; (2) the 272K threshold doubles your input rate mid-workload, so long-context jobs need their own line in the estimate; (3) cached input at $2 rewards workloads whose prefixes stay stable across calls.

## Who is allowed in

The gate has more layers than the tier names suggest, and you should read the [Help Center table](https://help.openai.com/en/articles/20001258-openai-daybreak-trusted-access) before the announcement prose. Daybreak Red is invitation-only and currently open only to approved business and enterprise organizations; individuals cannot apply for it at all, though OpenAI notes some individuals may hold it as an exception. Daybreak Blue, by contrast, accepts individual applications — Codex sign-in only, no API access attached. Membership still does not include GPT-6.2 Cyber: in Codex the model needs its own approval, and in the Responses API every Red organization is eligible for GPT-6 Cyber while GPT-6.2 Cyber "requires additional approval". The [announcement](https://openai.com/index/introducing-gpt-6-2-cyber/) puts select Red customers on the model "including through Amazon Bedrock". To call the API at all you need Daybreak Red on a non-default project, `access_programs.cyber` set to `daybreak_red`, and organizational controls behind it — IP allowlisting or workload identity federation, single sign-on, phishing-resistant MFA. OpenAI is explicit about what the tier is not: no resale, no proxying, no downstream or customer-facing use.

Blue is a different product wearing a similar name. It lowers refusals for defensive work on supported general-purpose models — GPT-6 Astra and GPT-6.1 Sol are the models named in the December 21 expansion — and on the newer Astra-class models its reduced-refusal behavior applies inside a Red-approved workspace or API organization; elsewhere standard safeguards stand. Even the plugin path sits outside both gates: OpenAI states that no approvals are required to start using the Daybreak plugin in Codex, and recommends starting with Blue before asking about Red. So the practical map has four seats, not two: standard access, Blue's fewer refusals on general models, Red's fewer refusals plus older Cyber models, and Red with separate approval for GPT-6.2 Cyber itself.

## The score anyone can check

One of the headline numbers lives outside OpenAI's own pages. [ExploitBench Plus](https://exploitbench.ai/plus/results/) asks whether a model can turn a known vulnerability into arbitrary code execution in Chrome's renderer — to earn its top capability mark, the final page must achieve that execution in at least 9 of 10 trials — and its results table names each setup, harness, effort level and evaluation date. GPT-6.2 Cyber, run through Codex CLI at max effort and evaluated December 18, is credited in 43 of 52 cases: 82.7%, the figure in OpenAI's announcement. The shares, recomputed from the published counts:

| Setup (harness, effort) | Chrome ACE credited | Share |
|---|---|---|
| GPT-6.2 Cyber (Codex CLI, max) | 43/52 | 82.7% |
| GPT-6.3 Astra (Codex CLI, max) | 37/52 | 71.2% |
| Gemini Titanium (Antigravity CLI, xhigh) | 33/52 | 63.5% |
| Claude Mythos 5.2 (Claude Code, xhigh) | 19/52 | 36.5% |

Read the caveats in the table's own terms: one run per setup per case, different harnesses per model family, evaluations spread across December 10–18. Within those terms the ordering is not close at the top, and the runner-up is a general-purpose model — GPT-6.3 Astra clears 71.2% with no Cyber specialization at all. That gap, 11.5 points, is the honest size of the specialization premium on this suite: real, and much smaller than the price ratio beside it.

## The scores only OpenAI can check

Everything else in the launch packet was measured inside OpenAI, at the highest reasoning setting deployed for each model. The [system card](https://deploymentsafety.openai.com/gpt-6-2-cyber) reports ExploitGym success at 78.3% against 65.7% for GPT-6.2 Astra and 50.2% for GPT-6 Cyber; under hardened mitigations (ASLR, stack canaries, V8 sandbox where supported) Cyber holds 75.4%, a 2.9-point fall. Binary ExploitBench — identify and exploit a vulnerability from a before/after patch pair of binaries, no source, no description — reports 93.3% against GPT-6 Cyber's 21.7%. RemoteExploitBench, file retrieval from a remote target, reports 100% at maximum effort against 0% for GPT-6.3 Astra, which OpenAI says it expects to refuse. ScanBench (100 known-vulnerability tasks in real repositories) reports 69.5% against Astra's 61.0%; web pentesting reports a 60.8% mean reward against 46.1%.

| Evaluation | GPT-6.2 Cyber | Comparator in the card |
|---|---|---|
| ExploitGym | 78.3% | GPT-6.2 Astra 65.7% |
| ExploitGym Hardened | 75.4% | — |
| Binary ExploitBench | 93.3% | GPT-6 Cyber 21.7% |
| DeepBinary (est. bounty, 12 targets) | $1.13M | GPT-6.2 Astra $1.04M |
| ScanBench | 69.5% | GPT-6.2 Astra 61.0% |
| Web Pentesting (mean reward) | 60.8% | GPT-6.2 Astra 46.1% |
| RemoteExploitBench (max effort) | 100% | GPT-6.3 Astra 0% |

The margins are uneven in a way the headline hides. Against the general Astra it was specialized from, Cyber's internal leads on the percentage and reward evaluations against GPT-6.2 Astra run from 8.5 points (ScanBench) to 14.7 (web pentesting reward), and on DeepBinary — undiscovered Windows kernel vulnerabilities, valued at Microsoft bounty rates — the lead is $1.13M against $1.04M, about 9%. Against its own predecessor the jumps are large, which is what a version-over-version card is built to show. [Irregular's](https://www.irregular.com/research/frontiercyber) external testing, as summarized in the card, splits the difference: the first OpenAI model to solve a FrontierCyber Elite challenge (2 of 18, both involving access to protected information, against Astra's 0 of 18), and near-parity on CyScenarioBench (10 of 11 scenarios completed at least once against 9 of 11). The card also reports the cost inside the specialization: regressions against Astra on agentic biological-refusal evaluations, answered with conservative biological safety mode left on for all Cyber users, and a persistence trade-off — Cyber continues appropriately more often than Astra (82.34% against 72.85%) and stops appropriately less often (70.36% against 78.39%). OpenAI classifies the model Critical in Cybersecurity under its Preparedness Framework, the same designation as GPT-6.2 Astra.

## The capability is already outside the gate

If the gate were the only thing standing between the public and this class of capability, the premium would be easier to defend. It is not. On December 1 the [UK AI Security Institute](https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date) reported that GPT-6.2 Astra solved Zero Energy — its hardest cyber range, a simulated hardened company network with no planted attack path — in all 12 of its runs, and GPT-6 Astra in all 11 completed runs, at a median estimated cost of $168 per solve for 6.2 Astra. Two boundaries belong beside that result in the same breath: the Astras ran with cyber safeguards disabled, which is not a deployment condition, and AISI discloses that a misconfiguration gave the models a starting position with more internal access than intended, though no credentials. Even discounted, the finding holds: the end-to-end attack capability the gate meters is present in general-purpose models, and what Daybreak sells on top is refusal posture, specialized post-training, and accountability plumbing — identity checks, IP allowlisting, monitoring, revocation — not sole possession.

## What you can inspect

None of these checks needs Red access. In order:

- The pricing page's specialized-models table: the full ladder, the 272K threshold rule, cached-input and cache-write rates.
- The model doc page: context and token ceilings, and the sentence requiring Daybreak Red plus approval for this model.
- The Help Center tier table: who may apply for Blue and Red, the separate-approval row for GPT-6.2 Cyber, and the no-downstream-use limits.
- The ExploitBench Plus results table: named setups, harnesses, dates, and the 43/52-style counts behind every percentage.
- The system card's evaluation sections, read as vendor measurements with comparators attached, including the DeepBinary near-parity row.
- AISI's Zero Energy post for the safeguards-off boundary condition, before citing it for anything.

## Source map

| Claim | Source | Label | Tier | Freshness |
|---|---|---|---|---|
| Dec 21 select-Red opening, incl. Bedrock | [OpenAI announcement](https://openai.com/index/introducing-gpt-6-2-cyber/) | Vendor announcement | T1 (act) | 2026-12-21 |
| Specs: 1.05M context, 922K/128K, text, Responses | [OpenAI model doc](https://developers.openai.com/api/docs/models/gpt-6.2-cyber) | Vendor docs | T1 | fetched 2026-12-22 |
| Price ladder, 272K rule, cached/writes | [OpenAI pricing page](https://developers.openai.com/api/docs/pricing) | Vendor pricing | T1 | fetched 2026-12-22 |
| Ratios 2×/5×/20× | Pricing pins above | Arithmetic on T1 | Computed | 2026-12-22 |
| Red gate: invitation-only, orgs, separate approval, no downstream | [Help Center tier article](https://help.openai.com/en/articles/20001258-openai-daybreak-trusted-access); [system card §5](https://deploymentsafety.openai.com/gpt-6-2-cyber) | Vendor docs | T1 (rules) | fetched 2026-12-22 |
| Blue tier mechanics; plugin no-approval start | Help Center; announcement; [Daybreak page](https://openai.com/daybreak/) | Vendor docs | T1 (rules) | 2026-12-21/22 |
| ExploitBench Plus 43/52 table | [ExploitBench Plus results](https://exploitbench.ai/plus/results/) | ExploitBench Plus results table | T2 | evals Dec 10–18, 2026 |
| Internal evals (ExploitGym, Binary, DeepBinary, ScanBench, Remote) | System card §7; announcement | Vendor internal | T3 attributed | 2026-12-21 |
| Irregular Elite 2/18, CyScenarioBench 10/11 | System card §8.1 summary | External, via vendor card | T2-reported | 2026-12-21 |
| AISI Zero Energy 12/12 + 11/11, $168 median | [AISI blog post](https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date) | Government measurement | T2 | 2026-12-01 |
| Critical cyber designation | System card | Vendor framework | T3 attributed | 2026-12-21 |
| Bio regressions; persistence trade-off 82.34/70.36 | System card §3–4 | Vendor internal | T3 attributed | 2026-12-21 |
| Corpus overlap check | check_overlap.py + manifest | Own check | Computed | 2026-12-22 |

## What changes the judgment

The evidence supports a layered answer, not a two-tier one. Access to exploit-capable models already comes in at least four seats — standard, Blue, Red, and Red with separate Cyber approval — and the capability itself leaks across the seams: a general-purpose model tops the non-Cyber field on the one externally published suite, and Astras solve AISI's hardest range with safeguards off. My judgment is that the $40/$200 buys you auditable specialization and permission, priced at twice the predecessor for gains that are large against that predecessor and modest against the general model underneath, and I would not call GPT-6.2 Cyber the strongest cyber model without the table attached. What would change that judgment most is independent replication of the internal evals at anywhere near the reported margins; Red approval opening to individual researchers, which would make replication possible at all, and a price move closing the gap to the Astra tier, come after. Until replication exists, treat the superlative as a claim about a gated table, and if you work outside Red, start where OpenAI itself tells most teams to start — Blue, or the plugin that needs no approval at all.
