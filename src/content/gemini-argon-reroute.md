# Gemini 4 Argon Reroutes to Carbon on December 15

**Short version.** I read Google's Gemini 4 Carbon migration guide and pricing page and found `gemini-4-argon` requests automatically route to Carbon at identical rates from December 15, 2026 — but Carbon spends more thinking tokens per turn on complex tasks. I found no promotional Argon rate anywhere in the vendor docs, so the documented cost lever is thinking-token volume, not the rate card. What I did not verify: how many callers are still on Argon, and whether the reroute completes on schedule.

![Two-panel graphic: Argon auto-reroutes to Carbon on December 15 at identical $4.00/$20.00 rates, while Carbon spends more unquantified thinking tokens per turn — Neon exit at $3.00/$15.00.](/images/artwork/gemini-argon-reroute-lead-infographic.webp)

## Opening

On the morning of December 16, an operator's Argon calls will still return 200s. Nothing in the request changes, nothing in the dashboard flashes, and the model answering will no longer be Argon. I read the migration guide because that silence is the whole story: Google dated the deprecation, named the automatic route, and priced the landing zone — all in vendor docs I pinned on December 10.

The mechanism is one sentence with three load-bearing parts. "Effective December 15, 2026, all API requests to `gemini-4-argon` will automatically route to `gemini-4-carbon`." The date, the word automatically, and the named target. The pricing page adds the AI Studio half: Argon leaves the selector, and API traffic routes "at Gemini 4 Carbon rates". Upgrading requires no schema change — the checklist is a model-string swap from `gemini-4-argon` to `gemini-4-carbon`, explicitly including any `agent_config` model overrides in Managed Agents, which is where I would look first for a stale string nobody greps.

Rates are the surprise, and they cut against the deadline framing I started with. Standard, Batch, Flex, and Priority rates match between the two models — the guide says so, and the Argon page repeats that both models share the same API schema, rate limits, and rate tiers. The pinned Standard numbers per 1M tokens:

| Model | Input / 1M | Output / 1M |
|---|---|---|
| Argon (deprecated Dec 15) | $4.00 | $20.00 |
| Carbon | $4.00 | $20.00 |
| Neon | $3.00 | $15.00 |
| Hydrogen | $1.50 | $7.50 |

Every row resolves to the guide's pricing tables, captured December 10. Output prices include thinking tokens everywhere on this page. I went looking for the promotional Argon rate the deadline story assumes — full-text search across the pricing page, the Argon model page, and the migration guide — and found nothing: no promo, no introductory rate, no credit terms. The list-price step does not exist in the vendor docs, so I dropped it from the piece rather than repeating it.

The live cost lever is thinking volume. "Carbon spends more thinking tokens per turn than Argon on complex tasks" — the guide's sentence, with the "complex tasks" qualifier doing real work, because magnitude is unquantified and I keep it that way. The mitigations are the guide's own: keep `thinking_level` at `medium` (the default) or drop it to `low` for lower latency, raise `max_output_tokens` to at least 32,768, and increase HTTP timeouts or set `background=True`. Two checklist items bite hardest for an Argon caller. Explicit context caching is unsupported on Carbon — implicit caching covers prompts of at least 4,096 tokens with a 95% discount on hits instead — and `temperature`, `top_p`, and `top_k` must come out of requests, where they are now ignored.

Google names the exits itself. For faster responses and lower per-turn token spend, the pricing page points at Neon; the migration guide prices that steer at $3.00/$15.00 per 1M for complex coding, knowledge work, and science, and sends everyday coding and interactive loops to Hydrogen. On the Free tier, Argon, Carbon, and Neon are all "Not available" while Hydrogen is free of charge — and every token counts as billed, including thinking tokens and grounding tool instructions. One line for the edge case: Contributor Tier eligibility is managed separately and does not transfer through the redirect.

For the finance reader, one honest paragraph. If the billing view is credit-denominated rather than line-item rates, a same-rate model swap with fatter thinking spend is easy to miss in an invoice review. I could not pin any credit or promo terms in the docs, so I write that as a check to run, not a finding: confirm the tier view shows line-item rates before December 15. The cap on that warning is the rates-match: identical rates mean there is no rate step hiding anywhere; the thing to watch is token volume.

## What you can inspect

- Grep every model string, including `agent_config` overrides in Managed Agents, for `gemini-4-argon` before December 15.
- Set `thinking_level` deliberately (`medium` default, `low` for latency) and raise `max_output_tokens` to at least 32,768 with longer timeouts.
- Remove explicit `cached_content` calls and `temperature`/`top_p`/`top_k` from Carbon-bound requests.
- Pick the exit on purpose: Carbon for zero-effort landing, Neon at $3.00/$15.00 for lower per-turn spend, Hydrogen cheapest — all guide-quoted.
- Confirm the billing view exposes line-item rates, not only credit consumption.

## Source map

Desk research only; no calls placed, nothing spent. Google is vendor and sole source throughout; reroute completeness is its assertion, independently unobserved.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Rates + Argon page + Carbon migration Argon section | Google pricing page, Argon model page, migration guide (retrieved 2026-12-10; rerun script re-derives every rate row) | vendor-claimed + recomputed | T1 | 2026-12-10; recheck at Dec 15 reroute |
| First dated capture | Dec-9 radar section 3.3 quote set | dated capture | T2 | 2026-12-09 |
| Removed, not patched | provisional promo-to-standard list-price thesis: zero hits, contradicted by the shared rate structure | failed check | — | — |
| NOT established | callers remaining on Argon; reroute completion on schedule | unobserved | T3 | recheck after Dec 15 |

*Companion notebook line: figures and pins live in the run record, not in the prose above.*
## What changes the judgment

The reroute is a model swap with a token-volume lever, not a price step: same rates, more thinking, and I keep the finance thread in the piece only as a check to run, because the docs give me no credit terms to stand on. I present the exits neutrally and let the guide's own steer do the work — Carbon for the zero-effort landing, Neon where per-turn spend matters. What would change the judgment: a dated rate move, quantified thinking deltas per workload, or observed reroute slippage. Last line / boundary: nothing here tells anyone which model is better — the most I can say is what the route costs, where the extra tokens go, and which exit the guide itself prices.
