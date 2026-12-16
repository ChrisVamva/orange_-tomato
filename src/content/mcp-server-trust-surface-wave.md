# Which MCP Server CVEs Are Exploitable by Default?

**Short version.** On 15 December 2026 NVD indexed 36 CVEs against one MCP server package in a three-hour window, and ten components in total now carry a pin-or-audit decision. I checked every record at its primary source: most of the worst cases are not reachable in a default deployment, one vendor's advisory claims "Patched versions v2.23.2" while the tag itself contains no fix, and the oldest advisory in the batch has been public since August. The record below separates what is proved, what is gated, and what is still open — desk research only, no live testing.

![Pin-or-audit map of ten MCP server components: each row gives the component, its fix pin, and the setting to audit, under three header stats — 36 CVEs indexed December 15, none of 46 in CISA's known-exploited catalog, and 0.24.9 above every fix floor.](/images/artwork/mcp-server-trust-surface-wave-lead-infographic.webp)

On 15 December 2026, between 20:21 and 22:20 UTC, NVD published 36 CVEs against the mcp-atlassian package — one batch, three hours, a worst case scored 10.0. The next day the same catalog carried ten components worth of MCP-server flaws, and anyone running one of them faces the same three questions: does my deployment reach this by default, which version closes it, and which setting do I audit?

The honest answer is less dramatic than the count. Of the 36, nine score below 4.0; none of the wave's 46 CVE IDs appear in CISA's known-exploited catalog as of 15 December; and the 10.0 needs two settings that are off by default before an attacker can touch it. What follows is the map, the two cases worth reading closely, the gated rows, and the open questions — each one traceable to a record you can open yourself.

> **The number:** 36.
>
> **What it means:** the number of CVEs NVD indexed against mcp-atlassian on 2026-12-15, in a single batch (20:21–22:20 UTC).
>
> **What it doesn't mean:** 36 fresh discoveries, or 36 paths exploitable in a default install. The four advisories opened from this batch were published between 19 August and 9 December; the other 32 first-disclosure dates were not individually opened, and the wave's severity spread runs 2 × ≥9.0, 15 × 7.0–8.9, 10 × 4.0–6.9, 9 × below 4.0.
>
> **Takeaways:** 1) one pin — **0.24.9 or later** — sits above every fix floor in the wave. 2) the two worst cases each need a non-default precondition before they matter. 3) no wave CVE is in CISA's known-exploited catalog as of 15 December — a bounded negative, not a guarantee.

## The two worst cases — and what each one actually needs

**The 10.0 that isn't there by default.** CVE-2026-152979 lets unauthenticated attackers execute tools because "UserTokenMiddleware never matches the /sse and /messages paths under SSE transport" — and with the fallback on, attackers "can call tools like jira_search over SSE sessions to read, create, and delete Jira and Confluence content using the operator's credentials". The mechanism is precise: `UserTokenMiddleware` never matches the `/sse` and `/messages` paths under `--transport sse`, so requests arrive without identity checks. But two non-default choices are required to get there. The default transport is `streamable-http`, not SSE, and `ALLOW_GLOBAL_CRED_FALLBACK` defaults to false — under which the advisory itself says the bug "yields an error and info-disclosure only". The vendor's workaround is one line: "Do not use --transport sse." If you must run SSE, terminate authentication at a reverse proxy and keep the fallback flag unset. The pin for the whole 36-CVE batch is **0.24.9 or later** (0.24.10 is current).

**The pin that contradicts itself.** ORBIT's operator-role RCE (CVE-2026-152636) comes with two records that disagree. The vendor advisory says patched in v2.23.2; NVD says affected *through* 2.23.2. The tag settles it: the fix commit landed at 17:14 UTC on 12 December, twenty-four minutes after the v2.23.2 release was published at 16:50, and the files are byte-identical to the previous release — the admin gate first appears in **v2.3.1**. Then the trap: v2.3.1 sorts *below* v2.23.2 under semver, so a `>=2.23.2` constraint never selects it. The fix also doesn't split permissions — `rbac.py` is unchanged; it gates three routes (stdio MCP create/update, config writes, adapter class loading) behind admin checks. If you were told to pin 2.23.2, you are still exposed; pin v2.3.1 or verify the commit is present.

## Gated: reachable only through widened config or attacker content

