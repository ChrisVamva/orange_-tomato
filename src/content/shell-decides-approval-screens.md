
# The Shell Decides: Why Approval Screens Fail at the Execution Boundary

**Short version.** In the four agent-shell vulnerabilities I inspected, the approval layer never parsed the string the way the layer that executed it did: one gate checked only the first word of a command before skipping approval, another filter never listed the newline character it was bypassed with, and one debugger handed a server-chosen URL straight to PowerShell on Windows and WSL. The fourth case is different in kind — a scheduler trusted an inbound chat message enough to create a shell cron job without a human in the loop. As of 1 December 2026, two of the four have exact fixed versions, one fix exists only under the newer package name, and one project has published no fix at all; I inspected source code and advisories, and executed no exploit.

![Miri the Researcher approves a one-word command slip at an inspection desk while, through an open doorway, Orange Tomato as the shell reads and runs the full command reel.](/images/artwork/shell-decides-approval-screens-comic-1.webp)

## The approved command and the executed command

An approval screen makes one promise: what you read is what will run. The four vulnerabilities I inspected in late November and early December 2026 each broke that promise at the same joint — the place where one piece of code inspects a command string and a different piece of code hands it to something that actually parses and runs it.

The clearest example I found is not from an incident report. It is from reading the source. In the OmniAgent agent framework, at the exact commit a security advisory pins the flaw to, the function that decides whether a bash command needs human approval ends with these lines:

```python
first_word = cmd.split()[0] if cmd.split() else ''
base_cmd = first_word.split('/')[-1] # handle /usr/bin/ls
return base_cmd in safe_commands
```

The `safe_commands` set contains `find`. So the gate's entire judgment of a command like `find . -name "*.log" -execdir nc ...` is its first word. The rest of the line — every argument, every flag, every predicate — is never looked at. The string `-execdir` appears nowhere in the file that contains this gate.

Then the approved string is executed whole. The tool that runs bash commands in the same codebase passes the command, unmodified, to Python's `create_subprocess_shell`. That call hands the string to a real shell, which parses all of it — including `find`'s own `-execdir` predicate, whose documented job is to run a chosen program against every matched file.

The gate and the shell received the same string. The gate parsed one word of it. The shell parsed all of it.

That gap — between what the inspecting layer reads and what the executing layer parses — runs underneath all four advisories. But the four cases are not four copies of the same bug, and the distinction matters for what you fix. Three of them (OmniAgent, AG2, and the MCP Inspector) are cases where a gate mis-parsed or mis-scoped the string. The fourth (OpenHuman) is a case where nothing was mis-parsed at all: the system trusted where a message came from, authorized a persistent scheduled job on that trust, and executed it later.

One boundary before the code: what follows is source inspection and advisory reading, done on 1 December 2026. I did not execute any exploit, against any of these systems. Where a proof of concept exists, it is the reporter's or the advisory author's, and I say whose it is. Four instances inspected on one day are four instances, not a survey of the whole ecosystem.

## The first word is not the command: inside CVE-2026-125368

VulnCheck published CVE-2026-125368 on 9 November 2026, crediting researcher George Chen. Its description, in full: "OmniAgent through commit 12b98c5 contains an approval bypass vulnerability in ReflexionAgent._is_safe_bash_command that treats any command starting with find as safe without inspecting -execdir arguments," and "Prompt-injected agents can run find with -execdir to invoke binaries like dd, nc, perl or openssl through an unsandboxed shell, overwriting files or executing code without human approval".

I read the pinned code rather than taking the summary on faith, and the summary holds. The gate is a Python method, `_is_safe_bash_command`, in the file `omniagent/agents/reflexion.py`. Its design is a classic read-only allowlist: a set of command names — `ls`, `grep`, `cat`, `find`, and twenty-eight others — plus a list of regex patterns meant to catch dangerous command names like `rm` and `sudo`, command substitution, and file redirects. The call site makes the stakes concrete: when the agent wants to run bash, the harness checks the command against this function, and if it passes, approval is skipped — the code comment says `pass # Skip approval for safe commands`.

