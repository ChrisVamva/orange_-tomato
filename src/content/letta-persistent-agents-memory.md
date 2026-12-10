# Persistent Agents Are Not Just RAG: What Letta's Filesystem Bet Says About Memory

**Short version.** I read Letta's claim that a plain filesystem agent scored 74.0% on the LoCoMo memory benchmark with `gpt-4o-mini`, and I found the number is real as a vendor self-report but unpaired: no stated judge, run count, or matching baseline run [C-01] [C-06]. Independent harnesses either exclude it on protocol grounds [C-07] or score a different Letta setup under a different harness [C-09], and Letta itself concludes benchmarks like LoCoMo may not meaningfully measure agent memory [C-03]. Nothing here supports buying or dismissing a memory system on any single score.

![Infographic: Letta's self-reported filesystem agent scored 74.0% on LoCoMo with GPT-4o-mini (August 2025) versus Mem0's self-reported 68.5% for its top graph variant. The pairing is unpaired — vendor claim against vendor claim with no shared harness, stated judge, or run count — so no single score supports buying or dismissing a memory system.](/images/artwork/letta-persistent-agents-memory-lead-infographic.webp)

## The 74% number, in its harness

Letta's post "Benchmarking AI Agent Memory: Is a Filesystem All You Need?" (12 Aug 2025) reports that a filesystem-backed agent achieved **74.0% on LoCoMo with GPT-4o mini and minimal prompt tuning**, against Mem0's reported 68.5% for its top graph variant [C-01]. I read the passage in full, and the pairing matters more than the headline: the 68.5% is Mem0's own self-reported number under an unspecified setup, and Letta's own post disputes Mem0's earlier MemGPT numbers in the same breath — so this is vendor claim set against vendor claim, not a shared-harness result [C-01].

The agent behind the number was deliberately constrained. Because GPT-4o mini is a weaker model, Letta made the agent only partially autonomous through tool rules: it must start by calling `search_files` and keep searching through files until it decides to call `answer_question` and terminate [C-02]. What "minimal prompt tuning" concretely changed is never stated — no prompt text, no diff, no ablation [C-02].

I inspected the benchmark code the post links to (the `LoCoMoQAFileBenchmark` in `letta-ai/letta-leaderboard`, 884 lines at `main`, read 2026-12-03; the repo is archived and I did not record a commit hash, so a rerun would need to re-pin one) [C-04]. What it concretely executes: each LoCoMo sample's conversation is written into files, uploaded to a Letta source, and an agent is created with exactly two tools — `search_files` and `answer_question` — under init/continue/terminal tool rules, defaulting to the `locomo10.json` dataset with category-5 (adversarial) QA pairs skipped [C-05]. There is no specialized-tool branch in that file — nothing runs a Mem0 or Zep baseline under the same setup — so the code cannot pair the 68.5% either [C-05].

Four gaps stay beside the number wherever it appears. The grading path in the inspected code calls an LLM judge defaulting to `gpt-4.1` at temperature 0, but that default may postdate the August 2025 run, so the judge behind the published 74.0% is unpaired [C-06]. No fixed run count is pinned anywhere for that figure, no dataset revision is recorded, and no Mem0 baseline commit exists [C-06]. The number stands as an attributed vendor claim, quoted verbatim — nothing stronger [C-01].

## The same number elsewhere

A score is a model–harness–task combination, and the two independent harnesses I checked treat the 74.0% accordingly [C-07] [C-09] [C-11].

Papez (Astrix Labs, 2026-07-19) excludes Letta's 74% from its comparison table "for the same reason we exclude every vendor self-report": the run's judge and answer-verification setup is unspecified against Papez's frozen protocol, and it was scored by Letta, not by Papez — the same rule that keeps Mem0's 92.5 self-report out of the table [C-07]. Papez's frozen protocol is its own — answerer and judge both `gpt-4o-mini` at temperature 0, n=1,540, LoCoMo categories 1–4 — and anything not run under exactly that setup is excluded by construction [C-07]. That exclusion proves protocol mismatch, not that the 74.0% is wrong [C-07]. Under that frozen protocol Papez reports itself at 85.55 ± 0.37 (ten-run mean), Mem0 published at 66.9, and Zep corrected at 75.14, with its own noise diagnostics disclosed (5.4% of answers regenerate differently at temperature 0; a 170-gained/72-lost trade; a 94.9 oracle ceiling) [C-08]. Papez concedes its own recall benchmark "under-measures … end-to-end stateful agent behaviour," so even a fully comparable number would be a partial view of Letta's value [C-08].

