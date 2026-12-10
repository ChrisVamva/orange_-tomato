# M365 Write Tools Flipped to Needs Approval

**Short version.** I read Claude's Microsoft 365 connector doc live on December 10: write tools that were still blocked by default were turned on and set to Needs approval on December 9, unless an admin had set them — or the whole connector — to Blocked, with HIPAA-enabled orgs excluded from the exceptions. I found no public tenant census and no established misuse incident, so the exposure described here is an unaudited default, not a measured breach — the checklist below shows what to verify.

![Two-panel duel: white panel reading Blocked before December 9 2026, dark panel reading Needs approval on or after December 9 2026 across email, calendar, files, and Teams.](/images/artwork/m365-connector-write-defaults-lead.webp)

I checked the "Connect to Microsoft 365" Help Center article on December 10, the day after the change took effect, because the question that matters to an admin is binary: are my tenant's write-tool defaults still what I think they are? The doc answers it in one sentence: "On or after December 9, 2026, write tools that are still blocked by default will be turned on and will require approval, unless your admin has set them, or the whole connector, to Blocked" [C1]. If nobody on your side set Blocked, your default moved without an admin action.

That single sentence is the whole story, and the rest is its perimeter: which tools it covers, which orgs it skips, and the four checks that close the gap.

## What flipped, and when

The flip is dated, not gradual. On or after December 9, 2026, the blocked-by-default write tools switched on in Needs-approval mode [C1]. There is an earlier date in the same doc that must not be confused with it: November 9, 2026. That boundary governs Teams-tool behavior and Always-allow history — an admin-set Always allow on or after November 9, or a connector first added after November 9, means Claude asks by default with Always allow available; orgs that added the connector before the Teams write tools launched in September 2026 may have those tools blocked until the admin turns them on [C4]. November 9 is context. December 9 is the event.

The Always-allow control moved with the same effective date: since December 9, the reader can choose Always allow for any write tool the admin sets to Always allow [C2]. Outside that — and outside "Automatically approve" mode and scheduled tasks, where an Always-allow tool may run without asking — Claude asks first. And a past Always-allow choice can take effect right away, so an old exception can wake up under the new default [C2][C4].

## The four tool groups

The doc's write-tools sections enumerate the surface. Email: "Draft, send, and organize email, including managing categories, inbox rules, and automatic replies" [C5]. Calendar: "Create, update, and delete calendar events, and send invitations to attendees" [C5]. Files: "Create and update files in OneDrive and SharePoint" [C5]. Teams: "Send a Teams chat message, post or reply in a channel, or start a new chat" [C5]. The doc's own summary binds them: with write tools enabled, Claude can "draft and send emails, manage calendar events, create and update files, and send Teams messages (a chat message, a post or reply in a channel, or a new chat), always within your existing Microsoft 365 permissions" [C5].

Two edges narrow the picture, and I keep both inside the checklist's reach. Attachments are not supported in write tools — Claude cannot send, forward, or draft emails with attachments [C6]. On Enterprise plans, the org may additionally block Microsoft Purview sensitivity labels, and labeled-out content stays out of reach [C6].

One wording trap I stepped around while reading: the doc carries two email-scope sentences. The auto-replies variant belongs to the work/school account surface; the Deleted-Items variant ("managing categories and moving messages to Deleted Items") sits in the personal-account section — and a personal account includes neither SharePoint, Teams, inbox rules, nor automatic replies [C5]. Tenant guidance uses the work/school wording only.

## Who is unaffected — and what this is not

Three groups sit outside the flip. Admins who had already set write tools — or the whole connector — to Blocked keep Blocked; the unless-clause is explicit [C1]. HIPAA-enabled orgs are excluded from the Always-allow exceptions: "These exceptions don't apply in organizations that have enabled HIPAA" [C3]. And Free, Pro, Max, and Ultra plans live under a different regime — Claude asks by default outside "Automatically approve" mode, with Always allow available as for any other tool — so the tenant-default story below is a Team/Enterprise matter [C2].

Two readings I refuse for lack of evidence. The first is the census reading: nobody has published how many tenants were still on blocked-by-default on December 9, or whether their admins have audited since [C8]. The second is the incident reading: no in-the-wild misuse is established, and my own feed sweep never ran — the search path was down on December 10 — so its absence here is an open question, not a clean bill [C9]. A secondary write-up is reported to describe the change as "write tools enabled by default," dropping the Needs-approval qualifier; I could not locate the piece, so I cite the official doc as authoritative and leave the characterization out of the claims [C7].

Above all: Needs approval is not blocked, and it is not silent execution either. The consequence is per-action confirmation friction — plus Always-allow drift where past choices reactivate — not auto-send [C1][C2].

## Tenant checklist: what to verify

Four checks, in order, each verifiable in the admin console against the sentences above:

1. **Confirm each write-tool group state.** Walk email, calendar, files, and Teams against the scope strings in "The four tool groups" [C5]. Anything still sitting on the vendor default changed meaning on December 9 — confirm it reads as you intend.
2. **Set Blocked where the org wants it.** The only setting the flip respects is Blocked — per tool, or the whole connector [C1]. If the posture is "no write tools," that choice must be explicit, not inherited from the old default.
3. **Audit Always-allow exceptions.** Past Always-allow choices can take effect immediately, and "Automatically approve" mode plus scheduled tasks let an Always-allow tool run without asking [C2][C4]. Review which tools the admin has set to Always allow and prune the list to what the org means.
4. **Confirm the exclusions.** HIPAA-enabled orgs: verify the exclusion holds rather than assuming it [C3]. Pre-September-2026 connector installs: confirm the Teams tools state, since those may have been blocked until turned on [C4].

Then date-stamp the verification. The Help Center page drifts — I captured it December 10 — so recheck on any admin-console change or misuse report, and treat "blocked by default" as a claim to re-pin after every vendor default change [C1][C9].

## Source map

I read the Help Center doc live on December 10, 2026 (direct fetch, sentence-level extraction); no tenant access, no tool execution, no model runs. Vendor figures stay theirs.

| Claim (as stated in body) | Pinned source (link + retrieval) | Label · Tier | Freshness + recheck |
|---|---|---|---|
| Dec-9 flip: still blocked write tools → Needs approval unless admin set Blocked (tool or connector) [C1] | [Help Center doc](https://support.claude.com/en/articles/15183774-connect-to-microsoft-365) | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| Always-allow choice gated on admin setting; past choices reactivate; auto-approve/scheduled-task behavior [C2] | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| HIPAA-enabled orgs excluded from the exceptions [C3] | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| Nov-9 boundary (Teams Always-allow history, first-time adds); pre-Sept-2026 installs blocked until turned on [C4] | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| Four-group scope: email variants by plan; OneDrive/SharePoint create+update; Teams chat/channel/new chat [C5] | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| Attachments unsupported; Purview label blocks (Enterprise) [C6] | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |

Companion notebook line: figures and pins for this article live in the run record (`02-evidence.md`), not in the prose above.

## Judgment: assume exposure, then verify

My answer to the commissioning question: do not assume admins audited this before it landed, because the change required no admin action to take effect, and the safe posture is to assume the default moved and verify the four groups [C1][C5][C8]. The verification costs four console checks against pinned sentences; the cost of skipping it is per-tool write surface governed by a default nobody chose [C1][C2]. What would change this judgment: a published tenant census showing near-universal pre-set Blocked (collapses the exposure), or an established misuse incident (escalates this from audit checklist to investigation) [C8][C9]. Until either appears, the boundary stands: unaudited default, not measured breach.
