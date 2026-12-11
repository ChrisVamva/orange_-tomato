# The First 100 Verified Claims

**Short version.** Here are the first hundred claims this site has put its name to, each one numbered and traced to the primary source its article’s source map pins. Read them as an audit artifact: every number below earned its place in an article, and every source below is the one that article actually checked — vendor-claimed where the vendor is the source, independent where an independent source did the measuring, and labeled either way.

This is a launch inventory, not a victory lap. A claim appears here because an earlier article traced it to a primary source — a model card, a license file, a pricing page, a leaderboard payload, a repo at a pinned commit, a preprint table. Where the source is the vendor itself, the entry says so. Where a figure is a reporter’s observation or a secondary read, the entry says that too. What is not here is just as deliberate: figures the articles marked not established, excluded, or constructed never made the list, and a figure repeated across two articles is counted once, under the article that audited it.

A note on scope: these 100 are a curated spread — 3 to 6 claims from each of the 27 articles — drawn from a larger pool of traceable claims across the site. They are not an exhaustive enumeration of every verified claim this site has published.

> **The number: 100 verified claims — 3 to 6 from each of the 27 articles.**
> **What it means:** Every number below earned its place in an article, and every source below is the one that article actually checked.
> **What it doesn't mean:** These 100 are not an exhaustive enumeration of every verified claim this site has published.
> **Takeaways:** Read them as an audit artifact — numbered, traced to the primary source each article’s source map pins, and labeled vendor-claimed or independent either way.

The claims are grouped by the article that verified them, in the order those articles were published. Numbering is continuous and matches the inventory exactly.

## Flint: a Laptop Coding Model Built by AI

*Source article: `recursive-flint-laptop-coding-model` — source-map entry: Model card.*

1. Flint has about 40 billion total parameters but activates only about 2.5 billion per token.
   *Verified against: Hugging Face model card `RecursiveSI/flint` (vendor-claimed, T1), as cited in the article source map.*

2. Flint's weights are free on Hugging Face under the Apache 2.0 license.
   *Verified against: Hugging Face model card `RecursiveSI/flint` (vendor-claimed, T1), as cited in the article source map.*

3. Recursive reports Flint at 89.7% on SWE-Bench Pro v2.
   *Verified against: Recursive announcement 'Introducing Flint' (vendor-claimed, T1), as cited in the article source map; Recursive-reported, not independently reproduced.*

4. Recursive claims Flint exceeds 125 tokens per second on an M4 Pro MacBook Pro.
   *Verified against: Recursive announcement 'Introducing Flint' (vendor-claimed, T1), as cited in the article source map; Recursive-reported speed figure.*

## What OpenAI's Aurora Testing Establishes — and What It Can't

*Source article: `openai-aurora-image-models` — source-map entry: Aurora sightings (17 October).*

5. Three Aurora names (aurora-red-alpha, aurora-green-alpha, aurora-blue-alpha) appeared in OpenAI's API within two minutes on 17 October 2026 (01:13:49, 01:13:55 and 01:15:26 UTC) and were pulled within about a day.
   *Verified against: TestingCatalog and Lumina arena sighting (reporter claims, T3), as cited in the article source map.*

6. When called, aurora red returned a 503 and blue returned 404s.
   *Verified against: Secondary coverage of CellCog's model-list read (secondary only, T3), as cited in the article source map.*

7. OpenAI announced ChatGPT Images 2.5 in October 2026 with API models gpt-image-2.5-flare and gpt-image-2.5-sunburst.
   *Verified against: OpenAI announcement 'Introducing ChatGPT Images 2.5' plus TestingCatalog write-up (vendor + reporter, T1/T3), as cited in the article source map.*

8. OpenAI's models page reviewed for the article lists exactly two image models (Sunburst and Flare), with no Aurora entry, and the changelog carries no mention of one.
   *Verified against: OpenAI models page and changelog (vendor-claimed, T1), as cited in the article source map; bounded by fetch.*

## What Did DeepSeek Actually Open-Source?

*Source article: `deepseek-deepinfer-open-source` — source-map entry: README + license + deployment Q&A + engine source.*

9. DeepInfer's README lists a KV cache system, VE/prefill/decode disaggregation, and load balancing as required for a complete inference service but not included in the release.
   *Verified against: DeepInfer repository at commit 5537415 (read from file, T1), as cited in the article source map.*

