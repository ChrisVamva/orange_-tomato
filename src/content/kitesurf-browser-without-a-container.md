---
title: Kitesurf Is 10× Lighter and 3× Slower — What an Agent's Browser Should Cost, and What It Costs to Wait
slug: kitesurf-browser-without-a-container
excerpt: Kitesurf uses 10× less memory per page and takes 3× longer to render. We audit the vendor tables, the WPT score, and which meter your invoice actually uses.
seoTitle: Kitesurf vs Browser Run: Cost per Agent Render | Orange Tomato
seoDescription: Kitesurf is 10× lighter and 3× slower than Browser Run. We decompose the WPT score and show which billing meter your agent renders actually hit.
date: 2026-12-05
status: final — Gate 2 approved 2026-12-05 (Chris, chat: "I approve"); exact-output approvals recorded in visual-handoff.md
format: Claim-Led Feature / Deep Dive
pillar: [2, 3, 5]
source_dates: [2026-08-06, 2026-08-07, 2026-09-28, 2026-11-13, 2026-11-20, 2026-11-28, 2026-12-04, 2026-12-05]
---

# Kitesurf Is 10× Lighter and 3× Slower — What an Agent's Browser Should Cost, and What It Costs to Wait

**Short version.** In Cloudflare's own benchmark of 5 December, Kitesurf renders a page with roughly a tenth of Chromium's memory and roughly three times its wall time — 1.89 seconds against 0.6. That memory saving is real, but Browser Run bills by the second, so today the slower browser costs more per render. Every figure below is vendor-reported and date-stamped; an editor's note after this section flags the one question the docs leave open.

![Orange Tomato holding a slim featherweight browser card with a DOM diagram; Miri points at it; a heavy fridge stands behind them.](/images/artwork/kitesurf-browser-without-a-container-lead.webp)

*For builders running fleets of AI agents, the browser is not a window. It is a budget line. Cloudflare rebuilt the browser as Workers to cut that budget. The benchmark tables show it did — and the invoice, today, reads the other way.*

## The screenshot your agent is waiting for

On 5 December, the public benchmark for Kitesurf — Cloudflare's experimental browser engine built for AI agents — showed a Guardian page taking **11.0 seconds to render in Kitesurf, 1.18 seconds in Browser Run, 1.28 seconds in cold Chrome**.[^10] On the same run, Hacker News took Kitesurf **559 ms** and Browser Run **570 ms.** Same engine, same day: the network speed of light on a light page, a dead stop on a heavy one.

That spread — not a headline average — is the story. Kitesurf is a real browser: it parses HTML, applies CSS, runs page JavaScript, takes screenshots, and returns a PDF, without a Chromium process or a container behind it.[^11] The launch pitch for AI agents is bluntness itself: agents do not care about tabs, themes, or extensions; they care about tokens, context windows, scalability, performance, and cost.[^4] A browser that sheds the human furniture should scale inside a cloud whose unit is the Worker, not the VM.

This piece audits the claim the way our readers should before they bet a fleet on it. The promise is **less CPU and memory** where fleets actually burn money. The catch, in the vendor's own tables, is **slower wall time.** And the invoice — today — is calculated on wall time. Which fact matters more depends on a meter almost nobody puts in their screenshot comparisons.

## What "a browser without a container" actually means

Kitesurf runs entirely on Cloudflare Workers. It fetches a page, runs its JavaScript, lays it out, and paints it, speaking the Chrome DevTools Protocol so existing Puppeteer, Playwright, and MCP clients (chrome-devtools-mcp) work unchanged.[^11] There is no Chromium behind it. Self-deployment runs Dynamic Workers, which isolates each page in its own Worker — the reason a Workers Paid plan is required for self-hosting (Dynamic Workers is a Paid feature).[^11]

Inside, the architecture is three pieces:

- **Blitz** parses HTML, builds the DOM, lays out, and paints.
- **Stylo** (Servo's CSS engine, the same tech that lives inside Firefox) handles CSS.
- **Boa** runs JavaScript inside WebAssembly — but only as a last resort, when JavaScript cannot run in Dynamic Workers.[^3]

The most revealing detail is *why* Boa exists at all. **Workers does not support `eval()` at runtime** for security. Kitesurf could not spin up a second Dynamic Worker to handle `eval()`, because that isolate would not share `globalThis` — the page's globals. So it embeds a full JavaScript engine (Boa, written in Rust) on top of the Workers runtime. Cloudflare's candid summary of the tradeoff — "we are basically executing a runtime on top of a runtime" — is the best piece of evidence in the launch post.[^14] The plan, per the ecosystem summary of the launch, is to drop Boa once native `eval` lands in Workers. A browser engine living inside a sandbox that forbids one of JavaScript's oldest features, carrying a second engine to simulate it: that is exactly the kind of honest engineering admission that should make you trust a spec and question a benchmark.

From September, Kitesurf added **WebMCP support** — sites can expose functions (`searchFlights()`, `navigate-to`) to agents instead of making them click pixels.[^2] That is the design goal made explicit: the web as an API surface, not a screen.

---

## The scores: what 90.5% means, and what it doesn't

Kitesurf is judged, publicly and continuously, by the **Web Platform Tests (WPT)** — the shared standards suite every browser must pass. The summary panel as of **4 December 2026, 21:41 UTC** reads:

- **Subtests passing: 90.5%** (1,574,685 / 1,739,334)
- **Test files passing: 76.5%** (9,067 / 11,852)
- **Skipped: 61,239 files** (61,208 not enrolled, 31 SKIP)
- **Change: ±0 subtests since the previous run**[^9]

Read the two percentages together and an honest story forms. **The 90.5% is dominated by one folder.** `encoding/` alone contributes 1,139,905 passing subtests at 100% — **72% of every passing subtest in the total**. The `fetch/`, `dom/`, and `css/` folders carry the rest. Anyone quoting "90.5%" as browser fidelity is quoting a weighted average whose biggest weight is character encodings, not the everyday web.

Here's the file-level reality behind a couple of weak folders (spot-checked 2026-12-05):

- **`wasm/` — 26.9% subtests, 11.5% files (41/357).** Deep hole: `core/` 26.7%, `serialization/` 0/5, `webapi/` 41.2%. Pages that lean on WebAssembly will hit it first.
- **`fetch/` — 74.7% subtests, 48.7% files (96/197).** `api/` at 80.3%, `content-type/` at 36.4%, **18 timeouts.** Timeouts are a cost line as well as a correctness line — a hung fetch in a render loop is both an error and wall time you pay for.

And the skipped set — **61,239 files never enrolled** — deserves a footnote in any article that quotes passing percentages. An engine that only enrolls the tests it passes would look better than one that enrolls everything, and Kitesurf's run does not. The skipped folders should be named, not hidden.

Cloudflare, to its credit, attaches the right caveat: *"WPT measures conformance to web standards, not a browser's ability to render and interact with every real-world website."*[^4] The standard says Kitesurf speaks the web's language. The site-compatibility question is a different one, and it's harder.

**Evidence classification:** WPT result set — vendor-run but publicly re-inspectable; counts and folder breakdowns are checkable at `kitesurf.dev/wpt`. Do not cite the April launch-era snapshot ("215,000+ subtests") against the December run (1.57M) as % growth; the enrolled corpus changed underneath the count.

---

## The benchmarks: two generations, not one number

There are two benchmark generations in the wild, and they must not be mixed.

### Generation 1 — August 2026 (14 URLs, Chromium *warm pool*)

From the August launch docs, still current on the Browser Run Kitesurf page as of its 2026-11-13 modification:[^4]

| | Kitesurf | Chromium (warm pool) | Relative |
|---|---|---|---|
| CPU — screenshot | 380 ms | 1,173 ms | **3.1× less** |
| CPU — HTML extraction | 229 ms | 877 ms | **3.8× less** |
| Memory — screenshot | 57.8 MiB | 271.0 MiB | **4.7× less** |
| Memory — HTML extraction | 39.4 MiB | 273.7 MiB | **7.0× less** |
| Wall time — screenshot | 1,148 ms | 637 ms | **1.8× slower** |
| Wall time — HTML extraction | 820 ms | 472 ms | **1.7× slower** |

The baseline is a warm Chromium pool — the *harder* comparison for Kitesurf — and the corpus is 14 disclosed URLs. Small and honest, but it is a claim about those 14 pages, not the web.

### Generation 2 — December 2026 (38 pages, Browser Run + cold Chrome)

Run 2026-12-05 02:38 UTC,[^10] median of 5 runs, median across 38 pages. Reading the toggle order (`Screenshot` first, `HTML` second) the current medians are:

- **Wall time: 1.89 s / 1.37 s** — vs. Browser Run **602 / 446 ms**, cold Chrome **1.09 / 968 ms.** About 3× slower than Browser Run, ~1.5–1.7× slower than cold Chrome.
- **CPU time: 628 / 357 ms** — vs. 906 / 715 ms (Browser Run), 889 / 721 ms (Chrome). ~30–50% less CPU.
- **Memory: 52 / 35 MiB** — vs. 511 / 505 MiB (Browser Run), 332 / 316 MiB (Chrome). **~6–10× less memory.**

The mean is a comforting number. The median across a mixed corpus already hides a tail, and the per-page table shows it plainly:

- **Guardian:** 11.0 s (Kitesurf) vs. 1.18 s (Browser Run), p95/p99 11.0 s flat.
- **mautic blog:** 10.3–11.1 s vs. ~3 s.
- **RTP Notícias:** 10.3 s vs. 2.03 s.
- **Cloudflare Blog itself:** 4.39 s vs. 749 ms.
- **Counter-case, Hacker News:** 559 ms ≈ 570 ms — light pages are competitive.

Cloudflare's own reading is direct: Chromium wins the stopwatch because *"a JIT that has already seen this page always beats a cold software renderer."*[^4] Most of the gap is rasterization and image encoding, not parsing.

**The synthesis is a trade, not a trophy:**
- Memory per page collapses by an order of magnitude — that is fleet density. At 35 MiB, a memory-bound host holds ~7–10× the concurrent extraction sessions of Chromium at 316–511 MiB. For fleets that read thousands of pages per run, that is the argument.
- Wall time stretches by ~2–3× — that is agent-loop latency. Ten agentic screenshots become 19 seconds instead of 7. The agent's reasoning token budget sits idle while the browser paints.
- Whether the trade is a *saving* depends entirely on the meter. And the meter is the next section.

---

## The invoice: where the efficiency win goes today

Kitesurf is in **beta and free behind per-account limits** — that is the live copy as of 2026-11-13, unchanged from the 6 August changelog.[^8][^4] Beta pricing is a fair moment to ask the question that will matter at launch: *when Kitesurf is paid, what do you pay for — CPU or wall time?*

Today's two meters answer differently.

### The Browser Run meter (wall time)

From Browser Run Pricing (modified 2026-11-20):[^5]

- **Paid:** 10 browser hours included per month, then **$0.09/h**. Concurrency: 10 included, then **$2.00 per concurrent browser** (sessions only).
- **Free:** 10 minutes per day, 3 concurrent browsers.[^6]
- Billing: accumulated daily in seconds, rounded to the nearest hour monthly.

On this meter, **the slower browser bills more.** At Kitesurf's December medians (1.89 s wall per screenshot), 20,000 screenshots ≈ 11 hours → about **$0.09 marginal** beyond the included 10 h. At Chromium-in-Browser-Run medians (602 ms), 20,000 screenshots ≈ 3.3 hours — *inside the free allowance*. The CPU and memory savings accrue to Cloudflare's infrastructure density, not to the customer's line item. Wall-time billing is why Kitesurf can be free in beta: the slow renderer spends the customer's clock, not ours.

### The self-deploy meter (CPU time)

When you run Kitesurf yourself on Dynamic Workers (Apache 2.0, Paid plan required), you pay Workers' meter instead:[^7]

- Dynamic Workers: 1,000 unique DWs/day included, then **$0.002/DW/day** (stable ID required; `.load(code)` re-created per invocation bills per invocation).
- Requests: $0.30/M over 10M. CPU: **$0.02/M CPU-ms** over 30M ms (Dynamic Workers bill startup *and* execution CPU time).

At 628 ms CPU per screenshot, **CPU alone is ~$0.0126 per 1,000 renders** — orders of magnitude cheaper per page than a wall-time meter implies. The catch is everything else: you now own the engine, the Dynamic Worker creations, the WPT debt, and the compatibility tickets. The "free" Browser Run route sells you convenience at the price of wall time. The self-deploy route sells you cheap CPU at the price of ownership.

**⚠️ Editor's note — the Kitesurf price that doesn't exist yet.** The Browser Run pricing page states Kitesurf runs "follow Kitesurf pricing instead"[^5] — but no separate Kitesurf price table exists anywhere in the current docs, and the Kitesurf docs still say *free in beta behind per-account limits.*[^4] We report both statements and name the gap. There is no published post-beta Kitesurf price to quote — and until there is, the meter question stays open.

---

## The rough edges the vendor does not hide

Three constraints belong in any operator's checklist, all from the vendor's own pages and tracker:

1. **Stateless means stateless.** No long-running authenticated sessions, no video, no WebGL, no real-TLS-fingerprint bot challenges.[^4] Cloudflare's answer is always the same: fall back to Browser Run's Chromium. The stateful-session work (session store, Durable Object facets) is tracked in open issues #186, #200–#204 — a roadmap, not a feature.
2. **Fingerprintable by design.** Issue #159 (2026-11-17): local development sends `CF-Worker: kitesurf-local.example.com` on every outbound request; sites blocking "example.com" (e.g. webkit.org) return **403**. The engine's origin leaks its identity — a site that fingerprints browsers will fingerprint this one, and you cannot pretend otherwise.[^12]
3. **Local isn't sandboxed.** The README warns, in a block quote, that workerd — the open-source Workers runtime Kitesurf runs on locally — *"is not a hardened sandbox."* Do not open untrusted sites to a local instance.[^11]

The failure modes are enumerable in the issue tracker (61 open issues, mostly queued compat work rather than user-reported breakage). The SVG-icon-blank-after-CJK-text issue (#263) is a data-node failure worth knowing: font pipeline vs. resource lookup ordering. These are engineering tickets, not disqualifications — but they are the difference between a demo and a deployment.

---

## The rule

Kitesurf is a genuine architectural bet: that agents deserve their own browser rather than a borrowed one, and that the web's next API surface is functions (WebMCP) instead of pixels. The benchmarks support the core trade:

- **Memory:** ~10× lighter, which is fleet density in disguise — the *story*.
- **Time:** ~3× slower on the median, 4–10× worse on the heavy tail, competitive on light pages — the *cost*.
- **Fidelity:** ~76% of WPT files, wasm at 11% of files — the *limit*, where pages that need the missing corners quietly break.

So:

- **Page-reading / extraction / screenshot bursts on the public, light web → Kitesurf**, inside Browser Run (free beta) or self-deployed (Paid, CPU-metered). The memory density is the reason.
- **Heavy pages, fidelity-critical results, or anything with a login → Browser Run (Chromium).** Its wall-time speed and full standards coverage are what you're paying for, and its meter rewards them.
- **Do not assume a screenshot is a render.** At 76.5% file coverage, the missing corners fail independently from the paint path — check the site in the playground (`kitesurf.dev`, any URL, DevTools + Memory panel) before moving a workflow over.
- **Watch the meter change.** The day Cloudflare publishes post-beta Kitesurf pricing — and whether it lands on CPU time or wall time — decides whether this engine is a *cost story* or an *infrastructure-density story*. Today, the evidence only supports the second.

*Every figure in this piece is vendor-reported unless marked third-party. WPT and benchmark runs are public and re-checkable at kitesurf.dev/wpt and kitesurf.dev/benchmarks. Numbers drift — we checked 4–5 December 2026.*

---

## Sources

[^1]: Cloudflare Blog, "Introducing Kitesurf," 2026-08-06. https://blog.cloudflare.com/kitesurf/
[^2]: Cloudflare Blog, "The road to the agentic browser: A Kitesurf update," 2026-09-28. https://blog.cloudflare.com/kitesurf-update/
[^3]: Cloudflare Blog, "Kitesurf is now open source," 2026-11-13. https://blog.cloudflare.com/kitesurf-open-source/
[^4]: Developers docs, "Kitesurf," modified 2026-11-13. https://developers.cloudflare.com/browser-run/kitesurf/
[^5]: Browser Run Pricing, modified 2026-11-20. https://developers.cloudflare.com/browser-run/pricing/
[^6]: Browser Run Limits, modified 2026-11-28. https://developers.cloudflare.com/browser-run/limits/
[^7]: Dynamic Workers Pricing, modified 2026-06-11. https://developers.cloudflare.com/dynamic-workers/pricing/
[^8]: Changelog, "Introducing Kitesurf, an agent-first browser on Browser Run," 2026-08-06. https://developers.cloudflare.com/changelog/post/2026-08-06-kitesurf/
[^9]: kitesurf.dev/wpt — run 2026-12-04 21:41 UTC. https://kitesurf.dev/wpt
[^10]: kitesurf.dev/benchmarks — run 2026-12-05 02:38 UTC. https://kitesurf.dev/benchmarks
[^11]: GitHub: cloudflare/kitesurf — checked 2026-12-05. https://github.com/cloudflare/kitesurf
[^12]: Open issue #159 (2026-11-17). https://github.com/cloudflare/kitesurf/issues/159
[^13]: Open issue #263 (2026-11-28). https://github.com/cloudflare/kitesurf/issues/263
[^14]: NerdLevelTech, "Cloudflare Kitesurf: The Agent-First Browser," 2026-08-20 — third-party synthesis; cross-check against [1]/[4] before quoting numbers. https://nerdleveltech.com/cloudflare-kitesurf-agent-first-browser