Each of these is real, and each has a named gate — a default stock install is not enough:

- **Shopware (GHSA-6882-8p72-5f2w, 8.1).** A default `shopware/production` install *does* register an unauthenticated MCP endpoint — but exploitation requires either widened `allowed-hosts` or localhost registered as a sales-channel domain, which the advisory says occurs "in some headless, containerised and local deployments". Pin **6.7.17.1 + Security Plugin**; audit `allowed-hosts` and whether any sales-channel domain resolves to 127.0.0.1. No CVE was assigned — GHSA only.
- **context-mode (CVE-2026-150231/32, 7.1/7.2).** Interpreter resolution from a repository directory (Windows) or relative PATH (POSIX), and a deny-rule bypass through shell syntax. Pin **2.0.0 or later** — with a caveat: one cited fix commit first ships in v2.2.5, so 2.2.5+ is the safer floor.
- **Windows-MCP (CVE-2026-154174, 6.0).** A TOCTOU DNS-rebinding race in the Scrape tool's SSRF guard — the attacker needs to control DNS timing. Pin **0.8.7 or later**; the fix shipped 30 September, well before the 3 December advisory.
- **Okta MCP (CVE-2026-135413, 5.9).** Indirect prompt injection through System Log fields such as User-Agent, plus a second path where state-modifying tools skip confirmation when the client doesn't support protocol-level elicitation. Pin **1.1.9 or later**; audit which log fields your admins routinely query.
- **Eclipse Theia (CVE-2026-135219, 7.8).** Workspace-trust preferences are read from workspace settings files, so a malicious repository can switch trust off. Pin **1.78.0 or later**; audit `.theia/settings.json` and `.vscode/settings.json` in any repo you open.
- **@prefecthq/fastmcp-ts (not established).** The brief's nine advisories could not be found at NVD, OSV, GitHub's advisory database, or the repository — five search paths, zero hits. What is established: npm carries fix versions **1.19.0** (14 December) and **1.19.1** (15 December). Treat the scope beyond the named features as unverified; pin 1.19.1+ on the strength of the npm releases alone.
- **Loom for AWS (CVE-2026-150481, 6.0 — not 8.2).** The approval-bypass is **Google-ADK-specific**: AWS states plainly that "Approval policies were enforced for Strands agents but not for Google ADK agents". It needs attacker-controlled content the agent reads. Pin **1.9.0, preferably 1.10.6+**; audit whether any Google ADK agent runs under an approval policy.

One row of the map has no pin at all: **nono** (CVE-2026-152880, 2.3) has no fixed version — and the recheck at commissioning confirms today's v0.84.0 release notes never mention it. The related **stakpak** agent (CVE-2026-153064) is also unfixed, with the project unresponsive to the report; it is local-access only.

## What is NOT established

An unanswered question should be visible, not a footnote:

1. **Exploitation in the wild.** None of the 46 wave and named CVE IDs appear in CISA's KEV catalog as of 15 December — a targeted search, not proof that no one is exploiting them.
2. **The fastmcp-ts advisory record.** Nine GHSAs are claimed; five search paths found none. Only the npm dates are established.
3. **The context-mode fix boundary.** NVD says fixed in 2.0.0; one cited commit first ships in v2.2.5. Both facts are recorded; the exact boundary is not resolved.
4. **ORBIT's distribution channel.** The advisory maps to a pip package that doesn't match the project on PyPI — pins here are GitHub tags, not pip constraints.
5. **Per-component Origin validation.** The MCP specification requires servers to validate the `Origin` header and answer 403 on mismatch, but whether each component in this wave implements it was not tested.

Three brief unknowns are now closed: **0.24.9 does close every fix floor in the 36-CVE batch**; **ORBIT's fix does not split permissions and is not in 2.23.2**; **neither nono nor stakpak has a fix**.

## What you can inspect

In the order the map opened:

