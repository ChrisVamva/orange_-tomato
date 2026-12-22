# Kimi K3.2 Flash: 45M Tokens a Task

**Short version.** Kimi K3.2 Flash was released on December 21, 2026, and scores 43 on Artificial Analysis's Intelligence Index (median 37). It is also, by AA's measurement, among the most verbose models in its table: 45.4M input tokens and 277k output tokens per Index task, verbosity ranked #106 of 110 (4 of 4 verbosity units, the most-verbose end of AA's table), with reasoning on at default-max effort and a 1M-token context window. Moonshot lists the model at $0.30 input / $1.20 output per MTok with $0.006 cached input, but states it "isn't available on the Kimi API Platform yet" (contact sales), so AA's speed and cost-per-task remain Unknown.

![Infographic: AA measured Index 43 (median 37) with verbosity rank 106 of 110, 45.4M input tokens and 277k output tokens per task at 1M context and max effort, beside Moonshot list prices per MTok (input $0.30, output $1.20, cached input $0.006, 5m writes $0.30, 1h writes $0.60), a note that the model is not on the API yet and AA cost per task is Unknown, and a strip bounding write-excluded input from $0.27 all-hit to about $13.62 all-fresh.](/images/artwork/kimi-k3-2-flash-verbosity-lead.webp)

"Flash" is a promise about speed and thrift. Artificial Analysis measured the volume half on release day, not the cost, which it publishes as Unknown, and the volume number is 45.4 million input tokens per Intelligence Index task. That figure deserves a slow read before any price discussion, because at Moonshot's own list prices the write-excluded input subtotal for one AA task spans $0.27 (every token cache-hit) to $13.62 (every token fresh), a 50× spread set by a cache hit/write split neither AA nor Moonshot publishes, with cache writes billed on top. This article does the arithmetic in the open and refuses to pick a point inside the bounds.

## What AA measured

The release date and the headline score come from AA's model page: released December 21, 2026, created by Kimi, proprietary, scoring 43 on the Artificial Analysis Intelligence Index v5.1 (a nine-evaluation composite), above the median of 37 across models of any price. Technical specifications on the same page: reasoning yes with default effort max, text and image input, text output, 1M-token context window, which Moonshot's docs pin at 1,048,576 tokens for all K3 series models.

| Metric (AA Intelligence Index) | Kimi K3.2 Flash | Reference |
|---|---|---|
| Intelligence Index v5.1 | 43 | Median 37; rank display #43/110 |
| Input tokens per task | 45.4M | Verbosity rank #106/110 |
| Output tokens per task | 277k | Median 79.7k |
| Output/input ratio | 0.609% | AA summary |
| Default reasoning effort | max | AA specs |

Context matters for reading the verbosity rows. These are per-task aggregates from AA's Intelligence Index tasks run at the model's default-max effort, not per-request averages from production traffic. How the 45.4M accumulates inside those tasks (repeated reads, retries, reasoning traces) is not detailed in AA's published excerpt, so treat any single mechanism as hypothesis, not measurement. The 45.4M figure is therefore best read as "what this model consumed, under AA's default-max settings, to finish AA's tasks," the configuration AA measured, not a promise about what any buyer's own harness will reproduce, and not yet purchasable self-serve in any case.

> **The number: 45.4M.** Input tokens per Intelligence Index task, AA-measured. **What it means:** token volume, not the Index score, is the binding constraint on this model's task economics; at list prices the same task's input bounds from $0.27 (every input token cache-hit) to $13.62 (every token fresh), before cache-write charges and plus roughly $0.33 of output. **What it doesn't mean:** it is not a production-traffic average, and AA publishes cost per task as Unknown because there is no public API to price against. **Takeaways:** (1) model your prefix-cache hit rate before quoting any per-task price for this model; (2) default-max effort is a verbosity decision, not a neutral setting; (3) "Flash" savings live or die in the cache column.

## Not on the API yet

The availability facts are unusually easy to pin because both AA and Moonshot state the same absence. AA's comparison charts carry the note "No publicly available API" for this model, with time-per-task and cost-per-task both Unknown/N/A. Moonshot's pricing page says, in full: "`kimi-k3.2-flash` isn't available on the Kimi API Platform yet. Please contact sales for access". No K3.2 Flash entry appears in the fetched model list either. Released, measured, priced on paper, and not purchasable through the self-serve API: that combination is the launch as it stands on 2026-12-22.

