# The LAN-Trusted MCP Server Your Browser Can Drive

**Short version.** I opened seven of the eight December advisories against the Nextcloud MCP server at their primary records and found the worst lets any web page you visit start an MCP session on a default single-user deployment and call its tools as you. The reporter proved the session takeover chain and explicitly marked the write-tool step inferred rather than executed. Version 0.264.0 patches all eight — and changes the defaults that caused the worst of it. What I did not verify: the eighth advisory's record, and whether untrusted data can reach the flagged orjson dependency.

![Checklist of five Nextcloud MCP server settings with vulnerable-default and fixed values, plus the dynamic-registration and version-boundary notes.](/images/artwork/nextcloud-mcp-lan-trust-wave-lead-infographic.webp)

> **The number:** 0.263.0 or earlier affected; 0.264.0 patches all eight December advisories and changes defaults.
>
> **What it means:** every default single-user deployment reachable from a browsing machine was exposed to the demonstrated chain; the upgrade itself refuses browser clients by default, so list their origins.
>
> **What it doesn't mean:** that a write was ever demonstrated end-to-end — the reporter states the write step is inferred; or that the Critical-labelled dependency is reachable — exploitability is explicitly unconfirmed.
>
> **Takeaways:** 1) Check the five settings below against your deployment. 2) Upgrade to 0.264.0 — the first version covering all eight — expecting the new default refusals. 3) If you cannot upgrade now, apply the reporter-confirmed interim configuration.

If you run a self-hosted Nextcloud MCP server the way its own docs suggest — single-user BasicAuth, on your trusted home or office network — a web page you open in another tab can start an MCP session on that server and call its tools as you, reading and writing your Nextcloud data. The trusted network does not protect you, because the path in is your own browser.

## The exposure in one paragraph

The server's `/mcp` endpoint performs no client authentication in this mode: one set of Nextcloud credentials is shared by every caller. Its defaults answer cross-origin browser requests generously: any origin is allowed, credentials ride along, every header is accepted and exposed — including the session id header — and DNS rebinding protection is off. The reporter who disclosed this showed the chain working against a default install: a preflighted cross-origin request is accepted, an initialize call returns a readable session id, and from there tool calls follow. The affected population is every default single-user deployment reachable from a machine where someone browses the web — which includes the operator's own workstation.

## What was proved, and what was inferred

I want to be precise here, because the advisory itself is. Two steps were executed and shown: the credentialed preflight accepted from an arbitrary origin, and the cross-origin initialize returning a session id the page can read. The third step — an actual write-tool call — was not executed. The reporter's own words: "I did not execute a write tool call; this step is inferred from 1 and 2". The inference is a short one: with a live session id and accepted tool-call requests, nothing in the observed behavior distinguishes a read from a write. But it remains an inference, and this piece records it as one.

The same record carries its own counter-test. With rebinding protection on and the allowed-hosts and allowed-origins lists set to values that match nothing, Origin-bearing requests get 403, a forged Host gets 421, and clients without an Origin header — terminals, scripts, Claude Code — keep working at 200. Browser Local Network Access prompts (Chrome/Edge 142 and up, recent Firefox) reduce but do not remove the risk. That configuration is also the can't-upgrade-yet fallback discussed below. The advisory further notes the rule these defaults break: the MCP Streamable HTTP transport (2025-11-25) requires servers to validate the Origin header and answer 403 when one is present and invalid.

## Check your deployment

Five settings decide whether the above applies to you:

1. Which version you run — 0.263.0 or earlier is in the affected range; 0.264.0 is the first release covering all eight December advisories.
2. Whether `/mcp` has client authentication in your mode — single-user BasicAuth has none by design.
3. Your `CORS_ALLOW_ORIGINS` value — the vulnerable default is `*`, and on 0.264.0 an empty value now means no origin rather than `*`.
4. Whether credentials and all headers are exposed cross-origin — the vulnerable default exposes both, including the session id.
5. Whether DNS rebinding protection is on — it defaults off in the affected range.

