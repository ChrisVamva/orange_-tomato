# Persistent Agents Are Not Just RAG: What Letta's Filesystem Bet Says About Memory

**Short version.** I read Letta's claim that a plain filesystem agent scored 74.0% on the LoCoMo memory benchmark with `gpt-4o-mini`, and I found the number is real as a vendor self-report but unpaired: no stated judge, run count, or matching baseline run. Independent harnesses either exclude it on protocol grounds or score a different Letta setup under a different harness, and Letta itself concludes benchmarks like LoCoMo may not meaningfully measure agent memory. Nothing here supports buying or dismissing a memory system on any single score.

![Infographic: Letta's self-reported filesystem agent scored 74.0% on LoCoMo with GPT-4o-mini (August 2025) versus Mem0's self-reported 68.5% for its top graph variant. The pairing is unpaired — vendor claim against vendor claim with no shared harness, stated judge, or run count — so no single score supports buying or dismissing a memory system.](/images/artwork/letta-persistent-agents-memory-lead-infographic.webp)

You are choosing a memory system and staring at two scores — Letta's filesystem agent at 74.0% on LoCoMo and Mem0's top graph variant at 68.5% — with no shared harness, judge, or run count behind the pairing. Those two numbers cannot tell you which system to buy. They can tell you exactly what to freeze before you compare them: the 884-line benchmark code behind the 74.0%, what independent harnesses did with the same claim, and what a rerun would need to settle it.

## The 74% number, in its harness

Letta's post "Benchmarking AI Agent Memory: Is a Filesystem All You Need?" (12 Aug 2025) reports that a filesystem-backed agent achieved **74.0% on LoCoMo with GPT-4o mini and minimal prompt tuning**, against Mem0's reported 68.5% for its top graph variant. The pairing matters more than the headline: the 68.5% is Mem0's own self-reported number under an unspecified setup, and Letta's post disputes Mem0's earlier MemGPT numbers in the same breath — vendor claim against vendor claim, not a shared-harness result.

> **The number: 74.0% on LoCoMo with GPT-4o mini and minimal prompt tuning, against Mem0's reported 68.5%.**
> **What it means:** Letta reports its constrained filesystem agent at 74.0% while Mem0 reports 68.5% for its top graph variant, each under its own unspecified setup.
> **What it doesn't mean:** The pairing is not a shared-harness result, and no stated judge, run count, or matching baseline supports reading it as a product ranking.
> **Takeaways:** 1) The benchmark code runs no Mem0 or Zep baseline, so it cannot pair the 68.5% 2) Independent harnesses exclude or rescore the claim under different setups 3) Letta's own post warns the benchmark may not meaningfully measure agent memory

The agent was deliberately constrained: because GPT-4o mini is weaker, Letta made it only partially autonomous — it must start with `search_files`, keep searching through files, then call `answer_question` to terminate. What "minimal prompt tuning" changed is never stated: no prompt text, diff, or ablation.

I inspected the benchmark code the post links to — `LoCoMoQAFileBenchmark` in `letta-ai/letta-leaderboard`, 884 lines at `main`, read 2026-12-03; the repo is archived and I recorded no commit hash, so a rerun must re-pin one. It writes each LoCoMo conversation into files, uploads them to a Letta source, and creates an agent with exactly two tools — `search_files` and `answer_question` — under init/continue/terminal tool rules, defaulting to `locomo10.json` with category-5 (adversarial) QA pairs skipped. There is no specialized-tool branch: nothing runs a Mem0 or Zep baseline under the same setup, so the code cannot pair the 68.5% either.

Four gaps stay beside the number wherever it appears: the code's LLM judge defaults to `gpt-4.1` at temperature 0 but may postdate the August 2025 run, so the judge behind the published 74.0% is unpaired; no fixed run count is pinned anywhere for that figure and no dataset revision is recorded; and no Mem0 baseline commit exists. The number stands as an attributed vendor claim, quoted verbatim — nothing stronger.

