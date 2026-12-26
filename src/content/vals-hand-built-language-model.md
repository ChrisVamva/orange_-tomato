# Nobody Trained It. 200 Trained Models Wrote It.

**Short version.** I read Vals' 21 December 2026 report in full, checked the GPT-2, Graves and Tracr figures against the originals, and searched GitHub and Hugging Face for a public release on 26 December 2026. The supported finding is narrow: 200 agents hand-wrote a 1,024-layer transformer that Vals reports at 1.54 bits per byte on enwik8, below PPMd's 1.85 on the same bytes and above GPT-2-small's 1.16. Every Loch Ericht score is author-reported from a closed scorer, and the knowledge lineage runs through pretrained agents tuned by test feedback, so the boundary is independence, not arithmetic.

![Infographic: hand-written transformer scores beside compressors and trained baselines — Loch Ericht 1.54 bits per byte as reported, PPMd 1.85 whole-file and about 3.11 chunk-matched, GPT-2-small 1.16, Graves 2013 LSTM 1.67 bits per character on a different split — beside the lineage chain from pretrained GPT-Ada agents through transcribed tables and scored feedback to written weights, with the boundary that scores are author-reported and no public artifact was found on 26 December 2026.](/images/artwork/vals-hand-built-language-model-lead.webp)

1.54 bits per byte costs about 17% less than PPMd's 1.85 on the same 5 MB of Wikipedia text — a figure whose conditions matter as much as its size.

If you buy, build, or audit AI systems, the useful question is not whether gradient descent touched these weights. It is where the numbers came from, what feedback shaped them, and whether you can rerun the artifact yourself. Vals AI, an evaluations company, set 200 agents a rule against training and had them write a transformer's weights as programs, arriving at a 1,024-layer network whose parts Vals says can be looked up by name, with their tests readable. Tracr's authors once wrote that compiled models will always be simpler than real ones — "we will likely never compile full-fledged language models". Loch Ericht now tests that prediction, and its builders were themselves a trained model, working to scored feedback.

> **The number: 1.54.** Vals reports 1.54 bits per byte for Loch Ericht on the last 5 MB of enwik8, against PPMd at 1.85, xz at 2.17, bzip2 at 2.25 and gzip at 2.82 on the same bytes. **What it means:** on that text slice, hand-written predictions encode Wikipedia about 17% cheaper than the strongest of the four whole-file compressors Vals lists (recomputed: (1.85 − 1.54) / 1.85 = 16.8%). **What it doesn't mean:** the 1.54 assumes you already hold the model — it is the ideal code length of the predictions, not a compressed file size — and a trained GPT-2-small records 1.16 on enwik8 in its original table. **Takeaways:** (1) quote the conditions with the number; (2) whole-file compressors and a chunked model are not the same race — chunked PPMd costs about 3.11; (3) no public artifact was found to rerun, so every figure here stays author-reported.

## Built by hand, scored by machine

The rules Vals set are short enough to quote in substance: every weight derivable and explainable; no gradient descent, least squares, or weight search on data; no n-gram counts or word frequencies from any corpus in the weights; no copied trained weights; no benchmark problems or answers inside the model. PyTorch was not even installed. What the rules *allowed* matters just as much for your audit: Python computation, prior knowledge of English and the world as justification for a chosen number, and public practice problems plus failure traces as redesign input, so long as a human or agent redesigns by hand.

The setup was 200 Codex agents running GPT-Ada in persistent mode, sharing one computer (eventually 4 GPUs for inference), with no general internet access and a shared message board. Submissions went to a closed sandbox: source files in, weights reconstructed, held-out tests run, aggregate scores back — and those same aggregate scores were the feedback the agents steered by throughout the 73 hours. One hundred agents started; about 20 hours in, Vals added a second hundred with a stricter rule — write numbers one by one, no compiling from templates — and later asked both teams to merge into a single model. Vals' author wrote the fixed inference engine, sent about a dozen guidance messages across three days, and ran the scoring separately from the agents' machine.

## The score, with its conditions

For your purposes the honest comparison table has two races in it, not one:

| Predictor | Bits per byte/character, as reported | Conditions |
|---|---:|---|
| gzip | 2.82 | Whole file, real compressed size |
| bzip2 | 2.25 | Whole file, real compressed size |
| xz | 2.17 | Whole file, real compressed size |
| PPMd (7-Zip) | 1.85 | Whole file, real compressed size |
| Loch Ericht | 1.54 | Last 5 MB of enwik8; ideal code length, model already in hand; 4,096-token chunks, no memory across chunks |
| Chunked PPMd | ≈3.11 | Same chunking as the model |
| Chunked DEFLATE / LZMA2 / bzip2 | ≈3.6 each | Same chunking as the model |
| Graves 2013 LSTM (static) | 1.67 | Bits per character in Graves' label (byte-at-a-time prediction); validation: first 96M bytes train, remaining 4M validation; fixed (static) weights |
| GPT-2-small (117M) | 1.16 | Original GPT-2 table, enwik8 BPB |

Read the table both ways before you quote from it. Against whole-file compressors, Loch Ericht's margin is the advertised one, with the model-excluded caveat attached. Against chunk-matched compressors, the margin grows — the author's own numbers cut in the model's favour there, and a fair audit keeps both rows. Against the trained baselines Vals itself cites, the picture splits: GPT-2-small's 1.16 BPB, from its original table, beats 1.54 clearly, while Graves' 1.67 BPC sits above 1.54 on the number but on a different split and under a different unit label, so neither figure licenses a win or a loss against the LSTM. Vals' own summary is that the agents "got within reach of a 2013 neural language model".

## A transformer running a small computer

What the agents built is stranger than a small trained model, and the strangeness is the audit trail. Loch Ericht is 1,024 layers deep and 463 channels wide, at a similar parameter count to GPT-2-small. It has no positional embeddings and no normalisation layers. 96.4% of its parameters are zero; of the 3,565,014 non-zero weights, one layer (731) holds 27.3%, magnitudes run from about 10⁻³⁸ to 10³⁸, and 214,963 weights are exactly ±1.

Inside, it behaves less like a statistical mimic and more like a small register machine someone landed inside a transformer. A 429-step solver core multiplexes 15,595 virtual registers across a few hundred channels, with a program counter built from attention heads and position counted by attending to the beginning-of-text token. The model spends silent tokens — 464 internal symbols that cannot appear in text — as scratch space: 73 of them precede a two-digit word-problem answer in one published trace, and nested sums are computed modulo 16 small primes, each remainder stored as a silent token, then rebuilt into the full number at the end. Memory erasure exploits float32 rounding: add most often about 2¹²⁴ and the stored value vanishes below the representable remainder, subtract later and the cell reads clean. None of this is metaphor. Weights were written to make a computer, and the transformer is the enclosure.

The language side is a different machine again: hand-set "price tables" encoding what tends to follow what — one table runs to 242,081 entries, with entries such as "weaving→woven 0.34375" and emotional associations such as "confusion→example, loneliness→company, drenched→towel". A first text model that merely copied earlier page text scored 2.94; a hand-typed dictionary of around 15,000 words brought 2.28; spelling rules and cached words brought 1.99, where it stalled for 14 hours until Group B's hand-written sheets entered the merged model. Even the catalogue work is literal: one agent typed 6,149 film titles from memory in the first hour, and BIG-Bench Hard's Movie Recommendation task climbed from 0/40 to 38/40 on that catalogue.

## Where the knowledge came from

Here is the lineage question your audit actually turns on, and the documented answer is more interesting than either headline. The agents could not count a corpus into the weights, Vals reports — a compliance claim resting on the author's own audit, since no code is public. They could — and did — transcribe knowledge they already had: a 15,000-word dictionary, verb-form and emotion price tables, 6,149 film titles, hand-estimated letter and word odds on index cards. They also worked inside scored feedback: aggregate results on the hidden tests throughout the run, public practice sets, and failure traces as explicit redesign inputs. English-wiring work illustrates the loop concretely — practice word problems rose from 318/401 to 375/401 after ownership/fraction/age circuits were added, with hidden GSM8K moving 26.9% to 28.4% across the same span, other changes intervening.

So the defensible reading, labelled inference, is this: no gradients touched the weights, and learning — in the plain sense of scored experience reshaping the artifact — never left the room. The knowledge source was a pretrained model (GPT-Ada) writing down what it knew, in numbers, under a rule that forbade the usual statistical route. CellCog's summary, disclosing a commercial interest in the team-reading, puts it as: "The agents that wrote it are a trained model, and their knowledge of English came from training". That is commentary agreeing with the primary record, not independent verification of it. Vals reports searching the final model's roughly 6,000 source files for long runs matching the enwik8 test text and finding only a few film titles and two stock phrases, with the author's own caveat that such a scan can easily miss things.

