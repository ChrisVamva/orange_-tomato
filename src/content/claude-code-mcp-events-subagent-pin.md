# Claude Code v2.1.349: Operator Pin Check

**Short version.** I checked the official v2.1.349 release, changelog, MCP, runner, and sub-agent documentation. The verified changes require specific MCP, subagent, and workspace-trust checks, but the release timeline does not establish one right pin or prove reliability. Targeted searches leave soak and adoption evidence unestablished.

![Claude Code pin inspection map: MCP events beta with a 30-minute cap, vendor-claimed subagent fixes, self-hosted runner trust, and the 2.1.352 timeline.](/images/artwork/claude-code-mcp-events-subagent-pin-lead-v2-light-lossless.webp)

## Release timeline and pin frame

The official GitHub release records show v2.1.349 was released on 16 December at 18:15 UTC; v2.1.350 at 19:45 UTC; v2.1.351 at 23:15 UTC; and v2.1.352 on 17 December at 18:35 UTC, marked Latest when checked on 18 December. The changes in scope cover MCP event subscription, background subagents, and repository-defined agents on self-hosted runners. [v2.1.349 release](https://github.com/anthropics/claude-code/releases/tag/v2.1.349) [release timeline](https://github.com/anthropics/claude-code/releases) [MCP documentation](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server) [sub-agent documentation](https://code.claude.com/docs/en/sub-agents) [self-hosted runner reference](https://code.claude.com/docs/en/self-hosted-environments-reference)

That sequence matters because v2.1.350 and v2.1.351 say only "Bug fixes and reliability improvements", while v2.1.352 adds later background-subagent fixes and fixes a git regression labeled `(regression in 2.1.349)`—a regression introduced in v2.1.349 and fixed in v2.1.352. The timeline does not by itself establish one right pin for every operator. [release timeline](https://github.com/anthropics/claude-code/releases) [MCP documentation](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server)

> **The number: 30**
> **What it means:** The MCP documentation says a subscription ends after at most 30 minutes when Remote Control is on when you subscribe.
> **What it doesn't mean:** 30 is not a general session timeout or evidence of production readiness.
> **Takeaways:**
> - Check whether Remote Control is enabled before subscribing.
> - Stop a subscription with `/tasks` or by asking Claude to stop it.
> - Exiting Claude Code or running `/clear` also ends it.

## MCP event subscription: what to inspect

Anthropic's release notes and changelog describe MCP event subscription as an opt-in public beta on Pro, Max and Ultra plans. The official docs also say it requires Claude Code v2.1.345 or later, so v2.1.349 is not the feature's minimum version. ([release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.349), [changelog](https://claude.com/changelog/mcp-event-subscriptions-in-claude-code), [MCP docs](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server))

To use it, the docs require a claude.ai sign-in on one of those plans, a local interactive terminal with Code Mode off, no LLM gateway, feature-flag fetching on, an auto-mode-capable model, and an HTTP or stdio server on protocol revision 2026-07-28. claude.ai connectors are not supported yet. ([MCP docs](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server))

To try the documented setup, start a local terminal with `CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1`, ask Claude which events it can subscribe to, and approve the permission prompt. If Claude has no events tool, the docs say to set `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` to `0` and start a new session. To stop, ask Claude to stop it, use `/tasks` and press `x`, or exit/run `/clear`. If Remote Control is on when you subscribe, the subscription ends after at most 30 minutes. ([MCP docs](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server))

The docs also warn that an event can contain prompt-injection text and that Claude can act with your current permissions while you are away. Subscribe only to servers you trust. ([MCP docs](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server))

I present MCP event subscription as optional evaluation only, with the documented setup and risk boundaries and no adoption recommendation. [MCP documentation](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server) [Official changelog](https://claude.com/changelog/mcp-event-subscriptions-in-claude-code)

The beta may change. Targeted issue searches found no production-readiness or soak evidence, so this is not a production-readiness finding. [MCP production-readiness search](https://github.com/anthropics/claude-code/issues?q=%22MCP+events%22+%22production+readiness%22) [soak search](https://github.com/anthropics/claude-code/issues?q=%22v2.1.349%22+%22soak%22)

## Background subagents: fixes and remaining uncertainty

The v2.1.349 release notes claim fixes for Ctrl+C resume, subagents unable to stop background agents, parallel web-fetch fact mixing, cloud-restart background agents, and cancelled scheduled-task display. These are vendor claims, not independent soak evidence. ([release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.349))

The sub-agent docs say background subagents surface every permission prompt in the main session. A lasting answer applies to the whole session, and a background Bash or PowerShell command can outlive the turn; results arrive as a later completion notification. Inspect those prompts and any background commands you leave running. ([sub-agent docs](https://code.claude.com/docs/en/sub-agents#tools-permissions-and-results-of-background-subagents))

Resume behavior is instance- and stop-specific. Each invocation creates a new instance; manually stopped agents do not auto-resume, while transcript or ID-based resume is documented. ([sub-agent docs](https://code.claude.com/docs/en/sub-agents#resume-subagents))

Counterevidence remains: #114644 is a re-raised report of stopped agents that could not be resumed, #111710 reports a Stop button killing a running agent, #95211 reports unpredictable Stop semantics, and #111137 reports Remote Control stopping every background agent. These reports predate v2.1.349 and do not mention it; they do not prove the fixes failed after release, but they also do not prove the fixes hold. ([#114644](https://github.com/anthropics/claude-code/issues/114644), [#111710](https://github.com/anthropics/claude-code/issues/111710), [#95211](https://github.com/anthropics/claude-code/issues/95211), [#111137](https://github.com/anthropics/claude-code/issues/111137))

The cancelled scheduled-task display fix is likewise attributed; #116094 is an open request for task descriptions, not a soak test. ([#116094](https://github.com/anthropics/claude-code/issues/116094))

The concurrent limit also needs a version check. The release note says the default changed from 20 to 64, or 32 with 4 GB or less memory; the current env-vars reference still says `default: at least 20` and requires v2.1.217 or later. Verify your installed version and `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` rather than assuming one default. ([release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.349), [env-vars](https://code.claude.com/docs/en/env-vars))

## Self-hosted runners: workspace trust and repository agents

The v2.1.349 release notes say sessions without workspace trust will ignore a repository agent named like a built-in, such as `Explore`, along with its tool and turn limits; rename it. The sub-agent docs say that with `--trust-workspace false`, v2.1.349 and later ignore a project subagent with a built-in name. ([release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.349), [sub-agent docs](https://code.claude.com/docs/en/sub-agents#built-in-subagents))

The runner reference says `--trust-workspace false` ignores repository `permissions.allow` and `additionalDirectories`, hooks, `model`, and access-granting `sandbox.*` keys. Put needed settings in the host config directory's `settings.json` with absolute paths in `additionalDirectories`. A wrapper or command hook must pass `CLAUDE_CODE_IGNORE_PERSISTED_TRUST` or it can undo `false`. Ignoring hooks requires v2.1.319 or later; ignoring `model` and those keys requires v2.1.339 or later. ([runner reference](https://code.claude.com/docs/en/self-hosted-environments-reference#runner-cli-flags))

Workspace trust is broader than this one flag. Project `permissions.allow` and `additionalDirectories` apply only after you accept the trust dialog. Repository-supplied frontmatter hooks and inline MCP servers are not used in untrusted folders; `.mcp.json` behavior differs in interactive, `-p`, and SDK sessions. Background sessions also check trust and can fail with `Workspace not trusted`. ([permissions docs](https://code.claude.com/docs/en/permissions#project-allow-rules-and-workspace-trust))

Self-hosted environments are a separate public beta on Team and Enterprise plans, off by default, with an Owner enablement path. That is not the Pro/Max/Ultra MCP event plan boundary. ([self-hosted environments](https://code.claude.com/docs/en/self-hosted-environments#availability-and-limitations), [runner reference](https://code.claude.com/docs/en/self-hosted-environments-reference))

Targeted runner searches found no adoption-impact evidence, so the prevalence of this breaking change remains unknown. [self-hosted runner workspace trust search](https://github.com/anthropics/claude-code/issues?q=%22self-hosted+runner%22+%22workspace+trust%22) [self-hosted environments adoption search](https://github.com/anthropics/claude-code/issues?q=%22self-hosted+environments%22+%22adoption%22) [trust-workspace false search](https://github.com/anthropics/claude-code/issues?q=%22trust-workspace+false%22) [v2.1.349 self-hosted search](https://github.com/anthropics/claude-code/issues?q=%22v2.1.349%22+%22self-hosted%22)

## What you can inspect: change-to-action matrix

| Surface and verified change | Operator action | Evidence limit |
|---|---|---|
| MCP events — opt-in public beta on Pro/Max/Ultra; v2.1.345 minimum | Set the experimental events variable in a local interactive terminal; check plan, Code Mode, gateway, model, server protocol and permission mode; stop via `/tasks` or exit/clear | Optional evaluation only, with setup and risk boundaries and no adoption recommendation; public beta and production readiness unknown; Remote Control ends at most 30 minutes |
| Background subagents — release notes claim lifecycle fixes | Inspect main-session permission prompts and background commands; resume by transcript or agent ID; verify installed version and concurrent-limit setting | No post-release soak; open pre-release reports; concurrent default conflicts across sources |
| Self-hosted runners — built-in-named project agent ignored with trust false | Rename the repository agent or move needed settings to host config with absolute paths in `additionalDirectories`; pass `CLAUDE_CODE_IGNORE_PERSISTED_TRUST` in wrappers | Adoption impact unknown; hook/model/sandbox-key changes have version requirements |
| Release timeline — v2.1.350/351 generic fixes; v2.1.352 Latest with later fixes | Recheck the latest release and the changes that affect your setup before choosing a pin | No universal right pin; later releases can change the advice |

## Source map

| Claim | Pinned source | Label | Tier | Freshness + recheck |
|---|---|---|---|---|
| Release timeline and commits | [GitHub release tags](https://github.com/anthropics/claude-code/releases) [latest release](https://github.com/anthropics/claude-code/releases/latest) | vendor-claimed | T1 | Accessed 2026-12-18; recheck on new release |
| Feed/full-page 87-bullet check | [Atom feed](https://github.com/anthropics/claude-code/releases.atom) [full release page](https://github.com/anthropics/claude-code/releases/tag/v2.1.349) | recomputed from source text | T1 | Accessed 2026-12-18; recheck on release edit |
| MCP beta, setup and risk | [MCP documentation](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server) [Claude changelog](https://claude.com/changelog/mcp-event-subscriptions-in-claude-code) | vendor-claimed | T1 | Accessed 2026-12-18; recheck on docs change |
| Subagent fix claims | [v2.1.349 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.349) | vendor-claimed | T1 | Accessed 2026-12-18; recheck on operator evidence or new release |
| Background permission and resume behavior | [sub-agent documentation](https://code.claude.com/docs/en/sub-agents) | vendor-documented | T1 | Accessed 2026-12-18; recheck on docs change |
| Self-hosted built-in-name change and trust flag | [v2.1.349 release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.349) [sub-agent documentation](https://code.claude.com/docs/en/sub-agents#built-in-subagents) [runner reference](https://code.claude.com/docs/en/self-hosted-environments-reference#runner-cli-flags) | vendor-claimed | T1 | Accessed 2026-12-18; recheck on runner or docs change |
| Workspace trust behavior | [permissions documentation](https://code.claude.com/docs/en/permissions#project-allow-rules-and-workspace-trust) | vendor-documented | T1 | Accessed 2026-12-18; recheck on docs change |
| Self-hosted plan beta | [self-hosted environments](https://code.claude.com/docs/en/self-hosted-environments#availability-and-limitations) [runner reference](https://code.claude.com/docs/en/self-hosted-environments-reference) | vendor-claimed | T1 | Accessed 2026-12-18; recheck on plan or admin docs change |
| Operator failure reports | [#114644](https://github.com/anthropics/claude-code/issues/114644) [#111710](https://github.com/anthropics/claude-code/issues/111710) [#95211](https://github.com/anthropics/claude-code/issues/95211) [#111137](https://github.com/anthropics/claude-code/issues/111137) [#116094](https://github.com/anthropics/claude-code/issues/116094) | reported-unverified | T3 | Opened 2026-09-17–2026-12-10; recheck on issue state change |
| Targeted not-found searches | [production-readiness search](https://github.com/anthropics/claude-code/issues?q=%22MCP+events%22+%22production+readiness%22) [soak search](https://github.com/anthropics/claude-code/issues?q=%22v2.1.349%22+%22soak%22) [adoption search](https://github.com/anthropics/claude-code/issues?q=%22self-hosted+environments%22+%22adoption%22) [performance search](https://github.com/anthropics/claude-code/issues?q=%22v2.1.348%22+%22performance%22) [token-scope search](https://github.com/anthropics/claude-code/issues?q=%22MCP+sign-in+not+asking+for+the+scope%22) | targeted-not-found | T3 | Accessed 2026-12-18; recheck on new reports |

*Companion notebook line: the release timeline, exact source excerpts, and targeted search record are linked in the source map above.*

## What changes the pin judgment

The verified timeline does not establish one right pin for every operator. v2.1.349 contains the changes in scope, but v2.1.350 and v2.1.351 add only generic fix language, and v2.1.352 is Latest with additional subagent fixes and a git-regression fix labeled `(regression in 2.1.349)`—a regression introduced in v2.1.349 and fixed in v2.1.352. MCP event subscription also requires v2.1.345 or later, so the feature does not require v2.1.349 specifically. [release timeline](https://github.com/anthropics/claude-code/releases) [MCP documentation](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server) [sub-agent documentation](https://code.claude.com/docs/en/sub-agents)

A pin recommendation is supportable only when the operator's required changes are present in the chosen release and the evidence limits are acceptable. I lead with the release timeline and regression origin, then the matrix; later releases, soak, or adoption evidence would change the conclusion. [release timeline](https://github.com/anthropics/claude-code/releases) [MCP documentation](https://code.claude.com/docs/en/mcp#subscribe-to-events-from-an-mcp-server) [sub-agent documentation](https://code.claude.com/docs/en/sub-agents)
