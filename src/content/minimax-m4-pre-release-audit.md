
# MiniMax M4: the Flagship With Promised Weights

**Short version.** I checked MiniMax's M4 launch against its pricing page, its repo, and Artificial Analysis's independent runs: the $0.80/$3.10 API price is real and triple-read, but the open weights and license are still promised, not published. AA scores M4 47 with a $1.74 per-task cost and slower-than-median speed, and its two headline coding rows land within a point of the vendor's numbers. Everything past the API — self-host economics, chip-throughput claims, the Cyber edition — stays open until the weights land.

![Two-panel infographic: Artificial Analysis scores MiniMax M4 47 at $1.74 per task with coding 56.1% versus the vendor's 56.6%; API price $0.80/$3.10 per million tokens while open weights remain promised, not published.](/images/artwork/minimax-m4-pre-release-audit-lead-infographic.webp)

MiniMax calls M4 its most intelligent model ever: a natively multimodal mixture-of-experts with 2.74 trillion total parameters, 66 billion active per token, and a 1-million-token context window, released on December 3, 2026 according to Artificial Analysis; the announcement itself carries no visible date, and launch coverage spans December 2–3. I read the announcement, the repo, the pricing page, and the independent runs, and the package splits cleanly in two. One half is checkable today through the API. The other half — the "open-weight" half — is a promise with a weeks-long horizon and no license text attached.

The checkable half starts with price. MiniMax's pricing page lists M4 at $0.80 per million input tokens, $3.10 per million output tokens, and $0.05 per million cached input tokens — I confirmed the same row on OpenRouter and in Artificial Analysis's FAQ, so this is a triple-read fact, not a launch-slide number. The input price is genuinely aggressive against a $2.00 tier median, and the output price against a $10.00 median (AA also quotes a $0.51 blended rate). But the ratio matters for agent work: output costs 3.9 times input, and AA measured M4 as very verbose — 143 million output tokens across the Intelligence Index against a 71.1 million median. On output-heavy tasks, that verbosity taxes the meter the input price saves.

Then the scores. Artificial Analysis independently scores M4 47 on its Intelligence Index (v5.0.2), above its price-tier median of 43 but far from the closed frontier, at $1.74 per task and 16.6 minutes per task — slower than the 12.5-minute median, at 150 tokens per second. The honest-table moment is in the coding rows: AA independently measured Terminal-Bench 4.1 at 56.1% and FrontierCode-AA 2.0 at 32.9%, against the vendor's 56.6% and 33.0% — within a point on both, and I re-derived the vendor column from the technical report's own Table 2 rather than trusting the launch-slide images. Vendor tables rarely survive contact with independent reruns this well, and I name it because it cuts in MiniMax's favor. The same table cuts the other way where it cuts: on FrontierCode every listed proprietary peer sits ahead of M4 (Fable 48.8, Opus 46.9, Sol and Neon 44.4), and on Terminal-Bench M4 trails its open-weight peer Kimi K3.1 Pro 68.2 to 56.6 — an 11.6-point gap — with the proprietary peers between 59.1 and 65.2. Two methodology notes, both from the report's appendix: the vendor's FrontierCode number was itself evaluated by Artificial Analysis using Stirrup, so that near-match shares a pipeline; the harness behind M4's own Terminal-Bench run is unspecified, so I carry that row as vendor-reported.

The uncheckable half starts with the weights. The GitHub repo's release section says "We will release the weights soon," the repo tree holds docs, figures, and a README but no license file as of 2026-12-06, and Artificial Analysis lists weights as "Not available," answering its own FAQ directly: "No, proprietary. The model weights are not publicly available." Note the framing gap: the repo README still describes M4 in the present tense as "an open-weight" model — vendor language that currently outruns the deliverable. Vendor and independent source agree on the facts, so the finding is verified — and it blocks the entire self-host half of the story. There is no self-host cost sketch in this piece, deliberately: with no weights and no license, there is nothing to price, and I would rather carry the gap explicitly than fill it with speculation.

The same discipline applies to the two boldest technical claims. MiniMax says its MSA2 sparse attention cuts per-token KV cache needs 4x with 4.48x prefill and 8x decode gains, offloads the bulk of the KV cache to SSDs via MFlashKV, and delivers 3x the throughput of Kimi K3.1 on GB300 hardware while running on Huawei's 950DT — citing SemiAnalysis for the Kimi side. I report all of it as MiniMax's claim, because there is no reproduction path available to me: the comparison is hardware-gated and the citation arrives secondhand through the vendor. It is the most interesting architecture story in this launch, and it is also the least checkable one here.

Likewise the security claim. MiniMax says M4 broke peer-reviewed cryptographic schemes, found unknown high-severity vulnerabilities in production open-source codebases, and chained escapes to host privileges in its own sandboxes — and that the public version attenuates certain cybersecurity capabilities while a separate Cyber edition goes only to approved security research institutions. I carry the attenuation boundary as stated policy: what MiniMax says it withheld, and who gets the other edition. The scope of "attenuated" is undefined by the vendor, the eligibility process is undisclosed, and no capability testing belongs in this run.

## What you can inspect

- The pricing row: MiniMax's platform pricing page, LLM table, read 2026-12-06 — $0.80 / $3.10 / $0.05, corroborated by OpenRouter and AA.
- The weights status: the MiniMax-M4 GitHub repo, release section and file listing, read 2026-12-06 — "We will release the weights soon," no license file.
- The independent scores: the Artificial Analysis MiniMax-M4 page, read 2026-12-06 — Index 47, $1.74/task, 16.6 min/task, 143M tokens, weights "Not available."
- The policy claims: the M4 announcement, MSA2/MFlashKV, throughput, security, and open-source sections, read 2026-12-06 — vendor's words, carried as such.

## Source map

Originals only, read 2026-12-06. No purchases, installs, logins, or live API testing. Dollar figures are dated reads and drift by design.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Launch + repo + pricing | announcement blog; GitHub README + file listing; platform pricing page | vendor-claimed | T1 | 2026-12-06 |
| Independent rows | Artificial Analysis model page; OpenRouter model page | independent | T2 | 2026-12-06 |
| Benchmark Table 2 + eval appendix | technical-report PDF (re-derived, not viewed as images) | vendor-reported, harness flags carried | T1 | 2026-12-06 |
| Release-date second pin | BetaNews launch article | attributed | T3 | 2026-12-06 |
| Discovery only | secondary benchmark compilations | leads, not citations | — | — |

*Companion notebook: the claim ledger holds the per-claim sources, locators, and verification states behind this article.*
## What changes the judgment

Buy the API now if the triple-read price and the two checked coding rows cover the work in front of you — input-cheap, output-metered, independent scores near the vendor's on the rows that matter most. Wait if the decision depends on self-hosting, on the license terms, or on any claim past the API: throughput, attenuation, the Cyber edition. What changes my answer: the weights and license publishing (which converts the promise into an auditable artifact), an independent self-host cost once there is something to host, or a slip if the "weeks" stretch. Until then, M4 is a priced API with a verified receipt on two rows — and an open-weights story that has not opened yet.