## The same number elsewhere

A score is a model–harness–task combination, and the two independent harnesses I checked treat the 74.0% accordingly.

Papez (Astrix Labs, 2026-07-19) leaves Letta's 74% out of its table "for the same reason we exclude every vendor self-report": the judge and verification setup is unspecified against Papez's frozen protocol (answerer and judge both `gpt-4o-mini` at temperature 0, n=1,540, categories 1–4) and Letta, not Papez, scored it — the rule that also keeps Mem0's 92.5 self-report out. Anything not run under exactly that setup is excluded by construction, which proves protocol mismatch, not that the 74.0% is wrong. Under that protocol Papez reports itself at 85.55 ± 0.37 (ten-run mean), Mem0 published at 66.9, and Zep corrected at 75.14, disclosing its own noise: 5.4% of answers regenerate differently at temperature 0, a 170-gained/72-lost trade, and a 94.9 oracle ceiling. Papez also concedes its recall benchmark "under-measures … end-to-end stateful agent behaviour," so even a comparable number would be a partial view of Letta's value.

The AI Memory Benchmark (page reviewed 9 Nov 2026; MemTensor's OmniMemEval harness, inspected 2026-12-03) does run Letta Cloud under one shared harness: 77.12 on LoCoMo, GPT-4.1-mini answerer, GPT-4o-mini judge, run by MemTensor, the MemOS vendor — but the page and results.md state no repeat/run count for that row, so 77.12 is unpaired on that axis. The 74.0 on the same page is labeled self-reported from Letta's August 2025 blog, not a MemTensor run. MemTensor says its adapters were built from public docs and "are not a claim that every adapter has reached a globally optimal product-specific configuration," which qualifies 77.12 (a suboptimal adapter could understate Letta under this harness) without rescuing 74.0, never produced under this harness. The two numbers differ in harness, answer model, and judge, so neither refutes the other — OmniMemEval itself warns that published reference scores "may use different models, prompts, retrieval settings, context budgets, data versions, or judge implementations, and should not be treated as directly comparable to the reproduced OmniMemEval scores".

## Why LoCoMo may not be meaningful

Letta bounds its own number in the same post that reports it, and the warning's location is part of the evidence:

"Evaluating the effectiveness of these memory tools in isolation is extremely challenging. The quality of an agent's memory often depends more on the underlying agentic system's ability to manage context and call tools than on the memory tools themselves." (Location: §"Attempts at Benchmarking Memory Tools (e.g., Mem0, LangMem, Zep)", opening paragraph.)

"Comparing agent frameworks and agent memory tools is like comparing apples to oranges, as you can always mix and match frameworks and tools (and, of course, models)." (Location: §"How to Properly Evaluate Agent Memory", opening paragraph.)

And the post's own conclusion: "this suggests that: 1) current memory benchmarks may not be very meaningful, and 2) memory is more about how agents manage context than the exact retrieval mechanism used" (article BRIEF block under the H1), reinforced in the closing section: "With a well-designed agent, even simple filesystem tools are sufficient to perform well on retrieval benchmarks such as LoCoMo" (§"Conclusion").

That concedes the point that matters for your choice: 74.0% is not proof files beat memory systems, because the result depends jointly on model, agent loop, tools, and store. What survives is the mechanism — a well-designed agent managing context through ordinary file tools performed well on a retrieval benchmark — a fact about harness design, not a product ranking.

## Do files change coding outcomes?

Coding is the second dimension, where Letta Code is the active product. In December 2025 Letta called it "the #1 model-agnostic, OSS harness on Terminal-Bench" — a dated vendor claim, not a standing fact, scoped to third-party-model open-source harnesses (Terminus 2 was "the previous leading model-agnostic harness") and claiming only comparability, not leadership, against provider-specific harnesses such as Claude Code, Gemini CLI, and Codex.

Snapshots, not standings: in August 2025 Letta reported 42.5% on Terminal-Bench with Claude 4 Sonnet — 4th overall, 2nd among Sonnet-4 agents — in under 200 lines with its stateful-agent SDK, pinning dataset 0.1.1 and model `anthropic/claude-sonnet-4-20250514` (August 2025, Terminal-Bench v1 stack, Sonnet 4).

The dated current check, regression tracker #1404 (opened 2026-03-16, closed, last updated 2026-04-21, read 2026-12-03), shows bot-authored per-task pass/fail reports — `sonnet-4.6-xhigh` 51/88 (58%) on the opening report, `gpt-5.3-codex-xhigh` moving from 65/89 (73%) to 59/89 (66%). That confirms a regression-tracked CI harness with run-to-run movement; it leaves standing rank open, because denominators shift and these are internal deltas, not placements. The live board (Terminal-Bench 4.1, read 2026-12-03) shows third-party harnesses from Copilot/Copilot Fusion down to mini-SWE-agent and no Letta Code row, so no current rank can be read off it.

Letta defines a stateful agent as "a persistent AI identity with its own memory, model configuration, tools, and message history" that you "return to … across sessions, computers, and interfaces instead of starting from scratch" — framing for what persists between runs, not performance evidence.

## What to run before buying

Run these before you buy on a score:

(a) **Freeze the LoCoMo comparison.** Pin one commit hash, one dataset-file hash, one judge model, and one repeat count, then run the file agent against a specialized-tool baseline under that frozen setup. You will learn whether files are competitive with a memory backend under one stated harness — not which product to buy, since Letta's own limits say the benchmark itself may not be meaningful.

(b) **Probe whether persistence pays on coding tasks.** With the same harness and model, run memory on vs off — or Sonnet-with-memory vs Opus-without — using the tracker as your regression record. You will learn whether persistence moves coding outcomes under those conditions, and nothing beyond that harness and task set.

## Source map

Desk source audit on 2026-12-03: no code run, no benchmark re-executed. Vendor numbers are vendor claims; independent numbers carry harness, models, and run counts where stated, gaps where not.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Memory claims | Letta memory blog (12 Aug 2025) | vendor-claimed | T1 | 2026-12-03 |
| Leaderboard | leaderboard code (884 lines @ `main`, incl. `leaderboard/utils.py`) | read from file | T1 | recheck on push |
| Compare page | Papez compare page (2026-07-19) | attributed | T3 | 2026-12-03 |
| Benchmark results | AI Memory Benchmark system page (rev. 9 Nov 2026) + OmniMemEval doc | attributed | T3 | as dated |
| Code + terminal-bench | Letta Code blog (16 Dec 2025); terminal-bench blog (5 Aug 2025) + repo | vendor-claimed | T1 | 2026-12-03 |
| Tracker + live board | tracker #1404; Terminal-Bench board v4.1 | read | T1 | boards move |
| Stateful-agents docs | Letta docs | vendor-claimed | T1 | 2026-12-03 |
| Repo map | active dev in `letta-ai/letta-code`; `letta-ai/letta` historical (+ `archive` V1) | read | T1 | 2026-12-03 |

## What changes the judgment

Back to your two scores: 74.0 against 68.5 still tells you nothing to buy on, but now you know exactly what would make a comparison worth trusting. Freeze one commit hash, one dataset hash, one judge model, and one repeat count, and run the file agent against a specialized-tool baseline — that pairing is freezable, so it is your first move. Keep the memory-on/memory-off probe a research question, not a buying test: nothing in the record supports pass/fail thresholds, and the tracker deltas are internal regressions, not placements. No product pick follows here: files looked competitive on one retrieval benchmark under one vendor harness, independent harnesses disagree on protocol rather than on the number, and the benchmark itself may not measure what you need. A frozen rerun would change that judgment for its stated combination — and only for it.