Two OAuth scoping rules matter if you use login flows rather than BasicAuth. With dynamic client registration off — the default — the OAuth bypass below does not apply to you. But setting `ENABLE_DCR=false` is not the restriction it looks like: when the upstream identity provider offers dynamic registration, the proxy can still admit a downstream client, and no consent screen names that client — demonstrated in the reporter's mock setup with a read-only outcome.

## The 0.264.0 boundary, and what it changes

Version 0.264.0 is the fix boundary for the worst advisory: it affects 0.263.0 and earlier, 0.264.0 patches it. And 0.264.0 changes defaults rather than documenting around them — the release notes mark it breaking: browser-based clients such as MCP Inspector are refused by default and need their origin listed; `CORS_ALLOW_ORIGINS` no longer defaults to `*`; the server refuses to start with a `*` origin while Host checking is on; and browser origins on `/mcp` plus wildcard CORS are stopped by default. If you upgrade and use a browser-based client, expect to list its origin explicitly — that refusal is the fix working, not a regression.

The worst advisory sits inside a wave of eight, published December 11–12: one critical, two high, three moderate, two low, with fixes spread across 0.259.1 through 0.264.0 — so a partial upgrade can leave part of the wave open, and 0.264.0 is the first version covering all eight. The other six, each verified at its primary record: an OAuth authorization bypass that fires only with dynamic registration on (High, CVSS 8.0; fixed 0.262.1); the downstream-registration bypass above (Moderate; fixed 0.263.0, which also refuses first-connect self-registrations unless registration is enabled); Collectives pages readable despite tag exclusion across four code paths, with full excerpts via semantic search where it is enabled (`ENABLE_SEMANTIC_SEARCH=true`) (Moderate); a transitive orjson dependency carrying unpatched critical flaws — with the reporter's own caveat that real-world exploitability is unconfirmed because nobody has shown untrusted data reaching orjson here (Critical label, unconfirmed reachability; dependency excluded in 0.259.1); a WebDAV search-scope traversal, wire verified, filed Low with its server-side bound stated as open (worst case 4.3); and a copy-without-system-tag exclusion bypass (Low). One further December moderate is attested by the maintainer/index split but its record ID was not confirmed in the sources opened for this piece; it is listed as unverified rather than described.

## Limits, and what changes the answer

Three boundaries stay visible. First, no exploitation in the wild is claimed in any record opened for this piece — the advice here is pre-exploitation hardening, and an exploitation report would change its urgency. Second, the eighth advisory's record is unverified as above. Third, a December 14 follow-up (Collectives-tag pages readable through WebDAV file tools, tested against 0.266.1) postdates the wave and is tracked separately, not folded into the eight. Earlier advisories — the earlier management-API password issue, the November guard canonicalization — are distinct and already filed elsewhere.

Per deployment state, the documented positions are these. On 0.264.0 or later with default settings: the browser-driven path is closed by default, and the remaining work is the settings check above plus the OAuth scoping rules if login flows are in use. On 0.263.0 or earlier with default settings and browser reachability: exposed to the demonstrated chain, with 0.264.0 the documented upgrade target — noting the upgrade itself changes defaults, so browser-based clients need explicit origins afterward. Unable to upgrade now: the reporter-confirmed interim configuration (rebinding protection on, allowed hosts and origins set to match nothing) blocks browser-origin requests while leaving non-browser clients working.

## Source map

