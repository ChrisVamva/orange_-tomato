# Pydantic AI CodeMode SSRF: the second fix

**Short version.** Pydantic AI's 9 December release closed a path that rebuilt ordinary tool output as a file item, so the next model request would download a local-network URL or have the model provider read an `s3://` object with the application's credentials. The fix is 2.80.0 in `pydantic-ai` and `pydantic-ai-slim` and 0.80.0 in `pydantic-ai-harness`, and the deferred route needs both. I read the advisory, both fixes and the follow-up at source: the CodeMode fix rebuilds a returned file only if the harness passed one in, the deferred path stops reconstructing plain answers, and the 11 December release stopped Pydantic AI's own loaders passing the old compatibility switch. I did not reproduce the vulnerability or run an affected version, and no exploitation or regression is reported in the sources I checked.

![Infographic: a tool result becomes a file item and the next model request fetches it. The 4 November fix recorded files inside the result; the 9 December fix records them in harness state and leaves deferred answers as data. Checks: core 2.80.0, harness 0.80.0, both at least, then check stored history.](/images/artwork/pydantic-ai-code-mode-ssrf-lead.webp)

On 9 December, Pydantic AI fixed a bug that needed no prompt injection. A tool could return a record from an external system, and if that record happened to be shaped like one of the framework's file items, the framework rebuilt it as a file. The next model request then downloaded it or handed it to the model provider as a reference. The core package moves to 2.80.0 and `pydantic-ai-harness` to 0.80.0. Between them they cover a deferred-call route that spans both and a CodeMode route that lives in the harness, so in an install where the harness's pin is not enforced, moving one package without the other can leave a path open. Two days later, 2.81.0 stopped the framework's own loaders from using a compatibility switch that had kept pre-upgrade history behaving the old way.

Three releases across 37 days, one bug class, and a lineage that runs from a history round trip to a sandbox return. The interesting part is not that a file-type collision was possible. It is that the first fix recorded what was real inside the serialized result, and the second moved that record out of the data for CodeMode while stopping plain deferred answers being reconstructed at all. The third removed the place the old rule was still being applied automatically — and that sequence is what decides whether calling the December fix structural is earned.

## The mapping that became a file

Pydantic AI carries files as typed references rather than bytes: `ImageUrl`, `DocumentUrl`, `AudioUrl`, `VideoUrl` and `UploadedFile`. A tool that fetches an image returns an `ImageUrl`; one that produces a document returns a `DocumentUrl`. The next model request either downloads the reference or hands it to the provider. On the download side, a `DocumentUrl` or `ImageUrl` with `force_download='allow-local'` is fetched by Pydantic AI with its private-network block turned off; cloud metadata addresses stay blocked in this path. On the provider side, a non-HTTP URL such as `s3://` or `gs://`, or an `UploadedFile`, is resolved by the model provider using the application's credentials, and the attacker can name any object those credentials can read.

That design assumes the reference is real — that a tool produced a file, not that a tool produced data that happens to spell one. The bug was the difference. `CodeMode` handed tool results into its sandbox as plain data, then rebuilt file items in the snippet's return value. It rebuilt any mapping in the serialized shape of one of the five types. So "a mapping a tool returned as data, a field of such a mapping, or a mapping the snippet wrote itself became a file too".

This is why the advisory matters beyond its score. The assumed attacker has no access to the application and needs no injected instructions. They control data that reaches a tool result, such as something an MCP server or a function tool returns from an external system — and the MCP server and the tools themselves are trusted. A snippet that returns that result unchanged — the pattern the CodeMode documentation shows — is enough. Nothing has to persuade the model of anything.

## Two paths, one bug

The CodeMode path happens inside a run: the snippet calls a tool, the harness brings the result back from the sandbox by validating it against the file types, and the validation went by shape.

The deferred path is a round trip. An external tool call is answered with arbitrary data, and Pydantic AI passes a mapping to the model as JSON. Three paths serialize that answer and validate it back: a `HandleDeferredToolCalls` handler that takes a resume token (and the deprecated `RequestInput`), including a `DeferredToolResults` object passed to `resolve_external_event`; and `delegated_results()` for a sub-agent run with `SubAgents(forward_deferred_calls=True)`. The first route is `pydantic-ai-slim` 2.68.0 and later; the `delegated_results()` route is `pydantic-ai-harness` 0.73.0 and later, which is why the advisory heads this part for both packages. After the round trip, a mapping shaped `{'kind': 'tool-return',...}` came back as a `ToolReturn`, and the file-shaped mappings inside it came back as files.

Both paths turn the same corner: the framework decides what is a file by looking at what the data says about itself.

## What the data could reach

The impact depends on the type the data is rebuilt as. A document or image URL marked `force_download='allow-local'` is downloaded with the private-network block off. For a plain-text document — and for any model that honours the flag — the response body goes to the model provider as part of the conversation. A non-HTTP URL or an `UploadedFile` is resolved provider-side with the application's credentials. Cloud metadata addresses stayed blocked in this path.

