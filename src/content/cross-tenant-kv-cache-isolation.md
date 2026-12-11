# Cloudflare's GLM-5.3 Leak: How a Shared KV Cache Returned Another Customer's Data

**Short version.** I read Cloudflare's 26 October incident disclosure, Knostic's independent black-box analysis, three SGLang pull requests, and vLLM's disaggregation documentation, and I found a two-part failure: a prefill KV pool of 681,280 tokens set against a 1,048,576-token context window, plus a rejected-request path that let over-length prompts generate from other tenants' leftover cache pages — 155 affected responses between 27 August and 9 September 2026. GLM-5.3 was the only affected model and Cloudflare reports no deliberate exploitation, but the mechanism below is documented from the vendor disclosure alone, and the SGLang fix states below were current on 30 November 2026.

![Infographic: 155 GLM-5.3 responses leaked other tenants' data between 27 August and 9 September 2026 for prompts over 681,280 tokens, because a 681,280-token KV pool sat against a 1,048,576-token window; Cloudflare's fix resized the pool to about 2.04 million tokens with no deliberate exploitation found.](/images/artwork/cross-tenant-kv-cache-isolation-lead-infographic.webp)

## The Unexpected Response

Between 27 August and 9 September 2026, a small number of customers using the GLM-5.3 model on Cloudflare Workers AI received responses containing data from other customers' requests — personal names, company names, invoice numbers, source-code fragments, working-directory paths. In total, Cloudflare says 155 responses were affected, every one of them an answer to a prompt longer than 681,280 tokens. The consequence is the point: a tenant-isolation boundary failed silently, behind HTTP 200 responses that looked entirely normal.

Two stated facts belong next to that number because they bound everything below. First, GLM-5.3 was the only affected model on Workers AI. Second, Cloudflare reports no evidence of deliberate exploitation — the affected requests match ordinary long-context use in timing and volume, not someone repeatedly working the bug. I treat both as Cloudflare's stated findings, not as independently verified facts: no outside party has reproduced the exploit, and the root-cause account comes from the vendor disclosure alone. Whether vLLM's connector handoff admits an analogous rejected-request or stale-page path is open and untested — nobody has tested this.

## How the Shared KV Cache Pool Works

A transformer keeps a key vector and a value vector for every token it has read, in every attention layer. That store — the KV cache — dominates GPU memory at long context, so inference engines manage it as a shared pool of fixed-size pages: each request is assigned pages on admission and releases them when it finishes. Pages are not zeroed between requests; the next request simply overwrites them. That reuse is standard practice for performance, and it makes the engine responsible for tracking exactly which pages belong to which request at every moment.

The detail that matters is how the pool gets its size. In SGLang, the pool is not a configuration value — it is sized at startup from whatever GPU memory remains after the model weights load. The advertised context length is a separate setting, and nothing in the engine forces the two to agree. On Cloudflare's GLM-5.3 prefill nodes, the pool came to 681,280 tokens while the context window was 1,048,576. A prompt that fit the advertised window could therefore exceed the physical pool — and the engine's handling of that case is where the incident lives.

> **The number: 681,280 vs 1,048,576.**
> **What it means:** Cloudflare's GLM-5.3 prefill pool held 681,280 tokens against a 1,048,576-token context window, so a prompt that fit the advertised window could exceed the physical pool.
> **What it doesn't mean:** It does not mean every long prompt leaked — Cloudflare says 155 responses were affected between 27 August and 9 September 2026, every one an answer to a prompt longer than 681,280 tokens, on GLM-5.3 only.
> **Takeaways:** 1) Knostic's measured transition band (662,162 healthy, 700,166 affected) contains the 681,280 threshold. 2) Cloudflare resized the prefill pool to about 2.04 million tokens. 3) Whether vLLM's handoff admits an analogous path is open and untested.

## The Failure Mechanism

Cloudflare describes two overlapping causes, and I keep them separate because the fix had to address both.

The first is the misconfiguration above: pool smaller than context. Cloudflare knew about the mismatch before launch but expected the engine to return an error for prompts it could not hold — and long-context benchmark runs had returned successful HTTP statuses, so the assumption survived untested. The testing gap is worth naming precisely: validation checked status codes and engine performance at long context, never output coherence.

The second is the engine bug that the mismatch exposed. When a prompt arrived that exceeded the pool, SGLang's scheduler rejected it — recording the error and swapping the prompt for a one-token placeholder so the request could drain through the batch machinery. On a single-node deployment that path worked: the placeholder ran and the client received its error. In disaggregated prefill/decode serving, the admission queues on both sides checked whether a request was *finished* rather than whether it was *rejected* — and a rejected request reported itself as live. The sequence Cloudflare publishes runs like this: decode reserved pages for the full prompt length; prefill admitted the rejected request, ran a trivial forward pass on the single placeholder token, and signalled transfer complete; decode accepted the handoff and started generating while attending across all reserved pages, of which only the first had been written by this request. The rest still held earlier requests' data.

The footprint matches that account. Knostic, working blind from outside, found healthy requests returning an echo marker up to 662,162 tokens, then a collapse: a 700,168-token request finished in 7.1 seconds against 68.9 seconds for the smaller healthy one — the prompt was admitted and billed but never became the state used for generation. Knostic's measured transition band (662,162 healthy, 700,166 affected) contains Cloudflare's 681,280 threshold, which is the agreement I would expect from two independent measurements of one boundary.

## The Knostic Report and Response