1. **mcp-atlassian** — pin ≥0.24.9; audit `--transport` and `ALLOW_GLOBAL_CRED_FALLBACK`.
2. **ORBIT** — pin v2.3.1+ (not 2.23.2); audit operator-role holders and any registered stdio MCP servers.
3. **Shopware** — pin 6.7.17.1 + Security Plugin; audit `allowed-hosts` and sales-channel domains.
4. **context-mode** — pin ≥2.2.5; audit `permissions.deny` rules and interpreter resolution.
5. **@prefecthq/fastmcp-ts** — pin ≥1.19.1 on npm evidence; advisory scope unverified.
6. **Windows-MCP** — pin ≥0.8.7; audit Scrape-tool usage.
7. **Okta MCP** — pin ≥1.1.9; audit queried System Log fields.
8. **Eclipse Theia** — pin ≥1.78.0; audit workspace settings files.
9. **nono** — no pin exists; audit lockfile namespace keys and avoid yanked packages.
10. **Loom for AWS** — pin ≥1.9.0 (1.10.6+ preferred); audit Google ADK agents under approval policies.

## Source map

| Claim | Record | Type / tier |
|---|---|---|
| TS-W1, TS-W2, TS-CT1, TS-CT2 | NVD CVE API, 36 mcp-atlassian records, indexed 2026-12-15 | Documented vulnerability / primary |
| TS-D1 | GHSA-5j8j (2026-08-19), GHSA-cf68 (2026-11-08), GHSA-3c26 (2026-11-16), GHSA-7cp7 (2026-12-09) | Advisory / primary |
| TS-A1–TS-A3 | NVD CVE-2026-152979; GHSA-5j8j; mcp-atlassian v0.24.10 source | Advisory + source / primary |
| TS-O1–TS-O6 | NVD CVE-2026-152636; GHSA-w4cx; ORBIT tags, releases and file diffs at v2.23.0/v2.23.2/v2.3.1 | Advisory + repository / primary |
| TS-S1, TS-S2 | GHSA-6882-8p72-5f2w (2026-12-15) | Advisory / primary |
| TS-C1, TS-C2 | NVD CVE-2026-150231/32; GitHub compare API for commits 772c31e0, eae6ff3e | Advisory + repository / primary |
| TS-F1, TS-F2 | npm registry `@prefecthq/fastmcp-ts`; five advisory-search paths (0 hits) | Registry + targeted not-found |
| TS-WN1, TS-WN2 | NVD CVE-2026-154174; GHSA-w2p8; GitHub release v0.8.7 | Advisory + release / primary |
| TS-OK1 | NVD CVE-2026-135413 (vendor page 404) | Advisory / primary, vendor link dead |
| TS-T1 | NVD CVE-2026-135219; GHSA-8h5x | Advisory / primary |
| TS-N1, TS-N2, TS-ST1 | NVD CVE-2026-152880, CVE-2026-153064; nono v0.84.0 release notes | Advisory + release / primary |
| TS-L1, TS-L2 | NVD CVE-2026-150481; AWS bulletin 2026-218-AWS (2026-12-15); GHSA-pwhp | Vendor bulletin / primary |
| TS-KEV1 | CISA KEV catalog, 2026-12-15 (46 IDs checked, 0 hits) | Catalog / targeted not-found |
| TS-SP1, TS-SP2 | MCP specification 2025-11-25, transports | Specification / primary |

Pinned copies, the rerun script, and pin dates: `dossier/README.md`.

Companion notebook line: 2026-12-16 · mcp-server-trust-surface-wave · claim IDs in this draft map to `02-evidence.md`; pin tables regenerate via `dossier/build_tables.py`.
## What changes the judgment

The record fixes the pins and the gates; it does not fix how strongly to say any of this. I lead with the 15 December indexing event and state the disclosure spread alongside it, because the indexing batch is the news and the spread is the discipline (J1a). I tell readers plainly to pin v2.3.1+ and flag the semver trap, because a version pin is actionable and commit inspection is the fallback line (J2a). I state the 10.0 first and immediately scope it with the two non-default preconditions, because burying the score undersells the risk to the SSE users who do run that transport (J3a). I keep the fastmcp-ts row in the map with an explicit "not established" verdict, because the acceptance question is per-component and "not established" is a valid verdict for a component in scope (J4a). The freshness issue the Gate 2 card carried — the brief's "all disclosures <=7d old" premise failing for mcp-atlassian and Windows-MCP — rode the card as an open item, was recommended no-return, and was approved with the Gate 2 decision; the body states both dates instead. What would change what is written here: an exploitation report for any wave CVE, the missing fastmcp-ts advisories appearing, a nono fix release naming CVE-2026-152880, or an ORBIT release that resolves the 2.23.2/2.3.1 conflict. Until then, every line above stops where its record stops.
