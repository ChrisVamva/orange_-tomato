# What a Fleet of Agents Costs per Session

**Short version.** jcode's published table puts a first headless session at 71.3 MB of RAM and each additional session at about 3.3 MB, with 19.1 ms to first input — vendor-measured figures from an inspectable method, not independently reproduced. The table measures resident memory under five fixed turns, and it says nothing about tokens, wall-clock per merged change, or review burden. I found no independent rerun in the sources I checked, so the numbers are a fleet-planning input to verify on your own hardware, not a total-cost verdict.

![Infographic: jcode's vendor table puts a first headless session at 71.3 MB of RAM and each additional session at about 3.3 MB — versus 169.3 MB for Claude Code and 194.1 MB for Codex CLI — with 19.1 ms to first input; vendor-measured figures with no independent rerun found.](/images/artwork/jcode-cost-of-parallel-agents-lead-infographic.webp)

A coordinator that fans out twenty workers pays about 3.3 MB ×19 for the sessions after the first, plus the first session — and that repeated figure, not the first session alone, is what scales in a parallel workflow. jcode is unusually willing to show its working: the reproduce script sits in the repository next to the claim.

## The claim, with its attribution attached

jcode is a Rust coding-agent harness built for heavy multi-agent development. Its published table reports 71.3 MB for a first headless session and about 3.3 MB for each additional one, against 169.3 MB per additional session for Claude Code and 194.1 MB for Codex CLI in the same vendor test. Time to first input is reported at 19.1 ms, against 596.4 ms for pi and 3,512.8 ms for Claude Code across ten interactive launches.

> **The number: 3.3 MB ×19.**
> **What it means:** A twenty-worker fan-out pays the per-additional-session figure nineteen times over, plus the first session.
> **What it doesn't mean:** It does not cover tokens, wall-clock per merged change, or review burden — the table measures resident memory under five fixed turns.
> **Takeaways:** 1) Budget RAM per session, not the first session alone. 2) Price tokens and review separately from RAM. 3) Treat the vendor figures as attributed until you rerun the script.

Every figure is vendor-measured, and no independent rerun turned up in the sources checked. A secondary write-up of the same table publishes different magnitudes — jcode at roughly 3–5 MB, Claude Code at 220–318 MB — flagged as not independently verified. Direction agrees; magnitudes do not, so a fleet plan built on either set needs a local check.

## What the method actually measures

The benchmark script sums PSS — proportional set size — across each tool's full process tree after five fixed tool-using turns: list files, read a README, search for a string, summarise, confirm. jcode runs as one daemon holding N headless sessions, with its optional memory stack disabled by default so the numbers reflect normal configuration. Claude Code runs as N separate processes. Auth and config are borrowed read-only from the operator's real home.

That design is defensible for the question it asks: what does resident memory look like once swarm workers have been running real turns. It is not a measurement of tokens, of wall-clock per merged change, or of the human review that parallel output commits you to. Five short turns also sit far from a long autonomous run, where context growth and cache behaviour dominate. The method supports a memory-density claim. It cannot support a cost claim.

## Why the number is plausible — and where the trust surface grows

The mechanism behind the figure is a single server process owning the session registry, so additional sessions are mostly control state rather than new runtimes. When agent A edits a file agent B has read, the server notifies B; agents can DM each other, broadcast, and spawn their own swarms. That is the architecture a per-session cost near 3 MB would predict, and it is stated as behaviour in the repository, not as a benchmark result.

Two sibling features widen the trust surface without touching the RAM figure. Self-dev mode lets the agent edit its own source, build and test, then reload its binary mid-session. And the isolation story is narrower than the word "sandbox" suggests: session environment overrides are ephemeral, lost on daemon restart, and credentials remain visible to same-user processes — the project says to supply credentials only to trusted commands. A fleet operator should read those three facts together: density is the pitch, self-modification and shared-user credentials are the price of admission.

## The strongest contrary evidence

The strongest counter to a fleet decision is the absence of the costs that dominate total spend: token prices per session, wall-clock per accepted change, and review load per parallel worker appear nowhere in the inspected sources. Optimise for RAM and pay per-token across twenty sessions, and you have moved the bottleneck, not removed it.

Version velocity compounds the problem. The changelog reaches v1.4.1 dated 2026-12-03, with releases every few days through the second half of the year, and the repository carried 1,133 open issues at the 2026-12-05 snapshot. Neither fact invalidates the table; both mean a figure without a version pin is already drifting.

## What you can inspect

Check before you plan a fleet around these figures:

- bench script revision and jcode version;
- hardware, OS, and session type (headless vs interactive);
- memory stack on or off;
- token cost per session at your model, priced separately from RAM;
- review burden per accepted change, not per generated change;
- an independent rerun of `bench_headless_memory.py` on your own machine.

The script being public is the strongest thing in the vendor's favour. A table anyone can re-run is a hypothesis with an address.

## Source map

No benchmark run, nothing installed, no firsthand measurement; no figure here is my own testing. Machine-cost figures only; they do not extend the AI-Yield article's conclusions.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Harness + benchmark script + changelog | [jcode repo](https://github.com/1jehuang/jcode) README + [bench script](https://raw.githubusercontent.com/1jehuang/jcode/master/scripts/bench_headless_memory.py) + docs, `master` as accessed 2026-12-05 | read from file | T1 | recheck on push |
| Differing figures | secondary blog restatement (counterevidence lead, cited for figures only) | attributed | T3 | 2026-12-05 |

## What changes the judgment

Before you fan out twenty workers, budget resident memory from the table, then price tokens and review per accepted change separately — that is where a fleet plan actually pays. What would change the judgment is token and review costs beside the RAM figures, or a version-pinned table that survives a recheck close to publication. Fast release velocity gives every figure a shelf life.
