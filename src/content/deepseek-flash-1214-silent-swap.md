# DeepSeek Swapped the Checkpoint Under deepseek-flash

**Short version.** I pinned DeepSeek's December 14 changelog, news post, model card, and pricing page and found `deepseek-flash` now serves a new checkpoint at the same name and price — so every eval and cost assumption agreed against 1017 needs re-running first. The vendor's benchmark gains are single-harness, lab-run figures with no independent rerun, and I could not establish whether 1017 can still be pinned. What I did not verify: the AA Index row for 1214, and the computer-use permission surface in third-party harnesses.

![Bar chart: five vendor-claimed DeepSeek-V4.1-Flash-1214 benchmark scores, labeled vendor-only with harness caveats.](/images/artwork/deepseek-flash-1214-silent-swap-lead-infographic.webp)

> **The number:** `deepseek-flash` now serves V4.1-Flash-1214 at the same name and price — a silent checkpoint migration dated December 14.
> **What it means:** every eval and cost assumption agreed against 1017 describes a checkpoint no longer served; the vendor's gains are single-harness, lab-run figures.
> **What it doesn't mean:** that 1214 is measured better — no independent rerun exists, and the lab's own concession bounds the parity headline.
> **Takeaways:** re-run evals against pinned 1214; watch the changelog, card stamp, and Index row; ask whether 1017 can still be pinned.

On December 14, the model behind `deepseek-flash` changed and nothing told you except the changelog. Same model string, same price list, new checkpoint: DeepSeek-V4.1-Flash-1214, live across Web, App, and API, jointly trained on NVIDIA and Ascend 950DT GPUs. I read the changelog because that silence is the whole story: a lab can migrate every caller to new behavior without a single request failing, and the only dated record is a vendor page most operators never watch.

The mechanism is one paragraph with four load-bearing parts, and I pinned all four against each other. The changelog entry is dated 2026-12-14 and titled "DeepSeek-V4.1-Flash-1214 Update". The news post agrees on identity and serving: release listed 2026/12/14, "Now live across Web, App & API," and "API calls remain unchanged". The model card's repo was created December 12 and updated December 14, carries the MIT tag with a LICENSE file, and is tagged image-text-to-text. The pricing page names the model version outright: MODEL VERSION DeepSeek-V4.1-Flash-1214. Its footnote does the quiet work. Use `deepseek-flash` as the model name, it says: the name is now served by 1214, the calling method is unchanged, and the retired legacy names (`deepseek-v4-flash`, `deepseek-v4-flash-vision-exp`) are still accepted but served by 1214 and billed at the Flash price.

Then the numbers, each wearing its label. Against 1017, the vendor claims Terminal-Bench 4.1 39.2→61.1, Science 11.3→46.5, SWE-sweep 4.9→13.1, OSWorld 74.9→83.3, and THU-ResearchMath 42.7→65.7. Every one of those cells is lab-run on the Claude Code harness; the OSWorld figure is an 82-task offline subset; the math set is a private 65-problem Tsinghua collection with no outside reader. The changelog's text names no competitor and no rival score: the only stated bound is the news post's own concession — parity with open-source models several times its size, "though a gap remains with leading proprietary models". The radar's comparator reading could not be re-pinned character-for-character in the frozen primary text, so no rival numbers enter this piece. Its two new internal benchmarks are DeepSeek-built and DeepSeek-scored instruments for its own training infrastructure, not evidence of anything you can buy.

The mechanism underneath the deltas is the part worth your regression budget. At similar total output length, the new checkpoint uses parallel tool calls to cut waits on tool results and shorten end-to-end time. Computer use is the newly trained-for capability: with permissions and instructions granted, the model operates the computer in the background and reads screen information, through DeepSeek Harness, Codex, Claude Code, and OpenCode via DSH CUA, Trycua, and Codex CUA backends. That last clause is the one I could not verify anywhere outside the vendor's page. No third-party harness permission surface was opened, so it enters the draft as a named check, never as a finding.

## What to re-run first