> **The number: 6.8.** Pydantic's own CVSS v3.1 score for the advisory: network, high complexity, no privileges, no user interaction, scope changed, confidentiality high, integrity and availability none.
>
> **What it means:** a third party who controls data a tool returns can make the application fetch a local-network address and, for a plain-text document and a model that honours `force_download`, send the response on to the provider. On the provider side, they can name any object the application's credentials can reach, and the provider resolves it.
>
> **What it doesn't mean:** an internet-facing hole anyone can hit with a URL. High complexity and a required deployment shape are part of the score, and NVD has not analysed the entry — the 6.8 is the vendor's CNA metric, republished as a secondary score.
>
> **Takeaways:** both packages move: the deferred route spans core and harness, and in an install that ignores the harness's pin, one without the other can leave a path open; the exposure is read-only, and it can cross from your network into your provider account; the severity number is the maintainer's — the mechanism, not the number, is what should drive your upgrade.

## Which versions, which packages

Affected: `pydantic-ai-harness` through 0.79.0, and `pydantic-ai` and `pydantic-ai-slim` 2.68.0 through 2.79.0. Patched: 2.80.0 on the core line and 0.80.0 on the harness line. The harness range has no lower bound in the advisory — it is listed as through 0.79.0 — so a core install older than 2.68.0 is not automatically safe if its harness is in range and CodeMode is on. The harness pins the matching core, so a normal install keeps the two together. Where something bypasses that pin — vendored packages, a no-dependency install, a hand-pinned pair — a core at 2.80.0 beside a harness at 0.79.0 with forwarded sub-agents can still leave the deferred route open, and a patched harness beside an unpatched core is still exposed through the handler route. The 2.80.0 release carries four security items that day; the other three are a browser egress bypass, an MCP App credential disclosure, and a client-submitted file URL naming provider storage. Different mechanisms, not this bug, and not merged here.

On the v1 line the advisory is narrower: Pydantic AI v1 is not affected by the deferred path, and v1 installs carry harness 0.4.0 or earlier. That harness version sits inside the affected harness range, and the advisory's own instruction for v1 is to move to Pydantic AI v2 and the patched harness. Treat v1 as a harness question, not a core question, for this advisory, and take the migration as the fix.

## The first fix, 4 November

The 4 November advisory, `GHSA-4cj4-hgwf-4hc4`, described the same collision one layer down: when message history was serialized and loaded again, a tool result containing a JSON object in the shape of a file type was rebuilt as that file. The affected range was wide: 1.50.0 to 1.107.9 and 2.0.0b1 to 2.65.0. The fix, in 2.66.0 and 1.107.10, made a record: a tool result noted the file items its content held when it was serialized, under `content_file_digests` next to the content, and loading rebuilt only those.

That is already a record fix, not a payload check. The record said which files were real, so a mapping a tool returned as data stayed a mapping. But the record travelled with the serialized result, and the deferred-call path that arrived in 2.68.0 validated answers through a round trip where it honoured a record of file digests carried in the mapping. The later advisory states the consequence plainly: "the check added for GHSA-4cj4-hgwf-4hc4 did not stop it".

The lesson is narrow and worth keeping: a record that travels inside the thing it vouches for can be supplied by whoever wrote the thing.

## The second fix, 9 December

The December fix changes what the record is attached to. For CodeMode, the harness now records the file items it hands into the sandbox and rebuilds only those from the snippet's return value. The record is saved with the REPL state, not with the returned data. Rebuilding is also narrower than before: only the top level of the result, or items of a top-level list or tuple, are rebuilt; anything else — a file the snippet built or edited, or one nested deeper — is returned as data.

For deferred calls, the fix stops the round trip from reinterpreting plain values at all: "A plain value answering a deferred tool call is now kept as data across the serialization round trip, so it reaches the model as it was given". A `ToolReturn` that the application built itself keeps its files.

For CodeMode, that is the difference that earns the word structural: the decision no longer asks the payload what it is, and the record it consults is one only the harness wrote. The deferred path goes further and does not reconstruct a plain answer at all. Both fixes narrow what reaches the model natively, and the documentation now states the rule that had been implicit.

## The follow-up, 11 December

2.81.0 does not carry a CVE and is not mentioned in the advisory. It stops Pydantic AI's own loaders from passing `rebuild_unrecorded_tool_files`, the validation context the November fix introduced for applications that wanted old history loaded with every file-shaped mapping rebuilt. Those loaders included the durable-execution journal codec and Temporal payload converter, the harness step-persistence stores, saved conversations and sub-agent task records, and Pax web sessions; they were applying the escape hatch on the application's behalf.

After the change, a record-less tool result in those places loads by the default rules: an HTTP(S) URL item with a `media_type` is rebuilt with `force_download` reset to `False`, and `UploadedFile`, non-HTTP URLs and URL items without a `media_type` stay plain dicts. Results saved with a record load exactly as before.

Whether that was a security fix or compatibility housekeeping is not stated anywhere in the sources checked. The change ships as a compatibility fix: no advisory or CVE covers it, and the PR describes what the loaders pass and what record-less results now load as, not a vulnerability.

