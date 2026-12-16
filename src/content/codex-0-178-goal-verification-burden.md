# Codex 0.178.0 Moves Approval to the Goal and Expands the JSON Log

**Short version.** I read the 0.178.0 release notes end to end: `/goal` moves the approval point from each turn to the goal itself, and `exec --json` now reports the tool calls, hook prompts, and subagent activity that were previously missing. What the notes do not give you: any soak record for `/goal`, a completeness claim for the JSON surface, or performance deltas against 0.177.4. The pin advice below expires the day a 0.178.1 or 0.179.0 stable lands.

![Timeline of Codex releases from 0.177.4 to the 0.178.0 Latest pin with pre-releases toward 0.180, listing what moved — /goal, exec --json, /status — and the pin-expiry boundary.](/images/artwork/codex-0-178-goal-verification-burden-lead-infographic.webp)

> **The number:** 0.178.0 — Latest stable as of December 15, 22:13 UTC, first since 0.177.4, with alphas running toward 0.180.
> **What it means:** `/goal` moves approval from each turn to the goal plus its outcome, and `exec --json` reports the tool calls, hook prompts, and subagent activity it previously missed.
> **What it doesn't mean:** that `/goal` has soak, that the JSON surface is audit-complete, or that 0.178.0 is a settled pin — none of those records exists yet.
> **Takeaways:** review the goal statement like you reviewed each turn; branch scripts on the JSON but keep manual review for audit-shaped claims; pin 0.178.0 with the expiry written down.

On December 15 the Latest stable tag on `openai/codex` moved to `rust-v0.178.0`, released 22:13 UTC three days after `rust-v0.177.4` (December 12, 21:59). As of my December 16 pull no 0.178.1 or 0.179.0 stable exists — the newest tags are the pre-releases 0.179.0-alpha.5 and 0.180.0-alpha.2 — so 0.178.0 is the current pin with a dated expiry, not a settled baseline. I read the release page because the question it raises is sharper than its feature list: when the loop stops asking you and the log starts telling you more, what exactly are you still responsible for checking?

The approval point moves first. In supported chats you run `/goal` on its own, then send the task; `/persistent` toggles Persistent mode, and `Tab` steers the current turn even while it sleeps. One line in Bug Fixes carries the operational weight: `codex exec` now waits for an active goal's follow-up turns before returning the final answer. The reviewable artifact is therefore no longer each step — it is the goal statement you wrote plus the outcome the loop reached, and the goal statement deserves the scrutiny per-turn approval used to get. Nothing in the notes describes soak, failure modes, or where Persistent mode is unsafe to leave on; that record does not exist yet.

The log surface grows second. `codex exec --json` reports previously missing tool calls, hook prompts, and subagent activity, and it labels warnings so scripts can distinguish them from errors. That is a real observability gain for anyone tailing JSON instead of transcripts — but "previously missing" is a relative phrase, not a schema, and the notes make no completeness claim. Until the field set is pinned against actual output, the JSON stream is a better log, not an audit trail.

The rest of the surface matters to two narrower readers. If you run Cloud chats on Windows, they now open through the experimental `/agents` integration, with `$` selecting uploaded, built-in ChatGPT, or installed-plugin skills — experimental by label, so production-readiness is not established. If you watch spend or statusline, `/statusline` offers a custom MCP footer in local chats with no experimental flag and no restart, and `/status` shows monthly spending for supported providers and gateways with warnings at 70% and 85% of the limit. If you run sandboxes or MCP servers, Linux and macOS sandboxes keep protected workspace metadata read-only when writable folders overlap, Unix hosts get child-process cleanup for local MCP servers at shutdown or failed startup, and the exec server handles up to 32 concurrent requests per connection with file changes and stdin writes still ordered. One context line for everyone else: new chats default to GPT-6.3 Astra for eligible consumer and business accounts with no model configured, switchable per thread without changing the saved default.

Then the lines that change existing loops. Switching, resuming, or forking chats now preserves each chat's permissions and workspace folders, and Codex holds queued prompts when it cannot confirm a permission change after reconnecting; `codex exec resume` and `exec fork` retain the saved model, provider, and reasoning effort unless overridden, and both append piped input to an explicit prompt. Anyone whose scripts or habits relied on the old behavior — permissions reset on switch, prompts flowing through a reconnect — should recheck those paths before trusting them under 0.178.0.

