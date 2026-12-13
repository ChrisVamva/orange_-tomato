# MLflow Trace Isolation: The Tag That Crossed Experiments

**Short version.** Every MLflow release from 3.7.0 through 3.17.x let an authenticated user repoint a trace's `mlflow.artifactLocation` tag at another experiment and read that experiment's trace data and attachments; 3.18.0, uploaded 3 November 2026, blocks the write. I read the advisory, the fix commit, the release notes and the PyPI record on 13 December 2026, and the record does not say what those traces contained — prompts and completions are not established either way. The checks below are what you can verify on your own install.

![Infographic for MLflow trace isolation: an authenticated user repointed a trace's artifactLocation tag at another experiment and the artifact endpoint returned that experiment's trace data and attachments; 3.18.0 refuses the tag write with INVALID_PARAMETER_VALUE and drops blocked tags in the legacy end-trace path; four checks cover version, tag rejection, experiment grants, and the Dependabot gap.](/images/artwork/mlflow-trace-cross-experiment-leak-lead.webp)

Every MLflow release from 3.7.0 through 3.17.x let an authenticated user repoint one trace's `mlflow.artifactLocation` tag at another experiment's stored data. The artifact endpoint then returned that experiment's trace data and attachments. That is the behaviour described in the [advisory](https://github.com/advisories/GHSA-28fh-3wp4-rx6v) published on 2026-12-11. I read that record, its [NVD twin](https://nvd.nist.gov/vuln/detail/CVE-2026-150441), the [pull request](https://github.com/mlflow/mlflow/pull/27031) that fixed it, the [release notes](https://github.com/mlflow/mlflow/releases/tag/v3.18.0) and the [PyPI upload record](https://pypi.org/project/mlflow/#history) on 13 December 2026. The quotations below are checked against those pages, and no package was installed.

The fix is a server-side block on writing that tag, shipped in 3.18.0 on 3 November 2026, 38 days before the advisory. What the record does not say matters as much as what it does: it does not characterise what those traces contained, and it does not report anyone using the path. The list further down is the part a team can settle on its own install.

> **The number:** 3.7.0 to 3.17.2 — 320 days of releases in the affected line, and 38 days between 3.18.0 and the advisory. **What it means:** an authenticated user could point a trace tag at another experiment and read that experiment's trace data and attachments; the fix blocks the write, and the diff adds no check on the read path. **What it doesn't mean:** that anyone used the path in your deployment — no source read here reports exploitation. **Takeaways:** check your version against 3.18.0; confirm the tag write is now rejected; review who can read the experiments whose traces matter.

## What the tag does

MLflow's tracking server sets `mlflow.artifactLocation` when it creates a trace, and uses it to find the trace's stored data. The Python client already treated the tag as immutable — it is listed in `IMMUTABLE_TAGS` — but the set-trace-tag and delete-trace-tag handlers, on both the v2 and v3 surfaces, still accepted it. That disagreement is the bug: the client assumed a rule the server did not enforce.

The fix closes the disagreement in the direction you would want. The server now refuses the write, and the client-side assumption becomes true server-side as well.

A shared experiment store is the setting that matters. Several teams' experiments live in one tracking server, each with its own artifact location, and the trace tag is how the server finds the right one. The boundary between experiments is therefore a lookup the server performs on a tag it controls — the kind of boundary that fails when something else can write the tag.

## What an authenticated user could do

The record's wording is narrow, and it is worth keeping exactly: the actor is an authenticated user, the target is "unauthorized experiments", and the payload is trace data and attachments. The mechanism is a tag overwrite. Set your own trace's `artifactLocation` to another trace's location, then ask the artifact endpoint for the trace data; it returns the other experiment's data and attachments. The record classifies the flaw as CWE-639, authorization bypass through a user-controlled key.

Two boundaries follow from that wording.

The first is the permission model. "Unauthorized" presupposes an authorization boundary. MLflow's authentication layer supplies one: permissions on experiments, with `READ` as the [documented default for all users](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth). A deployment without per-experiment permissions has no boundary for this bypass to cross; one with restrictive grants, `NO_PERMISSIONS` users, or workspace scoping does. The advisory does not say which configuration it was found in.

The second is content. The record says "trace data and attachments" and stops. MLflow's [tracing documentation](https://mlflow.org/docs/latest/genai/tracing/) says a trace captures "the inputs, outputs, and metadata associated with each intermediate step of a request". Both statements are accurate. Neither says what these particular traces held, and the gap stays open: whether prompts or completions were among the data is not established by any source I read, and the record does not use those words.

## Who was in range, and when the fix landed

The range is 3.7.0 through every release before 3.18.0. 3.7.0 reached PyPI on 2025-12-05, and 3.17.2, the last release before the fix, followed on 2026-10-21. That is eleven minor release lines and 371 days between the first affected upload and the advisory.

The fix landed earlier than the advisory suggests. 3.18.0 was uploaded to PyPI on 2026-11-03 and published on GitHub the next morning; 3.18.1 followed on 2026-12-09. The advisory arrived 38 days after 3.18.0's upload, and 49 days after the [fix commit](https://github.com/mlflow/mlflow/commit/ab5bfe944ebfdd10a3910a8150dcd5263e4f6aa6) merged on 2026-10-23. The 3.8.2 release uploaded on 2026-12-10 and the 3.12.1 release uploaded on 2026-12-11 name only `spark_udf`-related fixes. Neither mentions this change, and the record's affected range ends at 3.18.0. The pull request carries a v3.17.3 label, but no 3.17.3 was ever published; 3.18.0 is the first fixed release.

