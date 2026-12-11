# Gemini 4 Argon Reroutes to Carbon on December 15

**Short version.** I read Google's Gemini 4 Carbon migration guide and pricing page and found `gemini-4-argon` requests automatically route to Carbon at identical rates from December 15, 2026 — but Carbon spends more thinking tokens per turn on complex tasks. I found no promotional Argon rate anywhere in the vendor docs, so the documented cost lever is thinking-token volume, not the rate card. What I did not verify: how many callers are still on Argon, and whether the reroute completes on schedule.

![Two-panel graphic: Argon auto-reroutes to Carbon on December 15 at identical $4.00/$20.00 rates, while Carbon spends more unquantified thinking tokens per turn — Neon exit at $3.00/$15.00.](/images/artwork/gemini-argon-reroute-lead-infographic.webp)

On the morning of December 16, your Argon calls will still return 200s. Nothing in your request changes, nothing in your dashboard flashes, and the model answering will no longer be Argon. Google dated the deprecation, named the automatic route, and priced the landing zone — all in vendor docs pinned on December 10.

The mechanism is one sentence with three load-bearing parts. "Effective December 15, 2026, all API requests to `gemini-4-argon` will automatically route to `gemini-4-carbon`." The date, the word automatically, and the named target. The pricing page adds the AI Studio half: Argon leaves the selector, and API traffic routes "at Gemini 4 Carbon rates". Upgrading requires no schema change — the checklist is a model-string swap from `gemini-4-argon` to `gemini-4-carbon`, explicitly including any `agent_config` model overrides in Managed Agents, which is where I would look first for a stale string nobody greps.

Rates are the surprise. Standard, Batch, Flex, and Priority rates match between the two models — the guide says so, and the Argon page repeats that both models share the same API schema, rate limits, and rate tiers. The pinned Standard numbers per 1M tokens list $4.00/$20.00 for both models:

| Model | Input / 1M | Output / 1M |
|---|---|---|
| Argon (deprecated Dec 15) | $4.00 | $20.00 |
| Carbon | $4.00 | $20.00 |
| Neon | $3.00 | $15.00 |
| Hydrogen | $1.50 | $7.50 |

> **The number: $4.00/$20.00.**
> **What it means:** Argon and Carbon share identical Standard, Batch, Flex, and Priority rates, so the reroute carries no list-price step.
> **What it doesn't mean:** It does not mean your bill stays flat — Carbon spends more thinking tokens per turn on complex tasks, and that volume is unpriced.
> **Takeaways:** 1) No rate step hides in the swap. 2) Thinking-token volume is the cost lever. 3) Neon at $3.00/$15.00 and Hydrogen are the guide-priced exits.

Output prices include thinking tokens everywhere on this page. A full-text search of the pricing page, the Argon model page, and the migration guide found no promotional Argon rate, no introductory rate, and no credit terms — the list-price step does not exist in the vendor docs.

The live cost lever is thinking volume. "Carbon spends more thinking tokens per turn than Argon on complex tasks" — the guide's sentence, with magnitude unquantified. The mitigations are the guide's own: keep `thinking_level` at `medium` (the default) or drop it to `low` for lower latency, raise `max_output_tokens` to at least 32,768, and increase HTTP timeouts or set `background=True`. Two checklist items bite hardest for your requests. Explicit context caching is unsupported on Carbon — implicit caching covers prompts of at least 4,096 tokens with a 95% discount on hits instead — and `temperature`, `top_p`, and `top_k` must come out of requests, where they are now ignored.

Google names the exits itself: the guide steers complex coding, knowledge work, and science to Neon at $3.00/$15.00 per 1M for lower per-turn spend, and everyday coding and interactive loops to Hydrogen. On the Free tier, Argon, Carbon, and Neon are all "Not available" while Hydrogen is free of charge — and every token counts as billed, including thinking tokens and grounding tool instructions. One line for the edge case: Contributor Tier eligibility is managed separately and does not transfer through the redirect.

For your finance review: if the billing view is credit-denominated rather than line-item rates, a same-rate swap with heavier thinking spend is easy to miss in an invoice review. Run it as a check, not a finding — confirm the tier view shows line-item rates before December 15, and watch token volume, not the rate card.

## What you can inspect

- Grep every model string, including `agent_config` overrides, for `gemini-4-argon` before December 15.
- Set `thinking_level` (`medium` default, `low` for latency); raise `max_output_tokens` to at least 32,768 with longer timeouts.
- Remove explicit `cached_content` and `temperature`/`top_p`/`top_k` from Carbon-bound requests.
- Land on purpose: Carbon for zero effort, Neon at $3.00/$15.00 for lower per-turn spend, Hydrogen cheapest.
- Confirm your billing view shows line-item rates, not only credit consumption.

## Source map

Desk research only; no calls placed, nothing spent. Google is vendor and sole source throughout; reroute completeness is its assertion, independently unobserved.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Rates + Argon page + Carbon migration Argon section | Google pricing page, Argon model page, migration guide (retrieved 2026-12-10; rerun script re-derives every rate row) | vendor-claimed + recomputed | T1 | 2026-12-10; recheck at Dec 15 reroute |
| First dated capture | Dec-9 radar section 3.3 quote set | dated capture | T2 | 2026-12-09 |
| Removed, not patched | provisional promo-to-standard list-price thesis: zero hits, contradicted by the shared rate structure | failed check | — | — |
| NOT established | callers remaining on Argon; reroute completion on schedule | unobserved | T3 | recheck after Dec 15 |

## What changes the judgment

On December 16 your calls will still return 200s — the only visible change is the model string you search for. Before that morning, decide your landing: move the string to Carbon and tune thinking volume, or take the guide's Neon exit at $3.00/$15.00 where per-turn spend matters. Nothing here ranks Carbon against Neon; it prices the route and the exits. What would change that choice: a dated rate move, quantified thinking deltas per workload, or observed reroute slippage.