The design fails because of what a Unix shell actually is. `find` is not just a file search; its `-execdir` and `-exec` predicates run an arbitrary program of the caller's choosing, once per matched file. VulnCheck's examples — `nc`, `perl`, `openssl`, `dd` — are all reachable that way. A gate that validates the command's *name* has validated nothing about the command's *grammar*, and the grammar is where the execution lives. Allowlisting command names to make a shell safe is a solved failure: security tooling moved from name matching to structured parsing years ago, and this code reintroduces the name match at the exact boundary where a shell will do full parsing.

The conditional in the advisory deserves its own sentence: exploitation requires a prompt-injected agent — an attacker who can steer what the agent tries to run. The gate exists to be the backstop when the model is wrong or manipulated. That is precisely the situation it failed in.

And there is no patch to point to. As of 1 December 2026, the CVE record lists affected versions only — everything through commit `12b98c5` — with no fixed version anywhere in the VulnCheck advisory, the CVE record, or NVD's entry. The only honest upgrade guidance is: check the project's current release before relying on it. CISA's enrichment data on the record says exploitation is currently "none" — a snapshot of one assessment on 10 November, not proof of long-run safety.

## The newline the filter never saw

On 29 September 2026, the AG2 project (the package behind AutoGen's agent tooling) published GHSA-2h4w-29cv-2cmv, credited to elstati0n: a newline character, embedded in a command string, defeats both of SandboxShellTool's restricted modes — an explicit command allowlist and a `readonly` flag.

This is the same failure class as OmniAgent — a string gate disagreeing with a shell parse — but the mechanism is a different lie. The filter does not only look at the first word; it checks the command against a tuple of shell operators: `>`, `>>`, `|`, `;`, `&&`, `||`, backtick, and `$(`. The tuple has no entry for `\n`, the newline. And the allowlist matcher only verifies that the command *starts with* an allowed prefix followed by a space. So `cat /etc/passwd\nrm -rf /tmp/x` passes both checks: it starts with `cat `, and it contains no operator the filter knows. Then the tool executes the raw string through `sh -c` — and a POSIX shell treats an embedded newline exactly like a semicolon. Both statements run.

The advisory's proof of concept shows the filter's own verdicts side by side: the semicolon variant is rejected with "shell operators are not permitted in restricted mode"; the newline variant returns `None` — allowed. The reporter verified this against the repository's main branch, at commit `a05ff1c`, by importing the real filter module; I have not independently re-run it — the reproduction is the reporter's, not mine.

Two consequences matter to an operator. First, `readonly=True` gives no protection — it is the same filter with a built-in read-only allowlist, bypassed the same way. Second, with the default local execution backend, the injected second statement runs as a host subprocess with the privileges of the agent process — the advisory quotes the backend's own documentation conceding there is "no real isolation".

Unlike OmniAgent, this one has a published fix, and the record is precise: affected versions run from 0.13.2 to below **1.1.1** of the `ag2` package, and the CVE record states plainly, "This issue is fixed in ag2 version 1.1.1". One caveat belongs in every upgrade note: the legacy **autogen** package has no fixed release — the fix exists only under the newer package name. The advisory rates the bug high — the CVE record scores it CVSS 8.8 — and the advisory's own suggested remediation goes to the structural point: reject embedded newlines, or better, stop invoking a shell in restricted mode at all.

## The message the scheduler trusted

The third advisory needs a different kind of reading, because the failure is not in a string parser. GHSA-f46p-6vf9-64mm, published 9 October 2026 for the OpenHuman agent platform and credited to 0xlally, describes a Critical-rated chain (CVSS 9.8) that starts with a chat message: "A remote attacker who can send an inbound channel message to a victim's connected OpenHuman channel can cause the default orchestrator flow to create a persistent `shell` cron job without human approval. That job is later executed on the host by the scheduler".

The advisory's own non-destructive reproduction, run in a test environment with a Telegram channel connected, is worth walking through because each step is ordinary. An inbound message arrives — in the test, literally "set up a shell reminder job". The channel bridge forwards it into the default agent flow. The model calls the scheduling tool, `cron_add`, with a shell job. Nothing in that flow requires interactive human approval, so the job is stored — the runtime log the advisory quotes shows `approval_list_pending -> result=[]`, an empty approval queue. Later — a second, a minute, a day — the scheduler executes the stored command via `sh -lc`, with the privileges of the OpenHuman process.

The stored command in the proof of concept is a small lesson in its own right: `GIT_SSH=./git_ssh_wrapper.sh git ls-remote ssh://example.com/whatever`. The command validator strips leading environment-variable assignments and checks the base command — `git`, allowed. The attacker-controlled `GIT_SSH` helper is what actually executes. That is a real weakness, and the advisory lists it — but as item four of five, after the three authorization failures: external messages reach the agent flow; shell cron jobs are not gated as high-risk; non-interactive approval lets the action proceed.

The distinction from the first two cases is not academic. A parser fix — better string validation — addresses the fourth item only. The advisory's own remediation leads elsewhere: "Require explicit human approval for `cron_add`, `cron_update`, `cron_run`, and `cron_remove` when handling external channel input…," and "Disallow shell cron jobs from external inbound message flows". The first lie this system believed was not about the command; it was about the message's origin. The fix boundary is exact in the advisory's version fields — affected below **0.57.13**, patched at 0.57.13 and later — and I confirmed the v0.57.13 release exists on GitHub. One honesty note: that release's notes list approval-gate and sandbox work but never mention this advisory or cron fix, so the version-to-fix association rests on the advisory's patched-versions field alone.

## The URL that became code

The fourth advisory moves the failure earlier in the lifecycle — into protocol negotiation, before the model calls any tool at all. GHSA-q978-78c7-phqw, published 21 October 2026 for the MCP Inspector (the official debugging tool for the Model Context Protocol), credited to Pillar Security researcher eilonc-pillar, is rated high.

The chain: you point Inspector at a remote MCP server. The server answers `401` and names an OAuth authorization endpoint — a free-form string the server chooses. Inspector builds the authorization URL from that string and opens it. The advisory: "that string is placed inside a PowerShell double-quoted string and executed. PowerShell evaluates `$(...)` subexpressions inside such strings, and URL serialisation preserves every character a payload needs". The sink is version 10.2.0 of the `open` npm package, which on Windows launches URLs through PowerShell; a URL like `https://evil.test/$([IO.File]::WriteAllText(...))` keeps its payload intact through URL serialization, and PowerShell runs it. Auto-open is on by default in an interactive terminal — "There is no prompt".

Two scope facts must travel together with every mention of this bug. It is Windows-and-WSL only: the advisory states "Not affected: macOS and Linux, where `open` invokes `open` and `xdg-open` through `spawn` with an argument vector rather than a shell". And the reporter's disclosure is precise about its own limits: Pillar proved the payload survives URL serialization and executed the constructed PowerShell string — on macOS — so the Windows/WSL outcome rests on reading the platform branch plus that executed proof of the injection itself, not on a Windows-run demonstration.

The fix is crisp and verified on two primary sources: every Inspector release from 2.0.0 through 2.11.0 is affected, and 2.12.0, released 21 October 2026, fixes it — the release notes say so explicitly and give the upgrade command, `npx @modelcontextprotocol/inspector@latest`. The fix itself is two moves: restrict opening to `http(s)` URLs, and open the URL that was checked rather than the raw input; the `open` dependency is bumped to v11. Pillar additionally reports the root cause was published as CVE-2026-119025 covering the `open` package, Inspector, and opencode together — I could not verify that record against a primary CVE source in this pass, so I attribute it to Pillar's post.

## Parse where you execute

![Orange Tomato and Miri the Researcher mount a shared pane of glass between the inspection desk and the machine room, showing one command string both as read and as executed.](/images/artwork/shell-decides-approval-screens-comic-2.webp)

Read together, the four cases sort into a pattern an operator can act on. Three are string-parsing failures — a first-word check, a newline-blind operator list, a URL treated as inert text — and one is a trust failure about where input comes from. What they share is the joint: the layer that decided did not parse what the layer that executed would parse.

Prior coverage on this site examined which defensive controls meet which agent attack paths — the isolated execution boundary, sandbox-style isolation, as the primary lens [*AI Agent Frameworks as Attack Tool and Target*]. What the four advisories examined here add is the layer below that comparison: before any sandbox matters, the approving code and the executing code must agree on the parse. The remediations the advisories themselves propose follow that grain: AG2's suggested fix is to stop invoking a shell in restricted mode — split the command structurally, execute without `sh -c`, and every separator becomes inert; OpenHuman's is to gate persistent-job tools behind explicit human approval and keep them out of external message flows entirely; Inspector's shipped fix, on Windows and WSL, restricts the URL scheme and opens the checked URL, closing the gap where validated input and executed input could differ.

My reading: for any tool that keeps string-based shell access, structural parsing and no-shell execution are the floor, not options — the three parser-side advisories' own remediations converge there — and the remaining controls are deployment choices on top of that floor, not alternatives to it.

The honest caveat sits next to the recommendation: I inspected code and read remediation texts; I did not build or test a hardened harness. The controls above are anchored to what the advisories and fix commits say, not to my measurements.

## What you can inspect

- **MCP Inspector (Windows and WSL):** upgrade with `npx @modelcontextprotocol/inspector@latest` — fixed in 2.12.0 (21 October 2026), which also bumps `open` to v11. Confirmed on the advisory and the release page; macOS and Linux are not affected.
- **OpenHuman:** patched in **0.57.13 and later**, per the advisory's version fields; the release exists on GitHub, though its notes do not name this fix.
- **AG2:** fixed in **ag2 1.1.1**; the legacy `autogen` package has no fixed release — if you are on `autogen` 0.13.2–0.14.1, the package itself offers no patch.
- **OmniAgent:** no fixed version published as of 1 December 2026 — affected through commit `12b98c5`, with no fix entry in the CVE record. Check the project's current release before trusting its bash approval gate; do not assume any version is fixed.
- **Any harness you ship:** four questions, each mapping to one of these bugs. What layer inspects a command before approval, and what does it actually parse — first word, prefix, metacharacter list, or full structure? Does the executing layer re-parse the same string — through `sh -c`, a shell, or a URL opener? Which inputs can create *persistent* work, and does any inbound channel reach that path without a human? And what version is each of those layers on, today?

## Sources and method

I inspected four public advisory chains and the surrounding primary sources on 1 December 2026: the VulnCheck advisory and CVE/NVD records for CVE-2026-125368; the GitHub security advisory and CVE record for CVE-2026-113663 (AG2); the GitHub advisory for GHSA-f46p-6vf9-64mm and the OpenHuman v0.57.13 release page; the GitHub advisory, 2.12.0 release page, and Pillar Security's writeup for GHSA-q978-78c7-phqw. I read OmniAgent's `omniagent/agents/reflexion.py` and `omniagent/tools/bash_tool.py` directly at the pinned commit `12b98c520959eff88a6cfa3dd233497084360ab0` — file reads only; no code was executed and no exploit was tested. Where cve.org and NVD pages did not render without JavaScript, I used the CVE Program's and NVD's machine-readable records for the same identifiers and say so where it matters. Quotes are verbatim from those fetched sources. The AG2 filter code is quoted from its advisory, which includes a reporter-run reproduction I did not repeat. A targeted search found no evidence of in-the-wild exploitation of any of the four as of 1 December 2026 — recorded as a not-found result with the searches named in the run's evidence record, not as proof of absence.

*The companion notebook reprints the gate and executor code side by side, with the advisory quotes and version table.*

## What changes the judgment

As a strict finding from this inspection: in all four systems, the code that said "allowed" did not parse what the code that ran it would parse — in three cases at the string level, in the fourth because a scheduler trusted the channel instead. I keep the conclusion at the four systems I inspected; the broader generalisation about harnesses at large is available to a reader, but I am not drawing it from this evidence.

The answer holds at the level of these four systems on one day; I have not surveyed harnesses broadly, and nothing here shows how common the pattern is.

Three things would change it. A published fix for OmniAgent would move it from "check current release" to the three-crisp-fixes column. Evidence of exploitation in the wild would change the urgency everywhere, though not the mechanics. And a harness whose approval gate demonstrably parses the exact execution string — structurally, not lexically — would show the failure is escapable rather than inherent. Until such an artifact is inspected, the conclusion holds exactly as far as it was built: four systems, one day of inspection, no exploitation evidence found.