None of that makes the artifact fake. It makes the claim precise. "Built by hand" describes who held the pen and how each number was justified; it does not describe an artifact innocent of training, because the pens were trained.

## What the benchmarks prove, and what they don't

The hidden-suite results, as Vals reports them, split cleanly into solved shapes and unsolved ones. Arithmetic is perfect: 400/400 at official sizes. BIG-Bench Hard reaches 94.3%, with 18 of 27 tasks at 40/40. Coding sits at about 39% on both HumanEval and MBPP, and GSM8K/MATH-500 at about 28% (GSM-Symbolic 23.4%). Vals is unusually plain about why the top rows look the way they do: the solvers are algorithms behind a router that fires on test-shaped input, and the coding component is a library of keyword-triggered rules — an early version passed about 85% of *public practice* questions and the final model about 39% of the hidden ones. When you see 94.3%, picture a switchboard with a specialist program per known puzzle family, including a memorised film catalogue for the movie task.

Read as an inference from the generated probes, the strongest evidence against pure suite-fitting is the part Vals generated after the run: 32/40 on fresh word problems (the author calls the set easier than GSM8K, and rewrites of solved items went 10/10), 300/300 on randomly generated logic questions across 12 groups, 100/100 on long arithmetic beyond the official sizes plus 200/200 at official sizes and 72/72 under rephrased prompts, and generated code passing 27/40 HumanEval-style and 34/40 MBPP-style tasks. That pattern — perfect on closed-form generated sets, partial on open coding — is consistent with a compiled solver library, and it survives the suite-fitting worry better than the headline scores do (inference). The fictional-name probe points the same way: a made-up village name cost 39.5 bits on first mention and 6.2 bits on the second, with the weights unchanged during tests.

The failure texture is equally informative for anyone deploying a lookalike. Asked to count words in one format, the model returns the number of spaces; asked for the second largest item, it returns the second smallest; both come out right in the other prompt format. Greedy generation loops into "the city of the city of…", and in 400 samples after "Paris is the capital of" the word France never appears. On random bytes it needs 25 bits per byte — confidently wrong at about triple the uniform-guessing cost. Off-domain text costs more (German prose 3.48, code and blog text higher than Wikipedia), yet its predictions still cost fewer bits than DEFLATE and PPMd on each of seven short texts tried, German included. A specialist, on this evidence — degrading by losing bets rather than falling silent (inference).

## The cost of handwriting 100 million weights

Traceability is the gain everyone quotes, and the invoice is the part nobody prints. The run took 73 hours with 100 agents throughout and 100 more from about hour 20 — roughly 12,600 agent-hours (100 × 73 + 100 × ~53, divided by ~730 hours per month ≈ 17 agent-months), recomputed from Vals' own framing. No monetary price appears in the report, and none can be derived from it. The board record runs to 153,117 agent posts in three days, about 35 per minute, with self-organised roles — evaluation desk, auditor, editor, merger — inside the first minute, and an auditor who caught four wrong practice answer keys and marked them "Do not emulate".

Brittleness came with the territory. Three late submissions scored zero on text through infinite or undefined loss; an unclosed `$` in raw text invoked polynomial products even outside math text; agent self-checks failed on the scorer's hardware over last-bit float differences, in one case down to "only EIGHT signed zeros" in a weight row. For your reproducibility audit, that last detail matters more than the anecdotes: even the builders' own fingerprints did not always survive the trip to the scoring machine. Hand-built weights are inspectable in principle in a way trained weights are not — named, justified numbers — but Loch Ericht's are not public, so that inspection remains the author's; inspectable is not portable, and neither is cheap.

## What you can inspect

- Read the rules and the "What this is not" section of Vals' 21 December 2026 report before quoting any score; the conditions are printed there.
- Compare both races in the score table — whole-file and chunk-matched — and keep Graves' split and GPT-2's table attached to their figures.
- Check the Tracr sentence at p.15 of the original paper, and Table 2 at p.10 of Graves (2013).
- Search GitHub and Hugging Face for `loch-ericht` yourself, dated, and compare your hits against the 26 December record.
- Ask Vals three questions: will the ~6,000 source files or reconstructed weights be released, on what terms? Can the scorer be rerun independently? Are there errata to any score?

## Sources and method