The AI Memory Benchmark (page reviewed 9 Nov 2026; harness: MemTensor's OmniMemEval, inspected 2026-12-03) lists Letta Cloud at 77.12 on LoCoMo — answer model GPT-4.1-mini, judge GPT-4o-mini — run by MemTensor, the MemOS vendor, under one shared harness [C-09]. The inspected page and results.md state no repeat/run count for the Letta LoCoMo row, so 77.12 is unpaired on that axis as well. The 74.0 Filesystem row sits beside it on the same page but is labeled self-reported from Letta's August 2025 blog, not a MemTensor run [C-09]. MemTensor states its adapters were built from public docs and "are not a claim that every adapter has reached a globally optimal product-specific configuration" — which qualifies the 77.12 (a possibly suboptimal Letta Cloud adapter could understate Letta under this harness) without rescuing the 74.0, which was never produced under this harness at all [C-10]. Letta's 74.0 (own harness, own unspecified judge, `gpt-4o-mini` answerer) and MemTensor's 77.12 (shared harness, GPT-4.1-mini answerer, GPT-4o-mini judge) differ in harness, answer model, and judge — so neither number refutes the other [C-11]. OmniMemEval says the same thing itself: published reference scores "may use different models, prompts, retrieval settings, context budgets, data versions, or judge implementations, and should not be treated as directly comparable to the reproduced OmniMemEval scores" [C-11].

## Why LoCoMo may not be meaningful

This section exists because Letta itself requires it. In the same post that reports the 74.0%, Letta warns — and I quote the warning with its location, because the location is part of the evidence [C-03]:

"Evaluating the effectiveness of these memory tools in isolation is extremely challenging. The quality of an agent's memory often depends more on the underlying agentic system's ability to manage context and call tools than on the memory tools themselves." (Location: §"Attempts at Benchmarking Memory Tools (e.g., Mem0, LangMem, Zep)", opening paragraph [C-03].)

"Comparing agent frameworks and agent memory tools is like comparing apples to oranges, as you can always mix and match frameworks and tools (and, of course, models)." (Location: §"How to Properly Evaluate Agent Memory", opening paragraph [C-03].)

And the post's own conclusion: "this suggests that: 1) current memory benchmarks may not be very meaningful, and 2) memory is more about how agents manage context than the exact retrieval mechanism used" (article BRIEF block under the H1), reinforced in the closing section: "With a well-designed agent, even simple filesystem tools are sufficient to perform well on retrieval benchmarks such as LoCoMo" (§"Conclusion" [C-03]).

What this concedes: the 74.0% cannot be read as proof that files beat memory systems — the vendor's own caveat bounds its own number, since memory results depend jointly on model, agent loop, tools, and store [C-03]. What it preserves: the interesting finding was never the score but the mechanism — a well-designed agent managing context through ordinary file tools performed well on a retrieval benchmark, which is a fact about harness design, not a product ranking [C-03].

## Do files change coding outcomes?

The second dimension of the run record is coding, where Letta Code is the active product. In December 2025 Letta called Letta Code "the #1 model-agnostic, OSS harness on Terminal-Bench" — I carry that wording only as a dated vendor claim, not as a standing fact, and I note its scope: it counts third-party-model open-source harnesses (explicit contrast: Terminus 2 as "the previous leading model-agnostic harness") and claims only comparability, not leadership, against provider-specific harnesses such as Claude Code, Gemini CLI, and Codex [C-12].

Snapshots, not standings. In August 2025 Letta reported 42.5% on Terminal-Bench with Claude 4 Sonnet — 4th overall and 2nd among Sonnet-4 agents at that snapshot — implemented in under 200 lines using its stateful-agent SDK, with the run command pinning dataset version 0.1.1 and model `anthropic/claude-sonnet-4-20250514` [C-13]. That figure is scoped: August 2025, Terminal-Bench v1 stack, dataset 0.1.1, Sonnet 4 [C-13].

The dated current-state check is Letta Code's Terminal-Bench regression tracker #1404 (opened 2026-03-16, closed, last updated 2026-04-21, read 2026-12-03): bot-authored regression reports with per-task pass/fail lists, e.g. `sonnet-4.6-xhigh` 51/88 (58%) on the opening report and `gpt-5.3-codex-xhigh` moving from 65/89 (73%) to 59/89 (66%) across reports [C-15]. What that confirms: Terminal-Bench runs as a regression-tracked CI harness with run-to-run movement. What it leaves open: any standing rank — denominators shift between configs and these are internal deltas against baseline, not leaderboard placements [C-15]. The live board (Terminal-Bench 4.1, read 2026-12-03) carries third-party agent harnesses (e.g., Copilot/Copilot Fusion down through mini-SWE-agent) in its visible rows — no Letta Code row — so no current standing rank for Letta Code can be read off it [C-16].

One framing note on vocabulary: Letta defines a stateful agent as "a persistent AI identity with its own memory, model configuration, tools, and message history" that you "return to … across sessions, computers, and interfaces instead of starting from scratch" [C-18]. That is framing language for what persists between runs, not performance evidence for anything above [C-18].

## What to run before buying

No code was run and no benchmark was re-executed at this stage — both of the following are proposed reruns, and the article's method stays a source audit until one of them exists. I state each so the reader knows what it would and would not establish.

(a) LoCoMo file-vs-specialized-tool with a fixed judge: freeze one leaderboard-code commit hash, one dataset file hash, one judge model string, and one repeat count, then run the file agent and a specialized-tool baseline under that frozen setup [C-06]. It would establish whether files are competitive with a memory backend under one stated harness. It would not establish which product to buy — Letta's own limits section says the benchmark itself may not be meaningful [C-03].

(b) Statefulness-dividend probe: same harness, same model, memory on vs off — or Sonnet-with-memory vs Opus-without — on coding tasks, with the tracker as the regression record [C-15]. It would establish whether persistence moves coding outcomes under stated conditions. It would not generalize beyond that harness and task set [C-11].

## Source map

Desk source audit on 2026-12-03: no code run, no benchmark re-executed. Vendor numbers are vendor claims; independent numbers carry harness, models, and run counts where stated, gaps where not.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Memory claims [C-01–C-03] | Letta memory blog (12 Aug 2025) | vendor-claimed | T1 | 2026-12-03 |
| Leaderboard [C-04–C-06] | leaderboard code (884 lines @ `main`, incl. `leaderboard/utils.py`) | read from file | T1 | recheck on push |
| Compare page [C-07–C-08] | Papez compare page (2026-07-19) | attributed | T3 | 2026-12-03 |
| Benchmark results [C-09–C-10] | AI Memory Benchmark system page (rev. 9 Nov 2026) + OmniMemEval doc | attributed | T3 | as dated |
| Code + terminal-bench [C-12–C-13] | Letta Code blog (16 Dec 2025); terminal-bench blog (5 Aug 2025) + repo | vendor-claimed | T1 | 2026-12-03 |
| Tracker + live board [C-15–C-16] | tracker #1404; Terminal-Bench board v4.1 | read | T1 | boards move |
| Stateful-agents docs [C-18] | Letta docs | vendor-claimed | T1 | 2026-12-03 |
| Repo map [C-17] | active dev in `letta-ai/letta-code`; `letta-ai/letta` historical (+ `archive` V1) | read | T1 | 2026-12-03 |

## What changes the judgment

I recommend the frozen-setup rerun as your first step: pin one leaderboard-code commit hash, one dataset file hash, one judge model string, and one repeat count, then run the file agent and a specialized-tool baseline under that frozen setup — the gap is precisely specified and freezable, so that pairing is the most useful next move [C-06].

I am keeping the statefulness-dividend probe a research question rather than a buying test: nothing in the record supports pass/fail thresholds, and the tracker deltas are internal regression numbers, not placements [C-13] [C-15] [C-16].

I am not picking a product here: the limits section plus unpaired baselines leave no scoped combination with enough support for even conditional buying guidance, so this article teaches how to compare rather than what to buy [C-03] [C-07] [C-09] [C-11].

The boundary: files looked competitive with specialized memory backends on one retrieval benchmark under one vendor harness with unpaired judge, run count, and baseline [C-01] [C-06]; independent harnesses measure different combinations and disagree on protocol rather than on the number [C-07] [C-09] [C-11]; and the benchmark itself may not measure what a buyer needs [C-03]. A frozen-setup rerun (a) or a memory-on/off probe (b) with stated harness, model, judge, and repeat count would change the judgment for that stated combination — and only for it.
