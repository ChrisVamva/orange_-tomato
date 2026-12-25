# GLM-5.4's Licence Gate Moved the Day It Landed

**Short version.** GLM-5.4's weights landed on December 23, 2026 under a custom licence whose Clause 2 security-review threshold for commercial Model-as-a-Service operators was cut from $10 billion to $1 billion in aggregate revenue, 4 hours and 11 minutes after the initial commit — in both weight repos, in English and Chinese, with the revision diff limited to those two threshold lines. I re-read both licence revisions at their commit-pinned URLs, diffed them, and checked the hosted listings that followed. Clause 2 binds only MaaS operators above the line — embedded products and mere relaying sit expressly outside it — no review process is published in the text, and no explanation for the cut appears in any primary I opened.

![Infographic: GLM-5.4 licence timeline, December 23, 2026 — initial LICENSE commits at 11:21 UTC set the Clause 2 security-review threshold at $10 billion, cut to $1 billion at 15:32 UTC the same day in both repos; a scope panel shows Clause 2 binds Model-as-a-Service operators above $1 billion in aggregate revenue and expressly excludes embedded features and mere relaying; a hosting panel shows Mistral at $1.40/$4.40 per million tokens, the direct price.](/images/artwork/glm-5-4-licence-threshold-lead.webp)

On December 23, 2026, the revenue gate inside GLM-5.4's licence fell tenfold — from $10 billion to $1 billion — in a LICENSE update 4 hours and 11 minutes after the initial commit. Z.ai published the weights (754B-class parameters; 780.3 GB in MXFP8 and 1,508.0 GB in BF16, `license: other`), and the only commercial condition on serving them sits in Clause 2: pass a Z.ai security review before commercial Model-as-a-Service use once aggregate revenue, affiliates included, crosses the threshold over any consecutive 12 months. That crossing point came down tenfold the same day — every MaaS operator above $1 billion but not above $10 billion moved from outside the gate to inside it, on the text as revised. Whether your operation sits in the gate at all matters more than the headline, and third parties already hosted at the direct price while the text settled.

## The day the gate moved