I read Vals' report in full on 26 December 2026 and treated every figure in it as attributed to Vals, the experimenter and scorer. I verified three external figures against their originals — GPT-2's enwik8 BPB table, Graves' static-validation result and split, and Tracr's p.15 sentence — and recomputed the two derived figures the text relies on (the 16.8% PPMd margin and the ~17 agent-months) from the attributed inputs. Third-party coverage from 22 December was read for independence, not for numbers: both summaries state they ran nothing and inspected no weights. The release search covered the article itself, GitHub, Hugging Face, Vals' sitemap and updates index, and web search results, all on 26 December 2026.

## Source map

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| C1 rules/forbidden methods | Vals report, "The rules" | Experimenter's stated rules | Vendor/lab | 2026-12-21 |
| C2 setup, 200 agents, 73 h, roles | Vals report, "Problem"/"Elicitation" | Vendor/lab report | Vendor/lab | 2026-12-21 |
| C3 enwik8 1.54; PPMd 1.85; gzip 2.82 | Vals report, "Result" | Vendor/lab measurement | Vendor/lab | 2026-12-21 |
| C4 17% / half margins | Derived from C3 inputs | Recomputed this session | Derived | 2026-12-26 |
| C5 chunked comparison | Vals report, "Result" | Vendor/lab measurement | Vendor/lab | 2026-12-21 |
| C6 GPT-2-small 1.16 BPB | GPT-2 paper p.5 table | Original paper | Independent original | 2019 |
| C7 Graves static 1.67, split | Graves 2013, pp.9–10 Table 2 | Original paper | Independent original | 2013 |
| C8 architecture/weight statistics | Vals report, "What they built" | Author inspection | Vendor/lab | 2026-12-21 |
| C9 solver machine/silent tokens/washout | Vals report, "What they built" | Author inspection + traces | Vendor/lab | 2026-12-21 |
| C10 price tables/dictionary/film catalogue | Vals report | Vendor/lab report | Vendor/lab | 2026-12-21 |
| C11 hidden-suite scores | Vals report, "Result" chart | Vendor/lab measurement | Vendor/lab | 2026-12-21 |
| C12 post-run fresh probes | Vals report, "Probing it" | Author-generated tests | Vendor/lab | 2026-12-21 |
| C13 feedback/practice/author role | Vals report, rules + narrative | Vendor/lab report | Vendor/lab | 2026-12-21 |
| C14 lineage inference | Inference from C1+C10+C13 | Editorial inference (labelled) | Inference | 2026-12-26 |
| C15 stated limits/failures/off-domain | Vals report, "What this is not"/"Probing it" | Vendor/lab report | Vendor/lab | 2026-12-21 |
| C16 no public release found | Targeted search record (ledger) | Bounded not-found | Own search | 2026-12-26 |
| C17 secondary coverage, no independence | CellCog + explainx.ai, 2026-12-22 | Secondary summaries | Attributed secondary | 2026-12-22 |
| C18 Tracr quotation | Tracr paper p.15 (variant p.10) | Original paper | Independent original | 2023 |
| C19 contamination scan + caveat | Vals report, "What this is not" | Author self-audit | Vendor/lab | 2026-12-21 |
| C20 release inquiry status | Contact identified; unsent in-session | Unresolved record | Unresolved | 2026-12-26 |
| C21 agent-months; no price | Derived from C2; absence in S1 | Recomputed / absence | Derived | 2026-12-26 |
| C22 board stats/failures/fingerprints | Vals report, "How it went" | Vendor/lab report | Vendor/lab | 2026-12-21 |

Notebook line: the sentence that does the most work in this record is that the builders were a trained model writing down what it knew under scored feedback.

## Judgment

My judgment is the lineage-audit reading: the number that opens the piece survives its conditions — 1.54 against 1.85 is real arithmetic on author-reported inputs, and the chunk-matched race widens rather than narrows the margin. What does not survive is the headline reading, because the documented lineage puts a trained model's transcribed knowledge and scored feedback inside the pen. I would steer you to the three-question audit — where did the numbers come from, what feedback tuned them, can the artifact be rerun — before relying on any "built, not trained" claim. Traceability is a genuine gain in principle here — named parts, readable tests, a solver Vals traces — but the artifact stays closed to readers, and the gain was purchased at roughly 17 agent-months with last-bit portability failures along the way.

What would change this judgment: a released artifact (sources or reconstructed weights) that an independent party reruns to the same scores, scorer access that survives a different machine, or a second laboratory reproducing the enwik8 figure from its own hand-built weights. Until one of those exists, the boundary stands exactly where the evidence puts it: hand-written weights, pretrained authors, author-reported scores.