## What changes for a tool that returns files

Within a run, a tool that returns a file at the top level of a CodeMode result still reaches the model natively, and a `ToolReturn` built by your own handler keeps its files. Two things no longer do: a file item nested deeper than the top level or a top-level list, and a file the snippet built or edited. Both come back as data now, by design, and the docs say so.

Across a stored-history round trip, the change is older but still landing. History saved before 2.66.0 has no record; after 2.81.0, a tool-returned `UploadedFile` or non-HTTP URL in that history loads as a dict, and an HTTP(S) URL file loads with `force_download` reset. Files saved by a patched version, and files re-saved after loading once with the migration context, keep every field.

The fix has a cost of its own: an open issue from 9 December tracks bounding the host-side cost of the CodeMode file record. No report of a broken file-returning tool surfaced in the sources checked — that is an absence of reports, not a clean bill.

## What you can inspect

- Check what you run: `pydantic-ai-harness` 0.79.0 or lower, or `pydantic-ai`/`pydantic-ai-slim` between 2.68.0 and 2.79.0, is in range.
- Move both packages to at least 2.80.0 and 0.80.0; 2.81.0 and 0.81.0 are current.
- Ask whether either path is live for you: CodeMode with tools that return third-party data, or deferred calls answered through a resume-token handler or forwarded sub-agent.
- Read your stored history for tool-return content with `kind` values such as `document-url`, `image-url` or `uploaded-file` that your own tools did not produce, especially with `force_download` set or a non-HTTP `url` — the November advisory's own check.
- If you keep history from before 2.66.0, expect the record-less rules after 2.81.0, and re-save what you trust through the documented migration context.

## Source map

I read these records on 2026-12-13; the quotes were checked against the pages and APIs fetched that day. No package was installed, no vulnerability reproduced, no code executed, and no code was read. Vendor statements stay the vendor's.

| Claim (as stated in body) | Pinned source (link + retrieval) | Label | Tier | Freshness + recheck |
|---|---|---|---|---|
| Advisory identity, dates, affected ranges, patched versions (core 2.80.0, harness 0.80.0)  | `https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-985j-fggj-xw7r`, retrieved 2026-12-13 | vendor advisory | T1 | 9 Dec 2026; recheck on 2.82.x or advisory update |
| CVSS 6.8 is the CNA metric; NVD "Received", secondary score  | `https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-149781` and CVE Services record, retrieved 2026-12-13 | vendor-scored, aggregator-republished | T1/T2 | 11 Dec 2026; recheck if NVD analyses |
| Mechanism: shape-based reconstruction in CodeMode; no injection needed  | Same advisory page, Details, retrieved 2026-12-13 | vendor-claimed | T1 | recheck at freeze |
| Three deferred routes; route spans slim 2.68+ and harness 0.73+; in-band digest record honoured  | Same advisory page, Details, retrieved 2026-12-13 | vendor-claimed | T1 | recheck at freeze |
| Impact by file type; cloud metadata blocked in this path  | Same advisory page, Impact, retrieved 2026-12-13 | vendor-claimed | T1 | recheck at freeze |
| November advisory, affected range, `content_file_digests` fix  | `https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-4cj4-hgwf-4hc4` and PR #12381, retrieved 2026-12-13 | vendor-claimed | T1 | 4 Nov 2026; recheck at freeze |
| December fix: record in harness state, top-level-only rebuild  | PR #16479 and `docs/harness/code-mode.md` at v2.80.0, retrieved 2026-12-13 | vendor-claimed | T1 | 8–9 Dec 2026 |
| Deferred answers kept as data; `ToolReturn` keeps files  | Advisory Fix section, retrieved 2026-12-13 | vendor-claimed | T1 | recheck at freeze |
| 2.81.0 loaders change and record-less rules  | PR #17066 and release v2.81.0, retrieved 2026-12-13 | vendor-claimed | T1 | 11 Dec 2026; recheck on 2.82.x |
| v1 not affected by the deferred path; harness ceiling 0.4.0  | Advisory Mitigation, retrieved 2026-12-13 | vendor-claimed + inference | T1 | recheck at freeze |
| No exploitation or regression report; open record-cost issue  | Web and GitHub issue searches, 2026-12-13 | absence of report | — | recheck before release |

## What changes the judgment

The record moved, and that is what the advisory and the pull request describe: for CodeMode the harness now rebuilds only the files it handed into the sandbox, and the deferred path no longer reconstructs a plain answer at all. What I would not do is treat the lineage as settled. The record model has needed three passes in five weeks — the November history record, the December CodeMode record, and the December deferred path that stopped round-tripping plain answers — and the 11 December release changed the switch around them again. So the posture I would take is patched and watching: run at least 2.80.0 and 0.80.0, and treat a 2.82.x or any change to the CodeMode file record before this publishes as the trigger to re-read it.

The evidence that the record moved stands. The confidence that nothing moves it again does not.
