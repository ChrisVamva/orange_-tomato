# M365 Write Tools Flipped to Needs Approval

**Short version.** I read Claude's Microsoft 365 connector doc live on December 10: write tools that were still blocked by default were turned on and set to Needs approval on December 9, unless an admin had set them — or the whole connector — to Blocked, with HIPAA-enabled orgs excluded from the exceptions. I found no public tenant census and no established misuse incident, so the exposure described here is an unaudited default, not a measured breach — the checklist below shows what to verify.

![Two-panel duel: white panel reading Blocked before December 9 2026, dark panel reading Needs approval on or after December 9 2026 across email, calendar, files, and Teams.](/images/artwork/m365-connector-write-defaults-lead.webp)

On December 10, you open the "Connect to Microsoft 365" console and find write tools that were still blocked by default now live in Needs-approval mode. Is your tenant's write-tool default still what you think it is? The doc answers it in one sentence: "On or after December 9, write tools that are still blocked by default will be turned on and will require approval, unless your admin has set them, or the whole connector, to Blocked". If nobody on your side set Blocked, your default moved without an admin action.

## What flipped, and when

The flip is dated, not gradual. On or after December 9, 2026, the blocked-by-default write tools switched on in Needs-approval mode. There is an earlier date in the same doc that must not be confused with it: November 9, 2026. That boundary governs Teams-tool behavior and Always-allow history — an admin-set Always allow on or after November 9, or a connector first added after November 9, means Claude asks by default with Always allow available; orgs that added the connector before the Teams write tools launched in September 2026 may have those tools blocked until the admin turns them on. November 9 is context. December 9 is the event.

> **The number: November 9 vs December 9.**
>
> **What it means:** On or after December 9, write tools still blocked by default were turned on in Needs-approval mode, while November 9 governs Teams-tool behavior and Always-allow history.
>
> **What it doesn't mean:** It does not establish how many tenants were affected or whether any misuse occurred, because nobody has published a tenant census and no in-the-wild misuse is established.
>
> **Takeaways:** 1) December 9 is the event, November 9 is context. 2) Audit all four write-tool groups against the scope strings below. 3) Set Blocked explicitly where you want no write tools, because only Blocked is respected by the flip.

The Always-allow control moved with the same effective date: since December 9, you can choose Always allow for any write tool your admin sets to Always allow, and a past choice can take effect right away, so an old exception can wake up under the new default. Outside that — and outside "Automatically approve" mode and scheduled tasks, where an Always-allow tool may run without asking — Claude asks first.

## The four tool groups

The doc's write-tools sections enumerate the surface. Email: "Draft, send, and organize email, including managing categories, inbox rules, and automatic replies". Calendar: "Create, update, and delete calendar events, and send invitations to attendees". Files: "Create and update files in OneDrive and SharePoint". Teams: "Send a Teams chat message, post or reply in a channel, or start a new chat". The doc's own summary binds them, always within your existing Microsoft 365 permissions.

Needs approval is not blocked, and it is not silent execution either. The consequence is per-action confirmation friction — plus Always-allow drift where past choices reactivate — not auto-send.

Two edges narrow the picture. Attachments are not supported in write tools — Claude cannot send, forward, or draft emails with attachments. On Enterprise plans, the org may additionally block Microsoft Purview sensitivity labels, and labeled-out content stays out of reach.

One wording trap: the doc carries two email-scope sentences. The auto-replies variant belongs to the work/school surface; the Deleted-Items variant ("managing categories and moving messages to Deleted Items") sits in the personal-account section, which includes neither SharePoint, Teams, inbox rules, nor automatic replies. Use the work/school wording for tenant guidance.

## Who is unaffected — and what this is not

Three groups sit outside the flip. Admins who had already set write tools — or the whole connector — to Blocked keep Blocked. HIPAA-enabled orgs are excluded from the Always-allow exceptions: "These exceptions don't apply in organizations that have enabled HIPAA". Free, Pro, Max, and Ultra plans live under a different regime — with Always allow available as for any other tool — so tenant guidance here is a Team/Enterprise matter.

No tenant census is published: nobody has published how many tenants were still on blocked-by-default on December 9, or whether their admins have audited since. No misuse incident is established: no in-the-wild misuse is established, and the feed sweep never ran because the search path was down on December 10, so that absence is an open question, not a clean bill. A secondary write-up reported to drop the Needs-approval qualifier could not be located, so the official doc stands as authoritative.

## Tenant checklist: what to verify

Four checks, in order:

1. **Confirm each write-tool group state.** Walk email, calendar, files, and Teams against the scope strings in "The four tool groups". Anything still sitting on the vendor default changed meaning on December 9 — confirm it reads as you intend.
2. **Set Blocked where the org wants it.** Per tool, or the whole connector: make "no write tools" explicit, not inherited from the old default.
3. **Audit Always-allow exceptions.** Prune the admin-set Always allow list to what the org means; past choices can take effect immediately.
4. **Confirm the exclusions.** HIPAA-enabled orgs: verify the exclusion holds rather than assuming it. Pre-September-2026 connector installs: confirm the Teams tools state.

Then date-stamp the verification and recheck it on any admin-console change or misuse report: the Help Center page drifts, so re-pin "blocked by default" after every vendor default change.

## Source map

I read the Help Center doc live on December 10, 2026 (direct fetch, sentence-level extraction); no tenant access, no tool execution, no model runs. Vendor figures stay theirs.

| Claim (as stated in body) | Pinned source (link + retrieval) | Label · Tier | Freshness + recheck |
|---|---|---|---|
| Dec-9 flip: still blocked write tools → Needs approval unless admin set Blocked (tool or connector) | [Help Center doc](https://support.claude.com/en/articles/15183774-connect-to-microsoft-365) | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| Always-allow choice gated on admin setting; past choices reactivate; auto-approve/scheduled-task behavior | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| HIPAA-enabled orgs excluded from the exceptions | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| Nov-9 boundary (Teams Always-allow history, first-time adds); pre-Sept-2026 installs blocked until turned on | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| Four-group scope: email variants by plan; OneDrive/SharePoint create+update; Teams chat/channel/new chat | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |
| Attachments unsupported; Purview label blocks (Enterprise) | Same article | vendor-claimed · T1 | 2026-12-10; recheck at freeze |

## Judgment: assume exposure, then verify

Assume the default moved, then verify the four groups: the flip required no admin action, so do not assume your admins audited it before December 9. Until a published census or an established incident changes the stakes, open the console first and decide, group by group, what stays live.
