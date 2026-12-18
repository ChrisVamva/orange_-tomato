# Google ADK’s MCP Export: Operator Checks

**Short version.** I inspected the pinned ADK v2.17.0 release, source, and dependency metadata. The App-to-MCP path exposes one MCP tool and defaults to in-memory services; the gcsfs 2026.12.0 requirement is a GCS-save check, not a universal ADK dependency bump. The release also changes live Gemini context updates and reports performance gains; independent production-readiness, delegation-accuracy, and migration evidence remains unestablished.

![ADK export inspection map: one MCP tool, in-memory service defaults, classifier and live-context caveats, and the GCS save floor and later-release recheck.](/images/artwork/google-adk-app-mcp-export-lead-v2-light-lossless.webp)

The pinned Google ADK v2.17.0 release has three date markers that do not tell the same story: the changelog heading says 2026-12-15, GitHub’s release page shows Dec 17, 2026, 2:11 AM GMT+2, and PyPI uploads are dated 2026-12-17T01:15:35.036811Z (wheel) and 2026-12-17T01:15:37.364597Z (source archive). For an AI Agent operator building an MCP server, the useful question is not which date is “right,” but which pin and operator checks the release actually supports. The release also changes the App-to-MCP export and a gcsfs dependency lead, so the practical decision is whether to adopt, pin, or migrate.

> **The number:** 3 date markers to reconcile
> **What it means:** The changelog heading says 2026-12-15; GitHub’s release page shows Dec 17, 2026, 2:11 AM GMT+2, and PyPI wheel upload is 2026-12-17T01:15:35.036811Z; source archive upload is 2026-12-17T01:15:37.364597Z.
> **What it doesn't mean:** It does not establish why the dates differ or that the release changed on those dates.
> **Takeaways:**
> - Pin the release by tag and commit, not by heading alone.
> - Check v2.17.1 before treating v2.17.0 as the final pin.
> - Keep vendor performance claims separate from independent measurements.

## Release claim and pin question

