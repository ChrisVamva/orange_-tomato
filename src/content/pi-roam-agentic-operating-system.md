# Pi Roam: The Agent Gets an Operating System

**Short version.** Earendil renamed its p4 experiment Pi Roam on 2026-12-21 and tagged v1.11.0 the same day; the landing page says "We've shipped Pi Roam" and labels it Alpha. Pi Roam is a personal server with a worker per session: places hold things, roles grant per-kind ticks, and plugins supply kinds, providers, and tools, including a durable bash-approval gate. There is no npm package yet and the plugin API can break between builds, so today it is an experiment to run, not a platform to build on.

![Infographic: Pi Roam role ladder from Admin to None; session agents are Editor of their own session and at most Participant above, with Send and Stop reserved to people; 44 built-in plugins and 8 recipes counted at v1.11.0; bash approvals strip deny over ask over allow, parked across a restart.](/images/artwork/pi-roam-agentic-operating-system-lead.webp)

Earendil published the name on the same day it shipped the release. The `p4` experiment inside the Pi repository became `apps/roam` on 2026-12-21, the tag v1.11.0 landed that evening, and pi.dev/roam announces the shipment under an Alpha label. An installer script is live and a macOS download is offered. Whether any of it is good is a different question, and nothing in what follows depends on taking the vendor's word for that. The docs, the tree, and one plugin by Pi's own author establish the shape clearly enough to judge the shape.

## What shipped today

The rename commit is unambiguous: "apps/p4 is apps/roam, its package @earendil-works/pi-roam". The release history shows `apps/roam` absent from v1.10.0 (2026-12-11) and present at v1.11.0 (2026-12-21T22:53:41+01:00). The landing page's verb is "shipped"; its label is "Alpha"; both are on the same page. Hold both. The installer at pi.dev/roam/install.sh exists, is a shell script for macOS and Linux, and handles the rename itself: older builds keep a `p4` link until a post-rename build is current. The vendor has done the release mechanics properly and said Alpha out loud. That combination is rarer than it should be.

## One Pi per person

Pi Roam calls itself "an experimental agentic operating system and platform by Earendil Inc.". Each person runs one Pi: a server on their own machine, with one worker per session, built on Chord and Durable, driven by a `pi-roam` command, and used from a browser on desktop and phone. Node 26.15.1 or newer runs it, and the page wants a browser with the Navigation API. The requirements are current-edge, not legacy-friendly, and they are stated plainly.

Places hold things, and a role at a place — Viewer, Participant, Editor, Admin, or None — holds below it, except where a place is Private; what a role permits with a kind of thing are that kind's ticks (Read, Write, Use, …), each given from some role up.

> **The number: 44.** Forty-four built-in plugins ship in the tree at main, counted on 2026-12-22, with 8 plugin recipes beside them. **What it means:** the built-in set is large for a first release, so most operators start from shipped parts, not a blank plugin API. **What it doesn't mean:** 44 counted directories is not a quality or stability claim — the API can break between builds, and use we have not done decides whether the names read as features or inventory. **Takeaways:** (1) inventory is not maturity; (2) judge the server shape and the approval gate, not the count; (3) wait for an npm release before building on the API.

The confinement that matters sits one level down. A session's agents are Editor of their own session and at most Participant on whatever comes from above, "so they see and change only what people gave them". Send and Stop stay people's ticks: another session's agent reaches a session only through the agent-to-agent plugin, the documented exception path. None of this makes an agent safe in itself. It does make the permission question a server question, answered in one place, instead of a scatter of CLI flags and prompt text. Owners, note, "have every power on the Pi and install its plugins". The model bounds agents and guests. It does not bound the owner, and it does not bound a plugin the owner chose to install.

## The approval that survives a restart

The clearest consequence of server-side state is a plugin from Pi's creator, in a repository created on 2026-12-20: bash approvals. You write rules. A command the rules allow runs at once; a denied command is refused; an "ask" command waits until a person answers yes or no on the request card under the call, or in an Inbox. The call stays parked meanwhile, "also across a restart of the server or the session". The README calls the result "an example of a pattern more than a product": a Durable `beforeTool` gate parks the call, raises a request from it, and Things wakes the call when a person answers.