## What to verify before you adopt

- Read the goal statement as the approval: `/goal` runs follow-up turns on its own and `exec` waits for them, so review what you asked for and what came back, not the steps between.
- Pin 0.178.0 only with the expiry written down: current Latest stable as of December 16, void the moment 0.178.1 or 0.179.0 stable lands, with alphas shipping roughly daily toward 0.180.
- Keep manual log review for anything audit-shaped until the `exec --json` field set is pinned against real output; use the warning labels for script branching today, not for compliance claims.
- Recheck switch, resume, fork, and reconnect paths if your loop depends on them — the preservation and prompt-holding behavior is new, and the old behavior is what your muscle memory trusts.
- Treat Windows Cloud chats via `/agents` as experimental until the label changes; confirm `/status` spending coverage for your provider before relying on the 70%/85% warnings.

## Sources and method

Desk research only; nothing installed, nothing run, nothing spent. I opened the `rust-v0.178.0` release page and read the New Features, Bug Fixes, Documentation, and Chores sections with their PR links; I read the releases index for the supersession check and the `rust-v0.177.4` page for the prior-stable date — all pulled December 16 and quoted verbatim in the run record. PR bodies were not opened and are cited as trace locators only. An operator-report search for `/goal` stability and `exec --json` completeness was attempted but the search tool was unreachable, so those unknowns are recorded as not established, not as negative findings. Still open: `/goal` soak, JSON completeness, deltas versus 0.177.4, `/agents` readiness, and any stable newer than this pull.

## Source map

| Claim | Pinned link | Label | Tier | Freshness |
|---|---|---|---|---|
| 0.178.0 released 15 Dec 22:13, Latest; 0.177.4 released 12 Dec 21:59 | `github.com/openai/codex/releases/tag/rust-v0.178.0`; `.../tag/rust-v0.177.4` | Vendor release record | T1 | Pulled 2026-12-16 |
| Supersession: newest tags 0.179.0-alpha.5, 0.180.0-alpha.2, both pre-release | `github.com/openai/codex/releases` index | Vendor release index | T1 | Pulled 2026-12-16 |
| `/goal` + `/persistent` + `Tab` steering; new chats default GPT-6.3 Astra | 0.178.0 notes, New Features §§1–2 | Vendor release notes | T1 | 2026-12-15 |
| `exec` waits for active goal turns; resume/fork retention; permission preservation + prompt holding | 0.178.0 notes, Bug Fixes §§1–3 | Vendor release notes | T1 | 2026-12-15 |
| `exec --json` gains tool calls, hook prompts, subagent activity, warning labels | 0.178.0 notes, New Features §6 + PR #66906 | Vendor release notes | T1 | 2026-12-15 |
| `/agents` experimental Cloud chats; `/statusline` no-flag footer; `/status` 70%/85% warnings | 0.178.0 notes, New Features §§3–5 | Vendor release notes | T1 | 2026-12-15 |
| Protected metadata read-only; MCP child-process cleanup; exec-server 32 concurrent | 0.178.0 notes, Bug Fixes §§5–6; Chores §2 | Vendor release notes | T1 | 2026-12-15 |

Companion notebook line: figures and pins live in the run record (`02-evidence.md`), not in the prose above.

## What changes the judgment

Version 0.178.0 is a supervision trade, not a supervision discount: the loop takes on follow-up turns and the log takes on missing events, while the operator keeps the goal statement, the outcome check, the pin expiry, and every audit-shaped claim. I adopt `/goal` only with a reviewed goal and an outcome check, because the notes give behavior lines but no soak record — the approval moved, the scrutiny did not. I use `exec --json` for script branching but not for audit, because "previously missing" names a delta, not a schema, and the field set is unpinned. I pin 0.178.0 with the expiry written down rather than waiting for 0.179.0, because alphas are landing roughly daily and a dated pin is checkable while an undated one rots. What would change the judgment: a `/goal` soak report, a deep-read field set, or a 0.178.1/0.179.0 stable landing.