The [CHANGELOG at the release commit](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/CHANGELOG.md) dates the `2.17.0` heading `2026-12-15`. The [GitHub release page](https://github.com/google/adk-python/releases/tag/v2.17.0) shows `Dec 17, 2026, 2:11 AM GMT+2`, and the [PyPI JSON record](https://pypi.org/pypi/google-adk/json) gives `2026-12-17T01:15:35.036811Z` for the wheel and `2026-12-17T01:15:37.364597Z` for the source archive. The [release commit `afe0a25`](https://github.com/google/adk-python/commit/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0) is dated `Dec 17, 2026, 1:16 AM GMT+2`. Those are different markers, not proof of a reason for the discrepancy.

The later-release check has a definite answer: [v2.17.1 exists](https://github.com/google/adk-python/releases/tag/v2.17.1), and PyPI lists its files at `2026-12-17T23:28:16.387865Z` and `2026-12-17T23:28:19.015742Z`. Its release notes highlight LiteLLM session IDs and unversioned Gemini model names. The [v2.17.0…v2.17.1 compare](https://github.com/google/adk-python/compare/v2.17.0...v2.17.1) lists 26 files, with no paths under `mcp_tool`, `integrations/fsspec`, `labs/classifiers`, or `live/context_updates`. It does include model-path files, so this is not a claim of no performance or reliability delta.

## What App-to-MCP exports — and what it leaves out

The [pinned `to_mcp_server` implementation](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/src/google/adk/tools/mcp_tool/_agent_to_mcp.py) accepts `BaseAgent | App`. With the default runner, an App is passed to `Runner` with application-level plugins and configuration. The returned `FastMCP` server registers **one MCP tool** that runs the agent: an MCP host sends a request string and receives the final response, including images or audio. It does not expose each ADK tool as a separate MCP tool.

The [pinned agent-to-MCP guide](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/docs/guides/tools/mcp_tool/agent_to_mcp/index.md) says the default runner uses in-memory session, artifact, memory, and credential services. Those defaults do not persist across process restarts and are not suited to multi-client production serving. You can pass a pre-built `Runner` with persistent or custom services. The guide also requires the `mcp` extra and leaves stdio versus streamable HTTP transport to the caller.

The export is therefore an MCP wrapper around one agent tool, not a new set of independently exposed ADK tools. Before treating it as an authoring path, you need to inspect the App’s plugins and configuration and decide whether the default in-memory services are acceptable for your deployment.

## Classifier routing and live session context

The [pinned ClassifierNode guide](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/docs/guides/labs/classifiers/classifier_node/index.md) says the node asks one `Choice` or `Binary` question, **or several questions in one call**, and emits a route. It is part of `google.adk.labs.classifiers`, an experimental package whose interface may change. With `answer_key`, answers are written to session state.

The [Google Cloud Decisions API overview](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions) describes a stateless, single-pass interface that scores between 1 and 1,000 typed questions against shared input in one prefill pass and returns calibrated probabilities with zero generated output tokens. `gemini-decision-2` is on the `decisions` endpoint and is marked Preview. The official IAM guidance requires `aiplatform.endpoints.predict` on the target project; the [ADC guide](https://docs.cloud.google.com/gemini/platform/models/start/gcp-auth) recommends API keys for testing and application default credentials for production.

The [pinned live-context guide](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/docs/guides/live/context_updates/index.md) is specific to active **Gemini Live** sessions. `RunConfig.enable_live_context_updates` is on by default; ADK rebuilds system instructions and tools when session state changes or a model turn ends and sends only changed fields. A toolset whose tools change during a session should set `disable_invocation_cache=True`, because the default listing can remain from the first invocation.

The documented mechanism is clear; delegation accuracy and production readiness are not independently established. Issue [#8531](https://github.com/google/adk-python/issues/8531) records the earlier sequential-classifier latency and static-question problem, while the pinned guide supplies the batching mechanism. That is not an accuracy evaluation.

## Signed URLs and the gcsfs dependency

The [pinned FsspecArtifactService source](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/src/google/adk/integrations/fsspec/_fsspec_artifact_service.py) adds `get_authenticated_url` for GCS and `get_signed_url` for GCS, S3, and Azure. These methods are outside `BaseArtifactService`. Authenticated URLs are only for `gs://`; signed URLs can return `None` for a missing artifact or external `file_data` URI, and the default expiration is one hour.

The [pinned backend adapter](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/src/google/adk/integrations/fsspec/_backends.py) checks `gcsfs.__version__` against `2026.12.0`. If an older GCS filesystem is detected, saving raises `ImportError`. The pinned source span is reproduced exactly here.

```python
      raise ImportError(
          f"Saving artifacts on GCS needs gcsfs {_MIN_GCSFS_VERSION} or newer."
          " Upgrade it with `pip install -U gcsfs`."
      )
```

The [pinned `pyproject.toml`](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/pyproject.toml) declares optional `fsspec>=2026.4`; the storage backend, such as `gcsfs`, is installed separately.

The [PyPI gcsfs record](https://pypi.org/pypi/gcsfs/json) lists `2026.12.0` uploaded at `2026-12-10T13:20:21.378661Z` and `2026-12-10T13:20:22.913075Z`, and reports that version as current at access. The changelog scopes the requirement to **GCS saves** and marks it experimental. It is not a universal ADK dependency bump.

Targeted searches did not produce an independent gcsfs migration-impact report. Issue [#8401](https://github.com/google/adk-python/issues/8401) concerns GCS custom metadata changing JSON-native values to strings, which is a different artifact-service issue. The supported operator action is to check the actual backend and gcsfs version before saving, not to assume that every ADK user must migrate.

## What you can inspect

1. **Pin and later-release boundary** — record the tag and full commit, then inspect the later release and compare. Do not infer no delta from a file-list difference alone.
2. **Export readiness** — count the exposed MCP tools, inspect App plugins and configuration, and choose persistent or custom Runner services when the default in-memory services are insufficient.
3. **Classifier and live context** — note the experimental classifier boundary, Decisions API Preview and IAM/ADC requirements, and the live-context cache flag for changing toolsets.
4. **Artifact migration** — identify the storage backend and gcsfs version, then inspect signed-URL support, expiration, and missing-artifact behavior before relying on a URL.
5. **Performance evidence** — read the benchmark method and sample before accepting a vendor’s speed claim; the late-turn benchmark at commit `2d7f265` uses a stub model, the mean of the last 20 of 200 turns, and a median of 3 runs. The inspected excerpt for `772f139` does not state those run counts.
6. **Evidence boundaries** — record targeted not-found searches and their limits. Silence in a search is not proof of absence.

## Source map

| Claim | Pinned record | Label / tier | Freshness |
|---|---|---|---|
| Release dates and later pin | [GitHub release v2.17.0](https://github.com/google/adk-python/releases/tag/v2.17.0), [CHANGELOG at afe0a25](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/CHANGELOG.md), [PyPI google-adk JSON](https://pypi.org/pypi/google-adk/json), [v2.17.1 release](https://github.com/google/adk-python/releases/tag/v2.17.1), [compare](https://github.com/google/adk-python/compare/v2.17.0...v2.17.1) | Primary release/package records | Accessed 2026-12-18; recheck 2026-12-24 and on the next substantive ADK release |
| App-to-MCP export boundary | [`_agent_to_mcp.py` at afe0a25](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/src/google/adk/tools/mcp_tool/_agent_to_mcp.py), [agent-to-MCP guide](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/docs/guides/tools/mcp_tool/agent_to_mcp/index.md) | Primary source and official guide | Pinned commit; accessed 2026-12-18 |
| Classifier routing and live context | [ClassifierNode guide](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/docs/guides/labs/classifiers/classifier_node/index.md), [live-context guide](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/docs/guides/live/context_updates/index.md), [Decisions API overview](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions), [issue #8531](https://github.com/google/adk-python/issues/8531) | Primary docs plus vendor feature request | Pinned docs and cloud docs accessed 2026-12-18; accuracy unresolved |
| Signed URLs and gcsfs dependency | [`_fsspec_artifact_service.py`](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/src/google/adk/integrations/fsspec/_fsspec_artifact_service.py), [`_backends.py`](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/src/google/adk/integrations/fsspec/_backends.py), [`pyproject.toml`](https://github.com/google/adk-python/raw/afe0a2529cdd02576ad7917fa97d5e8227f2fdf0/pyproject.toml), [PyPI gcsfs JSON](https://pypi.org/pypi/gcsfs/json) | Primary source and package metadata | Pinned commit and package record accessed 2026-12-18; migration impact unresolved |
| Operator inspection and evidence limits | [Issue #8147](https://github.com/google/adk-python/issues/8147), [issue #8531](https://github.com/google/adk-python/issues/8531), [issue #8401](https://github.com/google/adk-python/issues/8401), [targeted issue searches](https://github.com/google/adk-python/issues?q=gcsfs) and [discussion searches](https://github.com/google/adk-python/discussions?q=gcsfs) (2026-12-18) | Operator reports and targeted not-found records | Searches accessed 2026-12-18; not proof of absence |
| Later release and vendor benchmarks | [Commit 2d7f265](https://github.com/google/adk-python/commit/2d7f2651459cb34d82e454fe151144ff7e96defb), [commit 772f139](https://github.com/google/adk-python/commit/772f1396244ac7c3381ee7cfe22530899b428de2), [v2.17.1 compare](https://github.com/google/adk-python/compare/v2.17.0...v2.17.1) | Vendor release and benchmark records | Vendor-reported; independent delta unresolved |

Companion notebook line: 2026-12-18 · google-adk-app-mcp-export · desk-only source audit; no runtime test or load-bearing dataset/calculation.

## What changes the judgment

I would allow local/single-client use with in-memory defaults, but require persistent/custom services and configuration inspection for multi-client production. I would give backend-specific guidance: upgrade affected GCS saves, check backend/version and v2.17.1, and recheck on 2026-12-24 or the next substantive release; no universal migration. The evidence supports a bounded operator checklist, not a universal readiness or breakage verdict. The export is a single-tool MCP wrapper whose default services are in-memory; the gcsfs floor is a GCS-save check with older gcsfs. Classifier batching and live Gemini context updates have documented mechanisms, but independent accuracy and production-readiness evidence is not established. v2.17.1 exists and its inspected release/diff does not name the commission’s export/gcsfs/classifier/live-context changes, while model-path changes mean no claim of no performance delta is made. A pinned later release, a contrary operator report, or an approved direct test would change that boundary. The brief’s 2026-12-24 recheck date and the next-substantive-release rule remain the freshness boundary.