The two repos tell the same four-hour story. `zai-org/GLM-5.4` received its [initial commit](https://huggingface.co/zai-org/GLM-5.4/commit/cd20088dd857fdd2f08cf7a040e7d82a1133e32c) at 11:21:22 UTC on December 23, with a [LICENSE](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE) reading "exceeds 10 billion US dollars" in English and "超过100亿美元" in Chinese. At 15:32:13 UTC a commit titled only ["Update LICENSE"](https://huggingface.co/zai-org/GLM-5.4/commit/e123c583d8cea643b7fec941d9b4b925a4ca4c2b) changed the threshold to 1 billion US dollars and "超过10亿美元" — and a line-by-line diff of the two revisions shows those threshold lines are the *only* lines that changed. The BF16 repo repeated the pattern 36 seconds later: initial commit 11:21:19 UTC, LICENSE update 15:32:49 UTC, and its current licence text is byte-identical to the MXFP8 repo's. Dates below in UTC:

| When | Event | Text at the time |
|---|---|---|
| Dec 2, 2026 | Mistral lists GLM-5.4 hosted (GA, third-party) | Hosted API available before the weights |
| Dec 23, 11:21 UTC | Initial commits, both repos | Threshold: $10 billion |
| Dec 23, 15:32 UTC | "Update LICENSE", both repos | Threshold: $1 billion |
| Dec 25, 2026 | OpenRouter lists ≥9 provider endpoints | At or below direct prices (aggregator-listed; weights provenance not stated) |

No opened primary explains the cut — not the commit title, not the repo README, not the launch blog, and none of the nine Hugging Face discussion titles on the MXFP8 repo is about the licence. So the dated facts carry the story on their own: a threshold published in the morning, revised the afternoon, in two languages and two repos, with every other word of Clause 2 untouched.

> **The number: $10B → $1B.** Clause 2's Model-as-a-Service security-review threshold, cut December 23, 2026, 4h11m after the initial commit. **What it means:** the population of MaaS operators who must pass a Z.AI security review before commercial use now starts at $1 billion in aggregate (licensee + affiliates, any consecutive 12 months), not $10 billion. **What it doesn't mean:** it does not gate embedded products or mere relaying, which Clause 2 expressly excludes, it does not by itself block third-party hosting at the direct price, and nothing in the opened record says why the line moved. **Takeaways:** (1) check which seat you sit in first — MaaS, embedded, or relaying — because only the first seat has a gate at all; (2) pin the licence text and revision date you actually serve under; a same-day revision is the demonstrated behaviour, not a hypothetical; (3) if you clear $1 billion as a MaaS operator, the review duty is triggered on the text and the process for discharging it is unpublished, so price that uncertainty into the hosting decision.

## Who Clause 2 actually binds

Read Clause 2 before the headline about open weights, because the clause is narrower than the headline suggests. "Model as a Service" means giving a third party access to inference or fine-tuning "in a manner that allows such third party to exercise meaningful control over the inputs, parameters, or training data." Two exclusions follow immediately: "(a) end-user products with model capabilities solely embedded within specific features or harnesses," and "(b) mere relaying of requests to models hosted by others". An embedded feature in your product, or a router passing requests to someone else's hosted model, sits outside the definition as written. A hosted API you operate, with customer control over inputs or parameters, sits inside it — provided the revenue test is met.

The revenue test aggregates the licensee and its affiliates "in total over any consecutive 12 months". Cross $1 billion on that measure as a MaaS operator, and "the Licensee must pass Z.AI's security review before using the Software or its derivative works for any commercial purpose" — with "The scope and method of the security review shall be reasonably determined by Z.AI.". That sentence is the whole process: no criteria, no timeline, no fee, no appeal path is published in the licence, and the only named contact is `glmlicense@z.ai`. Above the permission grant in Clause 1 — which allows dealing in the software "without restriction," including selling copies — Clause 2 sits as the single commercial condition, and a condition whose discharge procedure is unstated.

## Hosting anyway

The gate did not need to block hosting for hosting to happen at the direct price. [Mistral's model card](https://docs.mistral.ai/models/zai-glm-5-4) lists GLM-5.4 as GA, tagged third-party, API model `zai-glm-5-4`, at $1.40 input / $0.18 cached / $4.40 output per million tokens — Z.ai's own input and output rates, read directly on December 24 and corroborated via OpenRouter on December 25. The cached-input difference is $0.08 per million tokens against the direct $0.26 cached rate — arithmetic on the two published pins, labelled as such. Mistral dates its release December 2, three weeks before the weights publication, so the hosted listing neither depends on the December 23 revision nor reacts to it in any way the card records.

By December 25 the aggregator picture had widened further. OpenRouter listed [`z-ai/glm-5.4`](https://openrouter.ai/z-ai/glm-5.4) at the direct $1.40/$4.40 with $0.26 cached reads, and its endpoints API named at least nine provider endpoints — Thinking Machines, Morph, DeepInfra, Nex AGI, Wafer, PrimaLabs, PrimeIntellect, InferenceNet among them — at or below those prices, the cheapest listed prompt price at $0.24 per million tokens. One limit belongs with this listing at first prose use: OpenRouter's response does not state whether an endpoint serves the open weights or hosted API capacity, so the listing proves market availability channels, not weights provenance. Even with that limit attached, the direction is plain: within two days of the weights landing, supply at or under the direct price existed through several listed providers.

## What you can inspect

None of these checks needs a lawyer, a download, or a hosted account. In order:

- The current LICENSE in either repo, plus the initial revision at its pinned commit (`cd20088dd857` for MXFP8): the two threshold lines, in English and Chinese, are the whole diff.
- The [commits list](https://huggingface.co/zai-org/GLM-5.4/commits/main) for each repo: two commits, timestamps 11:21 and 15:32 UTC on December 23, 2026, titles "Initial commit" and "Update LICENSE".
- Clause 2's own seat check: MaaS with meaningful third-party control, embedded feature, or mere relaying — your answer decides whether the threshold is even your question.
- Mistral's model card for `zai-glm-5-4`: GA status, third-party tag, and the $1.40/$0.18/$4.40 table.
- OpenRouter's endpoints listing for `z-ai/glm-5.4`, read as aggregator data with the provenance limit attached.

Then pin what you find: save the licence text and its revision identifier alongside the weights or the routing config that serves them, note the date you read it, and set your re-read trigger as a revision (a new LICENSE commit is visible in the same commits list) rather than a calendar date alone.

## Source map

| Claim | Source | Label | Tier | Freshness |
|---|---|---|---|---|
| C1 Dec 23 weights: 780.3 GB MXFP8, 1,508.0 GB BF16, 753,985,860,610 params, `license: other` | HF API metadata, both repos | Vendor repo metadata | T1 | fetched 2026-12-25 |
| C2 Initial threshold $10B (EN) / 100亿美元 (ZH) | LICENSE at `cd20088dd857`, Dec 23 11:21:22Z | Vendor licence text | T1 | revision Dec 23, 2026 |
| C3 Cut to $1B / 10亿美元; diff = two threshold lines only | LICENSE at HEAD `e123c583d8ce`, Dec 23 15:32:13Z; commits API | Vendor licence text | T1 | revision Dec 23, 2026 |
| C4 BF16 same pattern; current LICENSEs byte-identical (4,261 B) | BF16 commits API; byte diff | Vendor licence text | T1 | fetched 2026-12-25 |
| C5 Clause 2 scope: MaaS duty >threshold, affiliates/12 months, exclusions (a)(b) | LICENSE Clause 2, both revisions | Vendor licence text | T1 (text) | current text fetched 2026-12-25 |
| C6 No published review process; "reasonably determined by Z.AI"; `glmlicense@z.ai` | LICENSE Clause 2 + contact line | Vendor licence text | T1 (text), absence scoped | fetched 2026-12-25 |
| C7 Direct $1.40 / $0.26 cached / $4.40 | Z.ai pricing (Dec 24 T1 read); OpenRouter `z-ai/glm-5.4` pricing | Vendor pricing | T1-corroborated | 2026-12-24 / 2026-12-25 |
| C8 Mistral GA third-party $1.40/$0.18/$4.40, released 2026-12-02 | Mistral docs model card `zai-glm-5-4` | Host docs | T1 | fetched 2026-12-25 |
| C9 ≥9 OpenRouter endpoints at/below direct; cheapest prompt $0.24/M | OpenRouter endpoints API | Aggregator listing | T2-reported | fetched 2026-12-25 |
| C10 No cut explanation in opened primaries | Commit title, README, blog, HF discussion titles | Own search | Computed (scoped absence) | 2026-12-25 |
| C11 Interval 4h10m51s; ratio 10×; cached diff $0.08/M | Timestamp + price pins above | Arithmetic on T1 | Computed | 2026-12-25 |
| C12 Corpus overlap clean for `GLM-5.4` | `check_overlap.py` + Package 15 check | Own check | Computed | 2026-12-25 |

Notebook line: the sentence that does the most work in this record is the diff itself — two threshold lines changed, everything else in Clause 2 untouched, four hours apart.

## What changes the judgment

The evidence supports a narrow answer with a moving boundary. On the text as it stands at the current revision pins, Clause 2 touches only MaaS operators above $1 billion in aggregate revenue; embedded products and mere relaying sit expressly outside the definition, and Mistral hosts GLM-5.4 at the direct price regardless, with aggregator listings at or below it. My judgment is that "open weights" here commits a host to a *dated text*, not a settled permission set: the one commercial term that matters moved tenfold within hours of publication, the process for discharging the resulting duty is unpublished, and no explanation for the move is on the opened record — so the defensible posture is to pin the revision you serve under, confirm which seat you sit in, and re-read on the next LICENSE commit, not to treat the December 23 afternoon text as permanent. What would change that judgment most is a second revision moving the threshold or the scope again; next is a published Clause 2 review process with criteria and timelines, which would convert an uncertainty into a compliance step; a Z.ai explanation for the cut would soften the mutability reading without changing the pin-and-re-read rule.
