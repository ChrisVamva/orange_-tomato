# Claude Code v2.1.346: Sandbox, MCP Results, and Re-Checks

**Short version.** Claude Code v2.1.346, published on 11 December, makes the Linux sandbox start your system's `bwrap` and `socat` even when another copy comes first on `PATH` — the release's one explicitly breaking change — while keeping its own program read-only in the sandbox on macOS and Linux and moving large results from background MCP tools into files. The failure to check for does not stop the run: when the sandbox cannot start, commands run unsandboxed unless `sandbox.failIfUnavailable` is set, and on Linux and WSL the CLI says why it could not start. I read the release, the changelog and the commit behind them, then checked the documentation for each mechanism these changes touch; no sandbox and no MCP session were run. No report I found shows a container or CI job broken by this release, and that absence is weak evidence: a job that loses its sandbox still runs.

![Change matrix for Claude Code v2.1.346: the Linux sandbox starts the system's bwrap and socat, Claude Code stays read-only inside it, background MCP results over 50,000 characters go to a file, OpenTelemetry spans gain error fields and tool names, and auto mode re-checks hook scripts; if the sandbox cannot start, commands run unsandboxed unless failIfUnavailable is set.](/images/artwork/claude-code-sandbox-mcp-session-lead.webp)

At 19:54 UTC on 11 December, Anthropic published Claude Code v2.1.346, and one line in it is labelled breaking: on Linux, the sandbox now starts your system's `bwrap` and `socat` even when a different copy comes first on `PATH`.

If you run Claude Code in a container image, a Nix shell, a Homebrew-prefixed environment, or a CI job, that sentence is about your setup. The same release keeps Claude Code's own installed program read-only inside the sandbox, sends background MCP tool results over 50,000 characters to a file, adds fields to OpenTelemetry spans, and has auto mode check scripts that two kinds of hooks run. This is a reading of the release at a pin: what each change does, the check that follows from it, and the point where the sources stop. No incident is reported, and nothing below says one happened.

## What v2.1.346 changed

| Change | What it asks of you |
|---|---|
| Linux sandbox starts the system's `bwrap` and `socat` even if others come first on `PATH`; managed `sandbox.bwrapPath` and `sandbox.socatPath` pick others | Check that your sandbox still launches; if you depended on a specific build, point the setting at it |
| The sandbox keeps Claude Code's own program read-only (macOS and Linux) | Run `npm ci` and package updates outside the sandbox |
| Results from background MCP tools over 50,000 characters are saved to a file | Expect a file reference instead of text; a tool can raise the limit with `anthropic/maxResultSizeChars` |
| `claude mcp get` hides secret header and environment values | Scripts that read those values now get `[REDACTED]` |
| OpenTelemetry spans gain `error.type`, request settings and tool names; failed turns carry the status `error` | Check dashboards and alerts that count error status |
| `OTEL_LOG_SYSTEM_PROMPTS` puts custom and appended system prompts on spans; off by default | Set it only if you want prompt text in traces |
| Auto mode checks Claude's edits to scripts that `PreToolUse` and `PermissionRequest` hooks run | Read any hook script Claude can edit before your next unattended run |
| `claude -p` with text or JSON output exits `1`, not `0`, when a skill or custom command can't build its prompt | CI scripts that treated a failed run as success now see a failure |

Two smaller lines sit beside these: `sandbox.allowNewRepositories` arrives for macOS, letting sandboxed commands clone or create git repositories inside the project, and Linux sandboxed writes to a hidden `~/.ssh`, `~/.aws` or `~/.okta` no longer disappear silently — most such writes now fail with an error. The table reports what Anthropic's changelog says. The commit named with the release, `893f3dd`, updates the changelog and feed only, so it corroborates the notes, not the code.

## The sandbox now starts the system's binaries

Bash sandboxing wraps the shell commands Claude runs in an operating-system limit on what they can write and where they can connect. On Linux and WSL2 it needs two installed programs — bubblewrap (`bwrap`), which builds the restricted view, and `socat`, which a user report describes as the program whose presence enables the sandbox path at all. If you had installed a newer `bwrap` from a package manager, a Nix profile, or a container image built with a specific version, `PATH` order used to decide which copy the sandbox found.

The changelog changes that default: the sandbox now looks for the system's copies first, whatever `PATH` says. ([Changelog, 2.1.346](https://code.claude.com/docs/en/changelog)) The escape hatch is older than the release: `sandbox.bwrapPath` and `sandbox.socatPath` are managed settings from 2.1.133 that point the sandbox at an absolute path, and the settings reference says Claude Code uses the path both for the startup dependency check and when it wraps each sandboxed command. ([`sandbox.bwrapPath`](https://code.claude.com/docs/en/settings-reference#sandbox-bwrappath)) The changelog and that reference do not quite agree on what an unset path does: the changelog says the system copies win over `PATH`, while the entry still describes the unset default as finding `bwrap` on `PATH`. The behaviour the release announces is the one to plan for. That the reference has not caught up is an inference, not something either record says.

What happens when the sandbox does not start is the part that decides what a broken job looks like, and the default is not a stop. When the sandbox cannot start — the platform does not support it, or the dependency check fails — Claude Code runs commands unsandboxed. `sandbox.failIfUnavailable` changes that; its default is `false`. ([`sandbox.failIfUnavailable`](https://code.claude.com/docs/en/settings-reference#sandbox-failifunavailable)) Since 2.1.341 the CLI says why the sandbox could not start on Linux and WSL, and the run still proceeds without it. ([Changelog, 2.1.341](https://code.claude.com/docs/en/changelog)) An earlier user report, opened in April 2026 and closed the same day, describes the state before that message: the no-`socat` case "silently skipped", with "no indication that commands are running unsandboxed". ([Issue #49018](https://github.com/anthropics/claude-code/issues/49018)) Put beside the resolution change, that gives a specific case to check: a host whose chosen copy worked while the system copy is missing. That step is an inference from the two records, not a statement either one makes.

The check is small, and it has two outcomes. Run `/status`: from v2.1.327 it shows a "Sandbox not running" line with the reason when the sandbox is unavailable. ([Require a working sandbox](https://code.claude.com/docs/en/sandbox-setup#require-a-working-sandbox)) If it is running, ask whether anything in your setup cared which binary was used — a pinned build in a CI image, a vendored copy on an air-gapped host — and set the managed path if so. If it is not running, commands are already executing unsandboxed: fix the dependency, or set `failIfUnavailable` so the next run fails instead of proceeding without it.

That is also why the missing-report evidence here is weak. A job that loses its sandbox still runs; the message since 2.1.341 explains why the sandbox did not start, and the work continues without it. Whether a run was sandboxed is something to check, not something a passing job tells you. The searches recorded in the source map support "nobody wrote it up in the places searched", not "nobody is affected".

Containers deserve a separate sentence, because they are where this question gets confused. A user report filed before this release describes Claude Code running as a non-root user inside Docker failing to start the `bwrap` sandbox entirely, on a nested-user-namespace error at `/proc/self/setgroups`; it was closed as not planned after going stale, not fixed. ([Issue #48304](https://github.com/anthropics/claude-code/issues/48304)) That is a different failure. If your container already could not run the sandbox, this release does not change that; if you placed a custom `bwrap` on `PATH` to work around something, the release stops consulting it. Neither case is reproduced here.

## The read-only program and the install you run outside

The second sandbox change keeps Claude Code's own program read-only from inside the sandbox, on macOS and Linux. The operator consequence is procedural rather than functional: a project that installs Claude Code or the Agent SDK as a dependency cannot run its install from inside the sandbox. Run `npm ci`, or the package update, outside it. ([Changelog, 2.1.346](https://code.claude.com/docs/en/changelog))

Nothing in the release suggests runtime use inside the sandbox is the casualty; the limitation is on the install step. Separately, the release improves npm 12 installs: when npm skips Claude Code's install script, the error now names the command that fixes it and `claude` exits with status `126`.

## What a background MCP result over 50,000 characters becomes

> **The number: 50,000 characters.**
> **What it means:** a successful MCP text result larger than that is written to a file, and the conversation receives a reference to the file instead of the text. From this release, that includes results from background MCP tools — the one sentence that made the behaviour new. **What it doesn't mean:** that the limit is new, that it is a token limit, or that `MAX_MCP_OUTPUT_TOKENS` raises it. The threshold is character-based, it is documented as the default persist-to-disk threshold, and it predates this release.
> **Takeaways:** check whether the MCP tools you depend on declare `anthropic/maxResultSizeChars`; size server output against characters, not tokens; and when a result arrives as a path, open the file rather than assuming the content was lost.

The threshold is not new. A documented issue reported the same ~50,000-character cut at Claude Code 2.1.283, established that it is character-based rather than token-based, and was closed as completed once the documentation covered it. ([Issue #97622](https://github.com/anthropics/claude-code/issues/97622)) The ceiling is not 50,000: a tool that declares `anthropic/maxResultSizeChars` raises its own threshold up to 500,000 characters, and that annotation shipped in 2.1.91. ([MCP output limits](https://code.claude.com/docs/en/mcp#raise-the-limit-for-a-specific-tool))

What a session sees afterwards is a file reference where the content used to be, and the model can read the file back if it has a tool that opens files. Whether compaction or downstream steps behave differently when a large result arrives this way is **not established**: the changelog describes where the content goes, not what changes later, and no report I found describes a compaction regression.

## What your OTEL spans carry now

If you export telemetry, the release adds `error.type`, request settings and tool names to OpenTelemetry spans, and failed turns now carry the status `error`. The changelog's own instruction is the useful one: check dashboards and alerts that count error status, because a turn that used to count one way may now count another. ([Changelog, 2.1.346](https://code.claude.com/docs/en/changelog))

System prompts on spans are a separate switch. `OTEL_LOG_SYSTEM_PROMPTS` puts custom and appended system prompts on trace spans in terminal and SDK sessions, and it is off by default — set it if you want prompt text in traces. ([Changelog, 2.1.346](https://code.claude.com/docs/en/changelog))

That privacy trade is the part to decide on purpose. A span that carries a system prompt carries whatever your team put in it, and the documentation is explicit that opt-in content variables are what move prompt text into a tracing backend.

## The hook-script check, and where the released statement ends

The last change is the one most likely to be paraphrased wrongly. The changelog says auto mode now checks "Claude's edits to scripts that your `PreToolUse` and `PermissionRequest` hooks run" — not every edit to every hook file, and not the hook configuration itself. ([Changelog, 2.1.346](https://code.claude.com/docs/en/changelog)) The operational reading: if Claude can edit a script one of those hooks executes, auto mode re-checks that edit instead of inheriting trust from the script's earlier state. If your hook scripts live in a shared template, a plugin or a dependency, that is the class to look at.

Can it break a configuration that works today? **The sources do not establish that.** No report of a broken hook configuration surfaced, and the changelog describes a check, not a failure. The useful action is to read the scripts your hooks run and know which ones Claude can edit; the released statement is the boundary.

The previous release belongs here as a boundary, not a sequel. The published v2.1.345 article covers the auto-mode approval surface — approvals from skills, commands and agents, and sandboxed Bash — and the 2.1.346 check is about scripts, not approval defaults. The earlier article is the place to look for those.

## What you can inspect

- The sandbox itself: run `/status` and read the sandbox line. "Sandbox not running" means commands are executing unsandboxed; `failIfUnavailable` turns that into a startup failure instead.
- Which `bwrap` and `socat` the sandbox starts: confirm it launches, then check whether a custom path is set in managed settings.
- The install step: look for a `npm ci` or package update that runs inside the sandbox and move it out.
- Your MCP tools: list which ones can return more than 50,000 characters, and which declare `anthropic/maxResultSizeChars`.
- Your telemetry: read the span attributes your dashboards key on, and decide `OTEL_LOG_SYSTEM_PROMPTS` on purpose.
- Your hooks: open the scripts that `PreToolUse` and `PermissionRequest` run and note which ones Claude can edit.

## Source map

| Claim | Source | Label / tier | Freshness |
|---|---|---|---|
| v2.1.346 published 11 December, 19:54 UTC; the release page renders "11 Dec 19:54" and the release feed records `2026-12-11T19:54:56Z`; commit `893f3dd` is the changelog and feed update | [Release v2.1.346](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) · [Release feed](https://github.com/anthropics/claude-code/releases.atom) · [commit 893f3dd](https://github.com/anthropics/claude-code/commit/893f3dd) | Vendor record / vendor commit, T1 | Pinned 2026-12-13 |
| Sandbox starts the system's `bwrap`/`socat` (breaking); read-only program; background MCP results over 50,000 characters; `claude mcp get` redaction; OTEL span fields; `OTEL_LOG_SYSTEM_PROMPTS`; hook-script check | [Changelog 2.1.346](https://code.claude.com/docs/en/changelog) | Vendor statement, T1 | Pinned 2026-12-13 |
| `OTEL_LOG_SYSTEM_PROMPTS`: the changelog adds it (off by default); the monitoring reference's variable table lists `OTEL_LOG_USER_PROMPTS`, `OTEL_LOG_TOOL_DETAILS`, `OTEL_LOG_TOOL_CONTENT` and `OTEL_LOG_RAW_API_BODIES` but not this variable, and prompt text otherwise reaches spans through `OTEL_LOG_USER_PROMPTS` under detailed beta tracing. The discrepancy is unresolved | [Changelog 2.1.346](https://code.claude.com/docs/en/changelog) · [Monitoring](https://code.claude.com/docs/en/monitoring-usage) | Vendor statement against vendor documentation, T1 | Pinned 2026-12-13 |
| 50,000-character default threshold; `anthropic/maxResultSizeChars` up to 500,000; independent of `MAX_MCP_OUTPUT_TOKENS` | [MCP output limits](https://code.claude.com/docs/en/mcp#raise-the-limit-for-a-specific-tool) | Vendor documentation, T1 | Pinned 2026-12-13 |
| `sandbox.bwrapPath`/`sandbox.socatPath`: managed absolute path, Linux and WSL2, used for the startup check and each wrapped command; added in 2.1.133 | [Settings reference](https://code.claude.com/docs/en/settings-reference#sandbox-bwrappath) · [Changelog, 2.1.133 section](https://code.claude.com/docs/en/changelog) | Vendor documentation, T1 | Pinned 2026-12-13 |
| When the sandbox cannot start, commands run unsandboxed unless `sandbox.failIfUnavailable` is `true` (default `false`), and the run proceeds; the CLI says why the sandbox could not start since 2.1.341; `/status` shows a "Sandbox not running" line from 2.1.327 | [Settings reference](https://code.claude.com/docs/en/settings-reference#sandbox-failifunavailable) · [Require a working sandbox](https://code.claude.com/docs/en/sandbox-setup#require-a-working-sandbox) · [Changelog, 2.1.341](https://code.claude.com/docs/en/changelog) | Vendor documentation, T1 | Pinned 2026-12-13 |
| A user report from April 2026: with `socat` absent the sandbox was "silently skipped", with "no indication that commands are running unsandboxed" | [Issue #49018](https://github.com/anthropics/claude-code/issues/49018) | User report, T2 — describes the state before 2.1.341 | Opened and closed April 2026; closed as duplicate |
| Sandboxing is not a security boundary; hooks and local MCP servers run outside it | [Bash sandboxing](https://code.claude.com/docs/en/sandboxing) | Vendor documentation, T1 | Pinned 2026-12-13 |
| Non-root Docker containers failing to start the bwrap sandbox on a nested-user-namespace error; closed not planned | [Issue #48304](https://github.com/anthropics/claude-code/issues/48304) | User report, T2 | Filed before this release; no fix recorded |
| The ~50,000-character threshold is character-based and predates 2.1.346; closed after the documentation updated | [Issue #97622](https://github.com/anthropics/claude-code/issues/97622) | User report with repro, T2 | Reported at 2.1.283 |
| No report found of container/CI breakage, compaction regression, or broken hook configuration from v2.1.346 | Searches 2026-12-13: web queries for v2.1.346 with bwrap/socat/container/CI, for the MCP threshold, and for hook-script breakage. Not searched: the repository's issue list filtered by date, vendor support channels, non-indexed forums | Targeted not-found record — supports "nobody wrote it up in the places searched" | 2026-12-13 |

Companion notebook line: the figures, pins and search record behind the copy live in the run record (`02-evidence.md`), not in the prose above.

## What changes the judgment

My reading of the release is narrow: it is a configuration change with a documented remedy, wrapped in visibility changes. The sandbox line is the only one that can take something away without telling you — a binary you chose stops being consulted, and if what follows is a sandbox that will not start, the commands run anyway unless the sandbox is made to fail. The remedy is still settings rather than a redesign: a managed path for the binary, and `failIfUnavailable` for the failure. The rest of the release either records more (spans), moves content to a file (MCP results), or re-checks an edit (hook scripts). None of it is evidence that a working setup stopped working.

That reading holds only as far as the sources reach, and the weak part is what "no report" means for a failure that still finishes. A report of a container or CI job that failed on 2.1.346 would move the sandbox section from "check this" to "this happened"; a report of a job that ran unsandboxed without anyone noticing would do the same, and would be the harder one to find precisely because the run itself does not fail. A report of compaction behaving differently around large MCP results would move that section the same way, and a patch in 2.1.347 that touches either the sandbox or MCP result handling would replace the advice rather than extend it. Until one of those appears, the honest closing is the one the title asks for: know what changed, know which of your settings decides it, and check those before the next unattended run.