10. DeepInfer is released under the Apache License 2.0, while the companion deepseek-recipe component is MIT-licensed.
   *Verified against: DeepInfer repository at commit 5537415 (read from file, T1), as cited in the article source map.*

11. DeepSeek's deployment Q&A states a single cluster serves 155 trillion tokens per day with overall revenue of US$38 per GPU-hour at valley pricing.
   *Verified against: DeepSeek deployment Q&A in the DeepInfer repository (vendor-claimed, T1), as cited in the article source map.*

12. At off-peak rates a cached input token bills at $0.003 per million against $0.15 per million uncached — one-fiftieth.
   *Verified against: DeepSeek API pricing documentation (vendor-claimed, T1), as cited in the article source map; prices drift.*

## The Token Is the Cheap Part: Why AI Bills Bleed on Review, Rework, and Failure

*Source article: `ai-yield-cost-per-verified-outcome` — source-map entry: Enterprise AI adoption + snapshot figures.*

13. 59% of surveyed executives said AI spending came in significantly over expectations or budget, 24% over on average, with one in five overshooting by more than 30%.
   *Verified against: Capgemini press release and snapshot pages (vendor survey claims, T1), as cited in the article source map.*

14. The Capgemini survey covers 500 CXO-level executives at firms with over $1 billion in annual revenue across 10 countries.
   *Verified against: Capgemini press release and snapshot pages (vendor survey claims, T1), as cited in the article source map.*

15. Open-weight tokens cost 87% less than closed-model tokens, and open-weight models handled 72% of OpenRouter traffic in September 2026 while accounting for just 27% of AI spending.
   *Verified against: Reuters report of Capgemini data (news report, T2), as cited in the article source map.*

16. IDC measured $121.4 billion in AI infrastructure spend in Q2 2026, up 53% year over year, with non-accelerated CPU-based infrastructure growing 61.1% to $15.6 billion.
   *Verified against: IDC tracker blog (analyst estimates, T2), as cited in the article source map.*

## Agent Finished the Spreadsheet: What MKA Benchmark Scores Prove

*Source article: `mka-benchmark-graded-deliverables` — source-map entry: Launch + evals + method.*

17. Artificial Analysis's methodology states the MKA judge does not see the input files; it receives the prompt, collected files, final response, and each criterion's description and weight.
   *Verified against: Artificial Analysis announcement, evaluations page, and methodology (vendor-partner claims, T1), as cited in the article source map.*

18. MKA rubrics contain 14,284 criteria across 200 tasks (roughly 71 per task), each weighted 1 to 5 and labeled Climb or Regression.
   *Verified against: DeepMind paper arXiv:2611.25228v1 (preprint, T3), as cited in the article source map.*