Batch pricing does not rescue the gap. Moonshot lists batch inference for kimi-k3.1-pro and kimi-k3 at 60%, but K3.2 Flash is not among the models listed for batch. Sales conversations may of course produce terms; none are published in the materials read for this article.

## The caching math

Moonshot's published list for `kimi-k3.2-flash`, per MTok (1,000,000 tokens), taxes excluded, with columns pinned from the docs' own table headers:

| Input | Output | Cached input | 5m cache writes | 1h cache writes |
|---|---|---|---|---|
| $0.30 | $1.20 | $0.006 | $0.30 | $0.60 |

Against its sibling kimi-k3.1-pro ($2.00 / $10.00 / $0.20 / $2.00 / $4.00), Flash lists at 15% of the input price and 12% of the output price. On headline rates it is by far the cheaper K3. The catch is in the mechanics Moonshot itself documents: context-caching billing is automatically enabled for repeated prefixes at a 5-minute default TTL, cached input is billed at the cache-hit price only and each hit refreshes the entry's TTL, and cache writes are billed separately by TTL tier. For this model the 5-minute write rate ($0.30/MTok) equals the fresh-input rate, so cache economics hinge on hits-per-write: a prefix read many times within its refreshed TTL amortises one write across many $0.006 reads; a prefix written once and read once costs write plus hit, which can exceed never caching at all under some patterns.

Now apply AA's volumes, labelled as arithmetic on published pins, not as anyone's bill:

- Output: 277k tokens per task × $1.20/MTok ≈ **$0.33 per task** in output tokens alone.
- Input, all cache-hit: 45.4 MTok × $0.006/MTok ≈ **$0.27 per task**.
- Input, all fresh, writes excluded: 45.4 MTok × $0.30/MTok = **≈$13.62 per task**; any prefixes actually cached on the way add write charges on top of the hit price for their re-reads, and a write-once-read-once prefix costs more than never caching ($0.30 write + $0.006 hit per MTok).

The write-excluded subtotal sits inside that range at a position determined by AA's unreported hit/write split, and the realised bill can also sit above it once write volume on cold paths is added, which is why AA correctly publishes cost per task as Unknown rather than estimating it. Note what the spread does to the marketing word: at the cached extreme, Flash-as-measured is a $0.27-per-task model on write-excluded input alone; at the fresh extreme its write-excluded input subtotal is ≈$13.62 per task, fifty times the all-hit subtotal for identical tokens, before any write charges. Between those poles sits the only honest sentence available today: **the cache decides**.

## Judgment

In our judgment, Kimi K3.2 Flash is a verbosity story wearing a speed story's name. An Index score of 43 is respectable and unremarkable; 45.4M input tokens a task at default-max effort is the number that will decide whether anyone's finance team tolerates the model, and today neither AA nor Moonshot publishes the split that prices it. The $0.006 cached-input rate is genuinely aggressive (50× below fresh input), and for workloads with stable, repeatedly-read prefixes that is a real economic advantage. For cold-prefix or high-churn workloads it is a list price attached to a model you cannot yet buy self-serve.

What would change this judgment upward: public API availability with AA-measured speed and cost per task, disclosure of AA's cache hit/write split for the measured runs, and effort-sensitivity data (what lower reasoning effort does to both the 43 and the 45.4M). What would change it downward: sales-only access hardening into a long gate, or measured production hit rates showing the cache rarely fires. Until then, treat "Flash" as a cache configuration, not a model property, and model your hit rate before you model anything else.

## Sources and method

I read Artificial Analysis's Kimi K3.2 Flash model page and Moonshot's Kimi API Platform pricing documentation (including its cache-billing mechanics) on 22 December 2026. Intelligence, verbosity, and specification figures are AA's measurements from its Intelligence Index harness at the model's default-max reasoning effort; they are not production-traffic averages. List prices are Moonshot's published per-MTok rates, taxes excluded. The dollar bounds in this article are arithmetic on those published pins (45.4M input tokens = 45.4 MTok), labelled as bounds on a write-excluded subtotal: AA publishes no cache hit/write split and lists cost per task as Unknown, and no public API existed to price against at fetch. No Moonshot launch post was read for this audit, and no access was used or sought.
