
# Claude Code's Auto Mode Got Stricter

**Short version.** I read Claude Code's v2.1.345 changelog and found auto mode now checks sandboxed Bash commands like any other, so configs that used to auto-approve them silently stop working. You should re-check your ask rules, hook approvals, and managed settings before your next unattended run — but I tested none of this, so everything below is the vendor's statement, not my observation.

![Two-panel infographic: 'before' and 'after' bars for version 2.1.345 beside a permission dial marked '2', tagged 'same release'.](/images/artwork/claude-code-auto-mode-tightening-lead-infographic.webp)

## Opening

Something changed in auto mode, and you notice it the way operators always notice approval changes: a run that used to proceed now stops and asks. I started from that question after reading Claude Code's [v2.1.345 changelog](https://code.claude.com/docs/en/changelog) entries — two of them, in the same release, both tightening what auto mode approves without telling you first.

I read the changelog's v2.1.345 section and the sandboxing doc's permission-modes sections, desk research only — no sandbox runs, no approval-flow testing. What follows is what the vendor states, where your configs silently change meaning, and the one re-check I take from it.

## The two changes, in the vendor's words

First, sandboxed shell commands. [The changelog says](https://code.claude.com/docs/en/changelog) auto mode now checks them like any other: "`sandbox.autoAllowBashIfSandboxed` no longer approves them, and an ask rule on all of `Bash` asks for them too". If you relied on the sandbox as an implicit approval — sandboxed, therefore auto-approved — that reliance ends at this version.

Second, hook approvals. [The changelog says](https://code.claude.com/docs/en/changelog) "auto mode ignores approvals from hooks of skills, commands and agents; hooks in your settings and plugins can still approve". If a skill, command, or agent you installed grants approvals through its hooks, auto mode no longer counts them. Your own settings hooks and plugin hooks still count — which is exactly why the breakage is silent: some approvals keep working while others stop, depending on where each hook lives.

> **The number:** two approval paths narrowed in one release — sandboxed Bash and skill/command/agent hook approvals — against a baseline where the sandbox alone used to imply approval. **What it means:** every sandboxed Bash call now needs an explicit rule or a human; approvals that used to arrive via a skill's hooks stop arriving. **What it doesn't mean:** that your prompts got stricter everywhere — settings and plugin hooks still approve. **Takeaways:** re-check bare `Bash` ask rules; audit where each hook approval lives; re-read managed `sandbox` and `permissions` settings before the next unattended run.

## Before and after: which configs silently change meaning

You don't need a new policy so much as a re-read of the one you have. This is the matrix I now keep next to my settings:

| Config | Before v2.1.345 | After v2.1.345 |
|---|---|---|
| [`sandbox.autoAllowBashIfSandboxed`](https://code.claude.com/docs/en/changelog) | Approved sandboxed Bash in auto mode | No longer approves them |
| Bare ask rule on all of `Bash` | Skipped for sandboxed commands | Asks for them too |
| Hook approvals from skills, commands, agents | Counted in auto mode | Ignored |

What did not change matters just as much, because it bounds the re-check. Content-scoped ask rules still force prompts for sandboxed commands, deny rules still block, and [hooks in your own settings and in plugins can still approve](https://code.claude.com/docs/en/changelog) — see also the [sandboxing doc's modes section](https://code.claude.com/docs/en/sandboxing). So the failure you are looking for is specific: runs that stall or newly prompt where the approval used to come from the sandbox itself or from an installed skill's hooks — not a general tightening of every rule you wrote.

## Admin follow-ups in the same release

Three additions ride along, and I keep them secondary: the identity sign-in is confirmed in the Admin Console doc, while the two managed settings stay changelog quotes until their reference wording lands. For organizations managed in Anthropic's Enterprise Admin Console, v2.1.345 adds Workforce Identity (Vertex AI) and Microsoft Entra ID (Foundry) sign-in, replacing gcloud or az. Two managed settings arrive with it: `permissions.webFetchAllowRulesSkipAsk`, which fetches allowed sites without asking even when a rule asks about all others, and `sandbox.allowManagedExcludedCommandsOnly`, which reserves sandbox exclusions to admins — all per the [v2.1.345 changelog](https://code.claude.com/docs/en/changelog). If you administer a fleet, these are your follow-up reads — after the auto-mode re-check, not instead of it. A same-release MCP reliability fix (servers skipped for up to 15 minutes after a settings correction) is context only.

## What you can inspect

- The [v2.1.345 changelog section](https://code.claude.com/docs/en/changelog) — the two "Changed auto mode" lines plus the "Added" entries (version pin; release dated Dec 9, confirmed on-page at freeze re-fetch 2026-12-11).
- The [sandboxing doc's modes section](https://code.claude.com/docs/en/sandboxing) — auto-allow vs regular permissions and which rules still prompt (baseline pinned via pre-change Wayback snapshot; live-doc lag noted, not load-bearing).
- The managed-settings reference — required before the two managed settings graduate from changelog quotes (identity sign-in confirmed in the Admin Console doc).
- Your own settings stack: permission mode, bare vs content-scoped `Bash` rules, where your hooks live (settings/plugin vs skill/command/agent), and the version actually installed.

## Sources and method

Desk research only: I read the official changelog's v2.1.345 section and the official sandboxing doc's permission sections. I ran no agent sessions and tested no approval flow, so every behavior statement below the vendor's name is the vendor's claim, quoted or closely paraphrased — vendor figures stay theirs. The strongest contrary frame is structural: release notes state intent, while what you actually see depends on your full settings stack, which I did not touch. Third-party commentary exists but carries no claim here by standing rule. The version pin is v2.1.345 throughout; later releases may supersede any line quoted.

## Source map

| Claim | Link | Label | Tier | Freshness |
|---|---|---|---|---|
| Auto mode checks sandboxed Bash like any other; autoAllowBashIfSandboxed no longer approves; bare Bash ask rule asks too | https://code.claude.com/docs/en/changelog | Official changelog v2.1.345 | Vendor statement | Accessed 2026-12-11; release dated Dec 9, confirmed on-page at freeze 2026-12-11 |
| Auto mode ignores skill/command/agent hook approvals; settings/plugin hooks still approve | https://code.claude.com/docs/en/changelog | Official changelog v2.1.345 | Vendor statement | Accessed 2026-12-11 |
| Workforce Identity / Entra ID sign-in replaces gcloud/az | https://code.claude.com/docs/en/changelog | Official changelog v2.1.345 | Vendor statement | Changelog quote + Admin Console doc confirmation |
| webFetchAllowRulesSkipAsk managed setting | https://code.claude.com/docs/en/changelog | Official changelog v2.1.345 | Vendor statement | Changelog quote only — settings-reference wording owed |
| allowManagedExcludedCommandsOnly managed setting | https://code.claude.com/docs/en/changelog | Official changelog v2.1.345 | Vendor statement | Changelog quote only — settings-reference wording owed |
| Sandbox auto-allow vs regular-permissions baseline | https://code.claude.com/docs/en/sandboxing | Official sandboxing doc | Vendor documentation | Baseline pinned via Wayback pre-change snapshot |

*Companion notebook: the before/after approval matrix with pinned changelog quotes.*

## What I re-check before the next unattended run

My confirmed reading (Chris's answers 2026-12-11, all matching draft defaults): I treat v2.1.345 as an approval-tightening release and re-check auto-approval policy before any unattended run — bare `Bash` ask rules, every approval that arrives via a skill's, command's, or agent's hooks, and the managed `sandbox` and `permissions` settings. No named config is "broken"; each one simply means something narrower now than when it was written. What would change my reading is a hands-on replication on the pinned version: same settings, two versions, my commands — until then the boundary holds at the vendor's words, untested.