The discovery path is part of the evidence. Researcher Gadi Evron of Knostic hit anomalous output during unrelated work through OpenRouter, traced the provider to Cloudflare on 7 September, moved the investigation to a direct Workers AI account, and filed through HackerOne on 8 September with what Cloudflare calls a clear, reproducible script. Knostic's published analysis is a falsification exercise I find careful: marker tests to show the prompt never took effect, empty-input controls, input-unrelatedness measurements, a memorised-training-data check via a repository created after the model's training cut-off, repeatability runs, and sibling-model controls showing GLM-5.3-Flash, GLM-5.2, and GLM-4.7-Flash each either answered correctly or refused cleanly.

Cloudflare's timeline from there: verification began 9 September, the incident was declared at 13:22 UTC with reproduction inside 25 minutes, the model was set private at 14:00 — within 40 minutes of the declaration, not of the original report — and service was restored at 19:40 the same day with a corrected configuration plus a patched engine. Coordinated public disclosure followed on 26 October, alongside Knostic's own write-up on 27 October.

## The Remediation: SGLang PRs

Three pull requests matter, and their states below were current on 30 November 2026 — SGLang main moves fast, so each must be re-verified before publication.

The change that stopped the exposure path is #36988, merged 6 September and included in v0.5.20: it retires aborted disaggregated prefill results before decode commits them, with ownership cleanup for the allocated blocks. The admission-door fix is #38935, merged 16 September and included in v0.5.21: it rejects intake-rejected requests at the prefill and decode admission queues before any bootstrap, allocation, or transfer. Its author is explicit that on current main this second change is waste-and-latency rather than correctness — the stale-page symptoms no longer reproduce once #36988 is in — and I preserve that distinction rather than crediting #38935 with stopping the leak. The third, #38704, is Cloudflare's own draft proposal along the same lines; it was closed without merge with failing CI, and its approach was carried forward by #38935.

Configuration did the other half: Cloudflare resized the prefill pool to about 2.04 million tokens, roughly twice the context length, so a valid request can no longer reach the rejection path at all — while noting explicitly that pool size alone is fragile against quantisation, parallelism, and future model changes.

## A Bounded Architecture Comparison

The natural question is whether disaggregated serving elsewhere admits the same path. I examine one architecture — vLLM's encoder/prefill/decode disaggregation — strictly as a comparison, and I assert no verdict about its safety.

Structurally, the handoffs differ in two ways worth stating. First, vLLM moves state through explicit KV connectors (NixlConnector, MooncakeConnector, and others under `vllm/distributed/kv_transfer`) with Connector, LookupBuffer, and Pipe abstractions, and its metadata-only EPD path replaces the downstream media item with encoder-published structural metadata while embeddings travel separately. Second, vLLM documents the failure direction explicitly: when remote encoding cannot arrive and local recovery is unavailable, the consumer reports the affected request as unavailable instead of taking an unsafe fallback. That is a stated design position, not a test result.

Nothing in the record supports extending the incident beyond its bounds: not to other providers, not to other Cloudflare models, not to vLLM. The absence of such evidence is not evidence of their safety.

## The Conditions Worth Watching

The five conditions below are the transferable form of the mechanism above — each is a property to verify, with the provider question that probes it:

1. **Measured pool covers the advertised window** on every prefill and decode node, read from the running engine — the check Cloudflare did not enforce. Probe: what is the pool size, and does it cover the full context length?
2. **Over-length requests fail visibly before any handoff** — a client-visible error, never admission in degraded form. Probe: what exactly happens to a request that exceeds available pool?
3. **Prefill and decode agree a transfer is complete** — transferred token counts verified against reserved lengths on both sides. Probe: how is completion agreed and checked?
4. **Page ownership is unambiguous across aborts and transfer races** — freed pages cleared or only overwritten, and a defined owner during races. Probe: who owns a page mid-transfer, and what clears it between tenants?
5. **Corruption detection runs and is confirmed by logs** — transfer checksums or cache canaries for the model in use. Probe: which checks run, and do the logs confirm requests are actually verified?

## Source map

Desk research: no exploit reproduction attempted. Root-cause mechanism rests on Cloudflare's disclosure alone. All figures transcribed from inline-linked sources; only a threshold-band comparison computed.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Incident + mechanism | Cloudflare incident disclosure, read in full 2026-11-30 | vendor disclosure | T1 | 2026-11-30 |
| Black-box characterisation (explicitly no root-cause inference) | Knostic analysis | independent | T2 | 2026-11-30 |
| Fixes (merge/release states time-sensitive) | SGLang PRs #36988, #38935, #38704 + v0.5.21 notes | read from file | T1 | 2026-11-30; recheck before citing |
| Disaggregated-prefill docs | vLLM EPD blog + docs | vendor-claimed | T1 | 2026-11-30 |

## What this means for your deployment

Ask those five questions of any pooled provider you use: pooled inference is safe only while pool sizing, admission logic, and handoff verification are all checked against each other — any one of the three failing silently returns someone else's data with a 200 status. The five conditions transfer across providers even where the exact questions differ, and on severity the evidence supports accidental cross-tenant exposure for any long-context tenant, not a demonstrated harvest campaign — a confidentiality failure whose blast radius is bounded by evidence, not by assumption. That holds for the SGLang disaggregated path documented here; it does not extend to other providers or to EPD. What would change it: an independent reproduction or audit of the patched path, a verified account of another provider's pooling admission logic, or evidence — currently absent — about EPD's behaviour on rejected requests.