- Pin the 1214 card and license in your records before citing any "Flash" number; the repo updated December 14 and the tag is MIT.
- Rerun the eval subset that gates your deploy — the 1017 figures no longer describe the serving path, and the 1214 figures are vendor-only.
- Recompute cost-per-task at equal output tokens from the pinned rows (off-peak $0.15 in / $0.60 out, peak $0.30 / $1.20 per 1M): the rate card did not move, so any cost surprise lives in token volume, not price.
- Grep every model string, config, and harness adapter for `deepseek-flash` and any legacy names — retired names now resolve to 1214 silently.
- Review harness permissions for computer-use scope before enabling agent frameworks against the new checkpoint.

## Catching the next swap without the changelog

- Watch the changelog and the HF update stamp: repo created December 12, updated December 14 is the exact shape a silent migration takes in metadata.
- Check which checkpoint the AA Index row names — as of my December 15 pull it lists 1017 variants only, with no 1214 row, so an Index update is itself a tripwire.
- Ask whether the old checkpoint can still be pinned: I found no buyer-facing pin mechanism in any opened doc, and that absence is the audit gap.

## Source map

| Claim (as stated in body) | Pinned source (link + capture) | Label | Tier | Freshness + recheck |
|---|---|---|---|---|
| `deepseek-flash` now served by V4.1-Flash-1214; calling method and pricing unchanged; jointly trained NVIDIA + Ascend 950DT | Changelog entry 2026-12-14 (`dossier/raw/ds-changelog.html`, retrieved 2026-12-15; freeze re-pull identical bytes) | vendor-claimed mechanism | T1 | 2026-12-14; freeze recheck passed (bytes identical) |
| Release 2026/12/14; "API calls remain unchanged"; proprietary gap conceded; two internal benchmarks named | News post news261214 (`dossier/raw/ds-news.html`, retrieved 2026-12-15) | vendor-stated | T1 event / T3 figures | 2026-12-14; no update at freeze |
| Repo created Dec 12, updated Dec 14; MIT license; image-text-to-text | HF API record (`dossier/raw/ds-hf-api.json`: `license:mit`, `lastModified` 2026-12-14T15:00:11Z) | documented fact | T1 | stamp unchanged at freeze |
| MODEL VERSION DeepSeek-V4.1-Flash-1214; legacy names served by 1214 at Flash price; rates off-peak $0.15/$0.60, peak $0.30/$1.20 per 1M | Pricing page (`dossier/raw/ds-pricing.html`, retrieved 2026-12-15; freeze re-pull identical bytes) | documented fact | T1 | 2026-12-15; freeze recheck passed |
| Deltas TB 4.1 61.1, Science 46.5, SWE-sweep 13.1, OSWorld 83.3*, THU-Math 65.7 (Claude Code harness; *offline 82-task subset; THU private 65); before-values brief-carried, not visual bars | Changelog Pareto section (same capture) | vendor-claimed, unverified | T3 | no independent rerun at freeze |
| AA Index names 1017 variants only; no 1214 row (numeric 1214 hits are float fragments) | AA providers leaderboard full-text search 2026-12-15 (`dossier/raw/aa-lb.html`) | negative finding (method note) | — | recheck at commissioning of follow-ups |
| No buyer-facing 1017 pin mechanism in opened docs | Full-text search of changelog + news + pricing captures 2026-12-15 | not established | — | recheck on vendor docs change |

Numeral inputs for visuals: deltas and rates above, recomputed in-script from the stored values in `visual-input/deepseek-flash-1214-silent-swap-inputs.json` (never hand-copied).

Companion notebook line: pins and verification notes for this article live in the run record (`02-evidence.md`), not in the prose above.

## What changes the judgment

The swap is an ops event wearing a benchmark announcement: same ID, same price, new checkpoint, vendor-only gains. I keep the computer-use permission review in the checklist as a check to run, because the vendor names the backends while no third party confirms the surface — and the check is labeled exactly that way (J1a). I keep all five delta rows in-body, each flagged vendor-only with the harness caveat, because the caveats are the story (J2a). I name the tripwire explicitly — changelog, card stamp, Index row — because a generic "watch vendor pages" tells an operator nothing to grep (J3a). I open with the quiet migration, not the mechanism, because the silence is the finding (J4a). What would change the judgment: an independent rerun of a headline cell, a pinned 1017 escape hatch, or a measured cost-per-task delta at equal output tokens. Last line / boundary: nothing here tells anyone which model is better — the most I can say is what changed under the name, what to re-run, and what signal catches the next swap.