Rule semantics are spelled out with unusual care. The strictest matching rule wins, deny over ask over allow, whatever the order of the lines, so `allow git *` beside `ask git push *` still asks before a push. A command line is split at separators and every part must pass, which closes the obvious `ls && rm -rf x` escape against a deny rule. Unmatched commands fall to an `otherwise` line, defaulting to ask. And then the author undercuts his own mechanism in the same document: "Rules are a convenience, not a sandbox," because `allow find *` also allows `find` with `-exec rm {} +` and `allow echo *` allows redirection into any file. Keep allow patterns narrow, he says. A gate that admits its own limits in its README is worth more than one that advertises a sandbox it does not have, and the durable part is the part worth stealing: the parked call itself, held by the server-side gate until a person answers, rather than a prompt that times out.

## An ecosystem in its first day

The built-in set is large for a first release: 44 plugin directories in the tree at main on 2026-12-22. Whether "built-in" names will read as features or as inventory depends on use we have not done. The community layer arrived within days: a public-address plugin on 2026-12-18, approvals on 2026-12-20, voice and a Discord bridge on 2026-12-21, and a third-party curated awesome-list the same day. That list carries the warning adopters should read first: most plugins were written in December 2026 against Pi Roam 1.10.0 or a local release, and "the plugin API can break between builds".

One distinction prevents a common misread. Pi Roam plugins are not Pi coding-agent extensions. Pi coding-agent extensions do not load in Pi Roam. The CLI remains the pre-existing, separate coding tool; Roam is the server-shaped sibling that appeared this week. Conflating the two would misstate both.

## What Alpha costs

Three frictions are documented by the vendor itself, and they are the price of admission today. First, distribution: "Pi Roam isn't on npm yet," and the approvals plugin points its imports at a local release's tarballs on the machine where it was written. Second, installation: the terminal-install guide is still titled "(planned)" even as it lists built pieces, built manifest, and a built release workflow, while Windows server pieces exist but Radius's enrollment command on Windows "is still its own, marked experimental". Third, stability: a plugin API that "can break between builds" across a server, a worker model, and 44 plugins is churn by definition.

Set against the landing page, those are not contradictions to resolve; they are a release honestly labelled. "Shipped" means the Alpha is downloadable and running in public (a `pi-public-address` plugin appeared on 2026-12-18). It does not mean the package exists, the API is frozen, or Windows terminal enrollment is finished. Readers who treat Alpha as a mood rather than a version property will misjudge both halves.

## Judgment

Buy the shape, rent the software. The shape is genuinely interesting: permissions as server state with downward-flowing roles and people-only Send/Stop ticks; plugins as the unit for apps, kinds, providers, and tools rather than as afterthoughts; and a demonstrated pattern for approvals that park durably inside the tool call instead of timing out in a prompt. Map those onto any harness you run and the gaps in the incumbent design become visible, which is the most a day-one Alpha can honestly offer an operator.

What would change this judgment upward is concrete: an npm release with a stated compatibility policy, an API freeze or at least a deprecation discipline across one minor version, a finished Windows enrollment path, and independent hands-on reports, including hostile ones, on the role model under multi-person use. What would change it downward is equally concrete: churn that breaks the 44 built-ins between minor releases, or a trust story that quietly assumes a single benevolent owner while marketing shared spaces. Until then, run it the way the label instructs: as an Alpha, in a place where a broken plugin costs an afternoon, not a release.

## Sources and method

I read the pi.dev/roam landing page and its install script, and the `earendil-works/pi` repository at tag v1.11.0 (2026-12-21) — the Pi Roam overview, sessions, and install docs, plus the rename and release commits — on 22 December 2026. Tree counts (44 plugin directories, 8 recipes) are my own enumeration of `apps/roam` at main on that date, and drift as the tree changes. The approvals described here are from the plugin author's README (repository created 2026-12-20); I did not install Pi Roam, run a session, or test an approval. Ecosystem dates are GitHub repository metadata as fetched. Where the vendor's pages disagree with each other — shipped Alpha against a "(planned)" install guide and no npm package — both halves are reported as written.