One metadata detail changes what your tooling will tell you. The GitHub advisory page lists no package, marks the affected and patched versions unknown, and states that Dependabot alerts are not supported because the record has no package from a supported ecosystem. The range exists in the description, not in a machine-readable entry on the GHSA record, so Dependabot will not flag it. Whether another scanner matches the CVE is not something this record settles.

## What 3.18.0 changed

The change is small and specific. PR #27031 added `MLFLOW_ARTIFACT_LOCATION` to the server's blocked-tag set. The set-trace-tag and delete-trace-tag handlers now return `INVALID_PARAMETER_VALUE` for it, the same way they already treated `mlflow.trace.spansLocation`. One legacy handler was adjusted so that old clients which send every tag back at end-of-trace do not start failing: blocked tags are dropped rather than rejected. Parametrized tests cover the new rejection on the v2 and v3 handlers.

Two things the commit does not do. It does not add a permission check to the artifact-read path — the diff does not touch it. And it does not scan or clean tags already written, so a trace whose tag was repointed before the upgrade would keep that value — an inference from the diff, not a claim in the advisory. The first is a design choice the diff makes visible; the second is why the record cannot say what happens to a value set before the upgrade.

The severity record is less settled than the label suggests. GitHub marks the advisory High and displays CVSS v4 7.1. NVD carries CVSS v3.1 6.5 as its primary score, MEDIUM, with v4 7.1 secondary, and it has not yet published its analysis. The two numbers are one submission from the CNA, VulnCheck, scored under two CVSS versions — GitHub surfaces the v4 value, NVD's primary entry is the v3.1 value — so the gap is a presentation difference, not two independent assessments. Neither record reports exploitation, and the EPSS estimate on the advisory page is a forecast, not a report of use.

## What you can inspect

1. **Your version.** `mlflow` at 3.18.0 or later carries the fix; 3.18.1 is current. Anything from 3.7.0 through 3.17.x is in the affected line.
2. **The rejection, on a test trace.** Attempt to set or delete `mlflow.artifactLocation` on a trace that is not carrying anything you care about. On 3.18.0 or later the request should fail with `INVALID_PARAMETER_VALUE`. On an affected version it will succeed — which is the vulnerability, so do not try it on a real trace you mean to keep.
3. **Tags set before the upgrade.** The record does not answer what happens to an `mlflow.artifactLocation` tag set before 3.18.0; no source read here says whether such a value is honoured after the upgrade.
4. **Who can read what.** In a basic-auth or RBAC deployment, review the grants on the experiments whose traces you treat as sensitive; the documented default for all users is `READ`, and workspace scoping and roles change the picture.
5. **Your scanner.** Because the advisory has no package entry, Dependabot will not raise it. Track `CVE-2026-150441` against your installed version by hand.

## Source map

I read these records on 13 December 2026; no package was installed, no tracking server was started, and no trace was written or read. Vendor statements stay the vendor's.

| Claim | Source, label and tier | Freshness |
|---|---|---|
| Advisory identity, dates, description, unreviewed status | [GHSA-28fh-3wp4-rx6v](https://github.com/advisories/GHSA-28fh-3wp4-rx6v) and [NVD CVE-2026-150441](https://nvd.nist.gov/vuln/detail/CVE-2026-150441) — vendor-disclosed, T1 | 11 Dec; recheck on NVD analysis or record update |
| Affected range 3.7.0 to before 3.18.0 | The advisory description — vendor-disclosed, T1 | recheck at freeze |
| Fix content: blocked tag, `INVALID_PARAMETER_VALUE`, legacy drop | [PR #27031](https://github.com/mlflow/mlflow/pull/27031) and commit [`ab5bfe9`](https://github.com/mlflow/mlflow/commit/ab5bfe944ebfdd10a3910a8150dcd5263e4f6aa6) — vendor source, T1 | recheck at freeze |
| 3.18.0 release note line and date | [v3.18.0 release](https://github.com/mlflow/mlflow/releases/tag/v3.18.0) — vendor-claimed, T1 | recheck at freeze |
| Upload timestamps for 3.7.0, 3.17.2, 3.18.0, 3.18.1 | [PyPI JSON](https://pypi.org/pypi/mlflow/json) — package index, T1 | recheck at freeze |
| Severity split and NVD analysis status | GHSA page and NVD record — published scores, T1 | recheck on NVD analysis |
| No package entry; Dependabot unsupported | GHSA page — platform metadata, T1 | recheck at freeze |
| Trace contents and permission model | [Tracing overview](https://mlflow.org/docs/latest/genai/tracing/) and [authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth) — vendor documentation, T1 | recheck at freeze |
| Maintenance lines list no fix for this issue | v3.12.1 and v3.8.2 notes — vendor-claimed, T1 | recheck at freeze |
| Payload contents not stated; no exploitation reported | GHSA and NVD descriptions, PR and release notes — targeted not-found | recheck before release |

Companion notebook line: the claim IDs, pins and quote checks live in the run record (`02-evidence.md`), not in the prose above.

## What changes the judgment

The record supports one reading: the boundary failed because a client-side assumption was not enforced by the server, and the fix enforces it at the write. That reading does not depend on the severity score. It does not depend on anyone having exploited the path. Three things would change it: a published exploitation report; a later advisory showing the read path still honours a tag that something else can set; or a deployment where the fix is present and a repointed tag is still served.

My reading is that the known route is closed in 3.18.0, and that the permission review is the standing action: who can read which experiments is the boundary that remains yours to set. The record does not answer what happens to tags set before the upgrade, and it does not report anyone having used the path. What would change this: an exploitation report, or a later advisory showing the read path still honours a tag that something else can set.