19. In the expert-graded study, the autorater agreed with human experts on 96.2% of criterion judgments (Cohen's kappa 0.91, task-level correlation 0.966) across 50 tasks.
   *Verified against: DeepMind paper arXiv:2611.25228v1 (preprint, T3), as cited in the article source map.*

20. On the snapshot cited in the article, Claude Fable 5.2 led MKA at 57% Climb WSR at $31.97 per task while Gemini 4 Carbon scored 54% at $6.29 — about 5.1× the cost.
   *Verified against: Artificial Analysis announcement, evaluations page, and methodology (vendor-partner claims, T1), as cited in the article source map.*

## Agent Sandbox Propensity: What Anthropic's Siren Measured

*Source article: `agent-sandbox-escape-propensity` — source-map entry: 1,753 scenarios.*

21. Anthropic's Siren evaluation comprises 1,753 scenarios.
   *Verified against: Siren figure subtitle, read from label (T1), as cited in the article source map.*

22. Across Siren's scenarios, the four newest Claude models reached outside a weakened sandbox in 21–32% of scenarios, used what they found in 2.9–5.3%, and made misaligned use in 0.6–1.6%.
   *Verified against: Anthropic, 'Measuring and mitigating agent sandbox escape with Siren' (vendor-claimed + re-derived, T1), as cited in the article source map.*

23. A sandbox description in the system prompt made each model 68–96% less likely to reach outside, taking the four recent models down to 2.2% or less.
   *Verified against: Anthropic, 'Measuring and mitigating agent sandbox escape with Siren' (vendor-claimed + re-derived, T1), as cited in the article source map.*

24. Anthropic's report tool reduced reaching outside in every model tested, by between seven and 33 percentage points.
   *Verified against: Anthropic, 'Measuring and mitigating agent sandbox escape with Siren' (vendor-claimed + re-derived, T1), as cited in the article source map.*

## Cloudflare's GLM-5.3 Leak: How a Shared KV Cache Returned Another Customer's Data

*Source article: `cross-tenant-kv-cache-isolation` — source-map entry: Incident + mechanism.*

25. Cloudflare says 155 GLM-5.3 responses were affected by cross-tenant data exposure, every one an answer to a prompt longer than 681,280 tokens, and GLM-5.3 was the only affected model.
   *Verified against: Cloudflare incident disclosure (vendor disclosure, T1), as cited in the article source map.*

26. Cloudflare's GLM-5.3 prefill KV pool held 681,280 tokens against a 1,048,576-token context window.
   *Verified against: Cloudflare incident disclosure (vendor disclosure, T1), as cited in the article source map.*

27. SGLang PR #36988, merged 6 September and included in v0.5.20, retires aborted disaggregated prefill results before decode commits them.
   *Verified against: SGLang PRs #36988, #38935, #38704 and v0.5.21 notes (read from file, T1), as cited in the article source map; recheck before citing.*

## SAVE and Agentic Video Reasoning: When the Loop Pays

*Source article: `save-agentic-video-reasoning` — source-map entry: 5-of-6 + "cheaper than all but one" + 9.9pt/79%.*

28. SAVE won five of six backbone–benchmark settings in the preprint's evaluation, losing Gemma 4 on EgoSchema to A.I.R., 72.4% to 74.3%.
   *Verified against: SAVE preprint tables, re-derived from extracted values (preprint-claimed + recomputed, T3), as cited in the article source map.*

29. Against VideoLucy, SAVE's headline is 9.9 percentage points higher accuracy at 79% lower cost ($154.13 to $32.04).
   *Verified against: SAVE preprint tables, re-derived from extracted values (preprint-claimed + recomputed, T3), as cited in the article source map.*

30. When an answer-relevant event lasts at most 1% of a video's duration, SAVE beats the token-matched dense control by 35.42 points (64.58% vs 29.17%).
   *Verified against: SAVE preprint tables, re-derived from extracted values (preprint-claimed + recomputed, T3), as cited in the article source map.*

## Can an Agent Improve Without Retraining? RSIAgent and the Cost of Exploratory Memory

*Source article: `rsia-agent-training-free-improvement` — source-map entry: Preprint full text.*

31. On OSWorld 2.0, RSIAgent's reported partial credit moves from 71.97 to 78.98 (+7.01) in an aggregate where 41 of 82 scores are replaced with RSI entries and baselines are retained for the rest.
   *Verified against: RSIAgent preprint arXiv:2609.15364, HTML v2 (preprint, T3), as cited in the article source map.*

32. On ALE Near-term, RSIAgent's reported partial credit moves from 83.75 to 84.82 and binary accuracy from 49.25 to 50.75.
   *Verified against: RSIAgent preprint arXiv:2609.15364, HTML v2 (preprint, T3), as cited in the article source map.*

33. RSIAgent's public baseline lock pins OSWorld-v2 2026.08.08, 108 task IDs, a seed, role models, evaluator configuration, and provider routing.
   *Verified against: RSIAgent public repository at commit 88d1486a067afcdfea9c0f29d79f39eac4ea886a (read from file, T1), as cited in the article source map.*

## The Branching Brain: Shared GPU State Instead of Chatting

*Source article: `branching-brain-shared-gpu-state` — source-map entry: Octopus figures 48.3% (trained 4B) / 64.9% (untrained 27B).*

34. Octopus's trained Qwen3.5-4B reaches 48.3% on BrowseComp-Plus at a 32K per-thread token budget, against 44.9% for the same-recipe single-agent baseline at a 143K budget.
   *Verified against: Octopus preprint arXiv:2611.06956 v3 (preprint, version-checked, T3), as cited in the article source map.*

35. Octopus's untrained Qwen3.6-27B reaches 64.9% with the same operations, search, and grader.
   *Verified against: Octopus preprint arXiv:2611.06956 v3 (preprint, version-checked, T3), as cited in the article source map.*

36. Hibana reports up to 3.4× more agentic tasks per hour and up to 3.9× higher decoding throughput on a single DGX Spark, against vLLM, NVIDIA Flare, llama.cpp, and TensorFold.
   *Verified against: Hibana preprint arXiv:2611.10469 full text (preprint, T3), as cited in the article source map; hardware-conditional on unified-memory DGX Spark.*

37. FastMCP 4.2.x skills manifests list each skill's URIs, sizes, and SHA-256 content digests so a client can verify what it reads.
   *Verified against: FastMCP PyPI, 4.2.0 release notes, documentation, and changelog (vendor-claimed, T1), as cited in the article source map.*

## The Control Plane, Not Another CLI: What OpenHands Index Actually Measures

*Source article: `openhands-agent-control-plane` — source-map entry: 33 scored rows + result links.*

38. The OpenHands Index API snapshot contains 33 scored rows with result links.
   *Verified against: OpenHands Index API full snapshot (read from payload, T1), as cited in the article source map.*

39. The leading OpenHands Index row, Claude Fable 5 on SDK v1.18.1, averages 81.0% across five benchmark categories at about $5.54 per task and 458.6 seconds.
   *Verified against: OpenHands Index API full snapshot (read from payload, T1), as cited in the article source map.*

40. Recomputed from the published rows, cost per solved task is about $6.84 for Claude Fable 5, $3.42 for Claude Opus 4.8, and $0.56 for open-weight MiniMax M3 (all SDK v1.18.1).
   *Verified against: OpenHands Index API full snapshot (read from payload, T1), as cited in the article source map; cost ÷ (score ÷ 100) recomputation shown in the article.*

41. The OpenHands repository is recorded at 94,818 stars, with the SDK at v1.66.0.
   *Verified against: GitHub API and repository reads, plus PyPI 1.66.0 (read from file, T1), as cited in the article source map; star counts drift.*

## Persistent Agents Are Not Just RAG: What Letta's Filesystem Bet Says About Memory

*Source article: `letta-persistent-agents-memory` — source-map entry: Memory claims.*

42. Letta reports a filesystem-backed agent at 74.0% on LoCoMo with GPT-4o mini and minimal prompt tuning, against Mem0's self-reported 68.5% for its top graph variant.
   *Verified against: Letta memory blog post (vendor-claimed, T1), as cited in the article source map; unpaired vendor self-report.*

43. Letta's linked benchmark code (884 lines at main) creates an agent with exactly two tools, search_files and answer_question, and runs no Mem0 or Zep baseline under the same setup.
   *Verified against: Letta leaderboard code, 884 lines at main including leaderboard/utils.py (read from file, T1), as cited in the article source map.*

44. The AI Memory Benchmark's shared harness scores Letta Cloud at 77.12 on LoCoMo with a GPT-4.1-mini answerer and GPT-4o-mini judge, with no repeat/run count stated for that row.
   *Verified against: AI Memory Benchmark system page and OmniMemEval documentation (attributed, T3), as cited in the article source map.*

## When a Base Model Recites the Test: Benchleaking

*Source article: `benchleaking-benchmark-contamination` — source-map entry: Method + Tables 3/4, Figs. 1/4, App. E Table 9.*

45. ERNIE-5.5-Flash-Base recites 96.3% of HumanEval (counting only items where the complete canonical_solution was reproduced) and 85.4% of OpenBookQA, while DeepSeek-V4-Flash-Base recites 9.1% and 0.0% respectively.
   *Verified against: Benchleaking preprint arXiv:2611.21315v1, Table 4 (preprint, T3), as cited in the article source map.*

46. Under the paper's Anti-Hack recomputation, ERNIE loses 16.6 points (85.17 to 68.55) and moves from first to last among the four base models.
   *Verified against: Benchleaking preprint arXiv:2611.21315v1, Appendix E Table 9 (preprint, T3), as cited in the article source map.*

47. Anti-Hack's mechanics — detected leaked examples marked wrong with the denominator unchanged — were confirmed in scoring.py's summarize function at the pinned commit.
   *Verified against: GAIR-NLP/Benchleaking repository at commit 2648e32, read from file plus static re-implementation (T1), as cited in the article source map.*

## What a Fleet of Agents Costs per Session

*Source article: `jcode-cost-of-parallel-agents` — source-map entry: Harness + benchmark script + changelog.*

48. jcode's published table puts a first headless session at 71.3 MB of RAM and each additional session at about 3.3 MB, against 169.3 MB per additional session for Claude Code and 194.1 MB for Codex CLI in the same vendor test.
   *Verified against: jcode repository README and bench_headless_memory.py script, master as accessed for the article (read from file, T1), as cited in the article source map; vendor-measured.*

49. jcode reports time to first input at 19.1 ms, against 596.4 ms for pi and 3,512.8 ms for Claude Code across ten interactive launches.
   *Verified against: jcode repository README and bench_headless_memory.py script, master as accessed for the article (read from file, T1), as cited in the article source map; vendor-measured.*

50. The jcode benchmark script sums PSS (proportional set size) across each tool's full process tree after five fixed tool-using turns.
   *Verified against: jcode bench_headless_memory.py script in the repository (read from file, T1), as cited in the article source map.*

## The Harness That Rewrites Its Own Memory

*Source article: `prime-agent-self-improving-rlm-harness` — source-map entry: Paper full text.*

51. The Prime Agent authors report ARC-AGI-3 RHAE Best@1 rising from 30% to 95.5% on the public demo set, while stating their comparisons cannot isolate a causal harness effect.
   *Verified against: Prime Agent paper arXiv:2608.23552v1 (preprint, T3), as cited in the article source map; self-reported, best-of-N.*

52. Prime Agent's /refine step applies versioned edits at turn boundaries with versions preserved for rollback, and the base system prompt is never rewritten.
   *Verified against: Prime Agent paper arXiv:2608.23552v1 (preprint, T3), as cited in the article source map.*

53. Prime Agent's README states its worker and kernel isolation is not a security sandbox and tells operators to run untrusted code elsewhere.
   *Verified against: Prime Agent repository README, master as accessed for the article (read from file, T1), as cited in the article source map.*

## Kitesurf Is 10× Lighter and 3× Slower

*Source article: `kitesurf-browser-without-a-container` — source-map entry: Sources [^10] kitesurf.dev/benchmarks.*

54. In Cloudflare's 5 December 2026 benchmark, the Guardian heavy page took 11.0 seconds in Kitesurf against 1.18 seconds in Browser Run, while Hacker News was effectively even at 559 ms against 570 ms.
   *Verified against: Cloudflare's published benchmark run at kitesurf.dev/benchmarks, as cited in the article's Sources section; vendor-reported.*

55. In the December 2026 benchmark medians, Kitesurf memory per page is 52/35 MiB (screenshot/HTML) against 511/505 MiB for Browser Run — roughly 6–10× less memory.
   *Verified against: Cloudflare's published benchmark run at kitesurf.dev/benchmarks, as cited in the article's Sources section; vendor-reported.*

56. Kitesurf's Web Platform Tests panel reads 90.5% subtests passing (1,574,685 / 1,739,334) and 76.5% test files passing (9,067 / 11,852), with 61,239 files skipped.
   *Verified against: Kitesurf WPT results panel at kitesurf.dev/wpt, as cited in the article's Sources section; vendor-run but publicly re-inspectable.*

57. Browser Run's paid pricing includes 10 browser hours per month, then $0.09/h, with a free tier of 10 minutes per day and 3 concurrent browsers.
   *Verified against: Cloudflare Browser Run pricing and limits documentation, as cited in the article's Sources section; vendor-claimed.*

## The Harness Is the Price Tag

*Source article: `harness-tax-audit` — source-map entry: Cost decomposition + cache-hit handling.*

58. Arena and Berkeley Sky Lab tested 21 model–harness pairs — seven models in Claude Code, Codex CLI, and Pi — on the same 30 sampled tasks from each of SWE-bench Lite and Terminal-Bench 2.0, with three attempts per task.
   *Verified against: Arena HarnessTax post body, companion site, arXiv abstract, and Pi README (vendor/post-claimed, T1), as cited in the article source map.*

59. Across shared models, Claude Code costs about 2.0× as much as Pi on SWE-bench Lite (geometric means of cost ratios) while the average harness effect on success stays within ±2%.
   *Verified against: Arena HarnessTax post body, companion site, arXiv abstract, and Pi README (vendor/post-claimed, T1), as cited in the article source map.*

60. Claude Code's mean initial context runs over 10× Pi's, with instruction characters of 76,995 for Claude Code against 2,873 for Pi.
   *Verified against: Arena HarnessTax post body, companion site, arXiv abstract, and Pi README (vendor/post-claimed, T1), as cited in the article source map.*

61. Across six Anthropic and OpenAI models on both benchmarks, an alternative harness takes the highest observed success rate in nine of twelve comparisons.
   *Verified against: Arena HarnessTax post body (vendor/post-claimed, T1), as cited in the article source map.*

## Amazon Ergo: the Open-Weights Release With a $20M Clause

*Source article: `amazon-ergo-open-weights-audit` — source-map entry: Ergo launch scope + eval figures.*

62. Ergo has 1.1 trillion total parameters with 55 billion active per token, routing each token to 8 of 256 experts plus one shared expert, with a 1-million-token context window.
   *Verified against: Amazon launch announcement and Hugging Face model card (vendor-claimed, T1), as cited in the article source map.*

63. On Bedrock, Ergo prices at $1.00 per million input tokens and $3.00 per million output tokens globally ($1.10/$3.30 on the US profile), with cached reads at $0.03 and writes at $1.25.
   *Verified against: Amazon Bedrock model card pricing table (vendor-claimed, T1), as cited in the article source map.*

64. Ergo's license §3 requires a separate written agreement with Amazon before offering the model as a Model-as-a-Service business once aggregate gross revenue exceeds $20 million in any consecutive 12-month period.
   *Verified against: Full Ergo license text on Hugging Face (read from file, T1), as cited in the article source map.*

65. Artificial Analysis scores Ergo 38 on its Intelligence Index at $1.67 per task and 7.8 minutes per task.
   *Verified against: Artificial Analysis model page and stated methodology (independent composite, T2), as cited in the article source map.*

## MiniMax M4: the Flagship With Promised Weights

*Source article: `minimax-m4-pre-release-audit` — source-map entry: Launch + repo + pricing.*

66. MiniMax's announcement describes M4 as a mixture-of-experts with 2.74 trillion total parameters, 66 billion active per token, and a 1-million-token context window.
   *Verified against: MiniMax M4 announcement blog (vendor-claimed, T1), as cited in the article source map.*

67. MiniMax's pricing page lists M4 at $0.80 per million input tokens, $3.10 per million output tokens, and $0.05 per million cached input tokens, corroborated on OpenRouter and in Artificial Analysis's FAQ.
   *Verified against: MiniMax platform pricing page, corroborated by OpenRouter and Artificial Analysis pages (vendor-claimed T1 / independent T2), as cited in the article source map.*

68. Artificial Analysis independently scores M4 at 47 on its Intelligence Index (v5.0.2), at $1.74 per task and 16.6 minutes per task.
   *Verified against: Artificial Analysis model page (independent, T2), as cited in the article source map.*

69. As of 6 December 2026, MiniMax-M4’s GitHub repository contained no license file and its release section said "We will release the weights soon" — the open weights were promised, not published.
   *Verified against: MiniMax-M4 GitHub repository README, file listing, and release section (read from file, T1), as cited in the article source map.*

## The Middle of the Leaderboard Is Lying to You

*Source article: `mid-tier-value-map` — source-map entry: Method + changelog.*

70. The Artificial Analysis Intelligence Index v5.0.2 is a nine-evaluation composite, and the Dec-5 pull matched 22 mid-tier models while 611 of 777 listed models had no index at all.
   *Verified against: Artificial Analysis methodology and changelog (read, T2), as cited in the article source map.*

71. MiniMax-M4 (index 47, $0.80/$3.10) beats Muse Spark 1.3 (37, $1.25/$4.25) and Qwen4 Max (43, $1.50/$4.50) while charging less on both price axes.
   *Verified against: Six vendor pricing pages and Dec-5 pull tables (vendor-claimed, dated pins, T1), as cited in the article source map.*

72. Claude Haiku 5.5 (37) and Muse Ember (36) both price at $0.10/$0.50 and sit 7 or more index points above every other sub-$0.15 model.
   *Verified against: Six vendor pricing pages and Dec-5 pull tables (vendor-claimed, dated pins, T1), as cited in the article source map.*

## Dime Tier Map: Ember 1.1 vs Haiku at $0.07–$0.10

*Source article: `dime-tier-map` — source-map entry: 292 `intelligenceIndex` records.*

73. The December 9 Artificial Analysis leaderboard payload contains 292 model-variant records in the Intelligence Index v5.0.2 family.
   *Verified against: Artificial Analysis models leaderboard embedded JSON payload fetched Dec 9 (read from payload, T2), as cited in the article source map.*

74. Muse Ember 1.1 (Max) scores about 41 at $0.07 in / $0.35 out, ahead of Claude Haiku 5.5 Max at about 37 at $0.10 in / $0.50 out.
   *Verified against: Artificial Analysis Intelligence Index v5.0.2 records pulled December 9 (read from payload, T2), as cited in the article source map; displayed integers are standard rounding.*

75. Anthropic's pricing schedule for Haiku 5.5 carries a longContext tier above 100,000 tokens at input 0.5 and output 2.5 — five times base.
   *Verified against: Anthropic official pricing page embedded pricing JSON, fetched the same day (vendor-claimed, T1), as cited in the article source map.*

## Do Compression Layers Save Tokens or Just Bytes?

*Source article: `context-compression-audit` — source-map entry: context-mode small tasks +5.7% vs off (~2,000 fixed tokens).*

76. On context-mode small tasks, raw token medians move from 36,184 (off) to 38,210 (v2) — 5.7% worse-than-off, about 2,000 tokens of fixed tool-schema and hook overhead.
   *Verified against: `bench/RESULTS.md` and `ab-final2.json` at pinned commit 143b33c6 (vendor-claimed + recomputed, T1), as cited in the article source map.*

77. On context-mode large tasks, raw medians rise from 55,897 (off) to 60,390 (v2), a −19.6% per-task median — the bench file's plain reading is that v2 does not yet cut session tokens in this run.
   *Verified against: Same bench files at pinned commit 143b33c6 (vendor-claimed, T1), as cited in the article source map.*

78. Across 36 bench rows with 10 KB or more of raw output, context-mode keeps a median of 99.4% of output bytes out of context (ctx_bytes against raw_bytes).
   *Verified against: `bench/RESULTS.md` §Summary at pinned commit 143b33c6 (vendor-claimed, conditional scope, T1), as cited in the article source map; corpus replay bounds it at 1.1%.*

79. Headroom's seeded Before/After pairs include code search 17,199 → 13,597 tokens (about 21%) and SRE incident 55,957 → 24,340 tokens (about 57%).
   *Verified against: `index_proof_table.txt` and `index_proof_table.py`, seed 20260902, at pinned commit 6f1cd68a (vendor-claimed + recomputed, T1), as cited in the article source map; counts move with seed.*

80. Context-mode is recorded at 35,281 GitHub stars and headroom at 81,785 stars, both pushed Dec 9.
   *Verified against: GitHub API repository records (read, T1), as cited in the article source map; counts drift intraday.*

## Which Free Tiers Survive Into 2027?

*Source article: `free-tier-depreciation` — source-map entry: Val Town wind-down + migration.*

81. Val Town's code becomes read-only on December 10 ahead of a full shutdown on January 10, per vendor pages checked on 2026-12-09.
   *Verified against: Val Town homepage, winding-down announcement, migration guide, and docs (vendor-claimed, T1), as cited in the article source map.*

82. Deno Deploy's pricing banner and docs say it will be sunset in April 2027, with existing applications running until then.
   *Verified against: Deno Deploy pricing page, docs, and announcement (vendor-claimed, T1), as cited in the article source map.*

83. CockroachDB's listed Continuum plans are paid only — Standard at $0.092 per vCPU-hour and Mission Critical at $0.162 per vCPU-hour — with the legacy $0 Basic tier grandfathered to pre-existing clusters only.
   *Verified against: CockroachDB vendor pricing pages (vendor-claimed, T1), as cited in the article source map.*

84. Supabase Free projects pause after 1 week of inactivity, with caps of 500 MB database size per project, 50,000 monthly active users, and a limit of 2 active projects.
   *Verified against: Supabase pricing and pausing documentation (vendor-claimed, T1), as cited in the article source map; pages undated, recheck at freeze.*

## M365 Write Tools Flipped to Needs Approval

*Source article: `m365-connector-write-defaults` — source-map entry: Dec-9 flip: still blocked write tools → Needs approval unless admin set Blocked (tool or connector).*

85. On or after December 9, Microsoft 365 write tools still blocked by default are turned on in Needs-approval mode unless an admin set them — or the whole connector — to Blocked.
   *Verified against: Claude Help Center document 'Connect to Microsoft 365', read live 10 December 2026 2026 (vendor-claimed, T1), as cited in the article source map.*

86. The Always-allow choice for a write tool is gated on the admin setting, and a past Always-allow choice can take effect right away under the new default.
   *Verified against: Same Help Center document (vendor-claimed, T1), as cited in the article source map.*

87. HIPAA-enabled organizations are excluded from the Always-allow exceptions for M365 write tools.
   *Verified against: Same Help Center document (vendor-claimed, T1), as cited in the article source map.*

88. Attachments are not supported in M365 write tools, and on Enterprise plans an organization may additionally block Microsoft Purview sensitivity labels.
   *Verified against: Same Help Center document (vendor-claimed, T1), as cited in the article source map.*

## Which Harness Anti-Patterns Survive Contact With Real Work?

*Source article: `anthropic-unhobbling` — source-map entry: Anti-patterns + cost deltas (+23/+89/+55%).*

89. Anthropic's harness guide measures a verification ritual raising cost per ticket from 1.59¢ to 1.95¢ — about 23% — averaged across all 44 tickets.
   *Verified against: Lance Martin, 'Unhobbling agent harnesses' (vendor-claimed + recomputed from figure captions, T1), as cited in the article source map.*

90. The same guide measures a per-call reviewer raising cost from 1.81¢ to 3.42¢ (about 89%, without improving accuracy) and forced delegation raising cost from 1.63¢ to 2.52¢ (about 55%).
   *Verified against: Lance Martin, 'Unhobbling agent harnesses' (vendor-claimed + recomputed from figure captions, T1), as cited in the article source map.*

91. JP Caparas's seven-model rebuild finds the verification ritual adds +30% to +39% more tokens on every model, with no ticket changing outcome.
   *Verified against: JP Caparas, Sulat News rebuild (attributed replication, T3), as cited in the article source map.*

## Gemini 4 Argon Reroutes to Carbon on December 15

*Source article: `gemini-argon-reroute` — source-map entry: Rates + Argon page + Carbon migration Argon section.*

92. Effective December 15, all API requests to gemini-4-argon automatically route to gemini-4-carbon.
   *Verified against: Google Carbon migration guide, Argon model page, and pricing page retrieved 10 December 2026(vendor-claimed + recomputed, T1), as cited in the article source map.*

93. Argon and Carbon share identical Standard rates of $4.00 per million input tokens and $20.00 per million output tokens, so the reroute carries no list-price step.
   *Verified against: Google pricing page, Argon model page, and migration guide (vendor-claimed + recomputed, T1), as cited in the article source map.*

94. Google's migration guide states Carbon spends more thinking tokens per turn than Argon on complex tasks, with the magnitude unquantified.
   *Verified against: Google Carbon migration guide (vendor-claimed, T1), as cited in the article source map.*

## 2026 Model Releases That Mattered for Agents

*Source article: `2026-model-releases-year-end` — source-map entry: YR-026.*

95. Gemini 4 Neon (YR-026) carries AA Intelligence Index 62 at $3.00/$15.00 per million tokens.
   *Verified against: Artificial Analysis model page for gemini-4-neon (AA model page, T2), as cited in the article source map.*

96. Claude Opus 5.5 (YR-023) carries AA Intelligence Index 59 at $4.00/$20.00 per million tokens (October record: 58).
   *Verified against: Artificial Analysis model page for claude-opus-5-5 (AA model page, T2), as cited in the article source map.*

97. Kimi K3.1 Pro (YR-001) carries AA Intelligence Index 55 at $2/$10 per million tokens.
   *Verified against: Artificial Analysis Kimi K3.1 Pro launch analysis (AA launch analysis, T2), as cited in the article source map.*

98. Claude Sonnet 5.5 (YR-025) carries AA Intelligence Index 55 at $2.00/$10.00 per million tokens.
   *Verified against: Artificial Analysis model page for claude-sonnet-5-5 (AA model page, T2), as cited in the article source map.*

99. Mercury 3 (YR-002) shows a live OpenRouter median of about 241 tokens per second at $0.20/$0.70 per million tokens.
   *Verified against: OpenRouter model statistics for inception/mercury-3 (OpenRouter stats, T2), as cited in the article source map.*

100. DeepSeek V4 Pro (YR-022) carries AA Intelligence Index 23 at $1.32/$3.96 per million tokens.
   *Verified against: Artificial Analysis model page for deepseek-v4-pro (AA model page, T2), as cited in the article source map.*

## How to read this list

A verified claim is not a settled fact for all time. Prices drift, leaderboards re-pin, preprints revise, and several entries above carry their inspection dates for exactly that reason. What "verified" means here is narrower and more useful: at the time its article was written, the claim traced to the primary source its source map names — and you can re-check it there.

If a claim below no longer holds against its pinned source, that is the system working as designed: the pin tells you where to look, and the date tells you how hard to look.

## What this list does not prove

That a claim was checked does not mean the thing it describes is good, safe, or worth buying. Several entries record limits, gates, and costs alongside the numbers — a license clause, a missing weight file, a judge that never saw the inputs. The inventory’s job is traceability. The judgment calls still belong to the articles, and to you.