| Claim (as stated in body) | Pinned source (link + capture) | Label | Tier | Freshness + recheck |
|---|---|---|---|---|
| No client auth on /mcp in single-user BasicAuth; CORS `*` + credentials + all headers exposed; rebinding protection off | GHSA-5cvw-hfjj-2qxp, Summary + Details (opened 2026-12-15) | tested mechanism | T1 | published Dec 12; freeze recheck unchanged |
| Credentialed preflight accepted from any origin; cross-origin initialize returns readable session id (tested v0.203.0 defaults) | Same record, PoC steps 1–2 | direct observation | T1 | published Dec 12; freeze recheck unchanged |
| Write-tool call inferred, not executed (reporter's own words) | Same record, PoC step 3 | explicit non-finding | T1 | quote character-identical at review |
| Every default single-user deployment reachable from a browsing machine is in scope; trusted-network restriction does not help | Same record, Impact | vendor-stated impact | T1 | published Dec 12; freeze recheck unchanged |
| Rebinding on + match-nothing allowlists → Origin 403, forged Host 421, no-Origin clients unaffected; Local Network Access prompts reduce but not remove the risk | Same record, Mitigation (+ reviewer-confirmed advisory note) | reporter-confirmed | T1 | no change at freeze |
| Servers MUST validate Origin, 403 when present-and-invalid | MCP Streamable HTTP transport 2025-11-25 (advisory-cited; spec section independently opened at review) | cited norm | T1 | stable spec text |
| Affects ≤0.263.0, patched 0.264.0; 0.264.0 changes defaults (browser clients refused, no `*` default, empty means none, refuse `*` + host-check, stop wildcard CORS) | v0.264.0 release notes + CHANGELOG §v0.264.0 (opened 2026-12-15) | documented fact | T1 | released Dec 12; wording unchanged at freeze |
| Eight advisories Dec 11–12 (1 critical / 2 high / 3 moderate / 2 low); fixes 0.259.1–0.264.0; 0.264.0 first covering all eight; eighth record ID unverified | Repo advisories index + maintainer wave record (opened 2026-12-15) | maintainer/index stated | T1/T4 | eighth ID recheck on new publication |
| OAuth authorization bypass with DCR on (High, CVSS 8.0); fixed 0.262.1; DCR off (default) unaffected | GHSA-98wv-hmmw-hq35 + CHANGELOG v0.262.1 | documented fact | T1 | no change at freeze |
| ENABLE_DCR=false bypassed when upstream IdP offers DCR (mock setup, read-only outcome); fixed 0.263.0 | GHSA-hwc8-r2vh-vwjg + v0.263.0 release notes | documented fact | T1 | no change at freeze |
| Collectives tag-policy bypass, four code paths, excerpts via semantic search; orjson transitive dependency, exploitability unconfirmed; SEARCH-scope traversal filed Low; copy-without-tag bypass (Low) | GHSA-xr7x-q6q3-hm48, GHSA-4cp4-cfhh-fjr3, GHSA-hm6h-w267-3m7j, GHSA-m5xx-5qj9-c2h4 (all opened 2026-12-15) | documented fact + stated bounds | T1 | no change at freeze |
| No exploitation in the wild claimed | All records opened | negative finding | — | recheck on exploitation reports |

Numeral inputs for visuals: the <=0.263.0 / 0.264.0 boundary and the five checklist rows above, recomputed in-script from the stored values in `visual-input/nextcloud-mcp-lan-trust-wave-inputs.json` (never hand-copied).

Companion notebook line: pins and verification notes for this article live in the run record (`02-evidence.md` and `dossier/`), not in the prose above.

## What changes the judgment

The wave is a defaults story wearing an eight-advisory trench coat: one browser-driven chain with a worked PoC, plus scope that only a full upgrade to 0.264.0 closes. I keep the proved/inferred line in the body, not a note, because the reporter's own sentence is the most load-bearing honesty in the record. I keep the advice conditional per deployment state rather than a single upgrade directive, because the fix itself breaks browser-client setups that don't list origins. I subordinate the Critical-labelled dependency below the demonstrated High, stating the label with the unconfirmed-reachability caveat in the same breath, because a label without a path is not the story. I state the seven-of-eight verification openly, because a wave count with a hidden gap would be the kind of thing this site exists to catch. I keep the interim-configuration box, because the reporter confirmed it on the same deployment and some readers cannot upgrade today. What would change the judgment: an exploitation report, a defaults-changing follow-up release, or confirmation that untrusted data reaches orjson. Last line / boundary: nothing here tells anyone their deployment is safe — the most I can say is which settings decide it, what fixed it, and what is still open.
