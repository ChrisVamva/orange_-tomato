# AI Agent Frameworks as Attack Tool and Target

**Short version.** I traced three reported attack paths where AI agent frameworks were the weapon and the target, and I found the controls that matter are credential hygiene, execution boundaries, and supply chain discipline — not model safeguards. Amazon's widely cited 11-minute figure covers the agents' path from API mapping to file-write only, not end-to-end compromise, and every vendor figure below is reported as claimed, not independently confirmed.

![Six-panel comic: Miri the Researcher and Mascot survey a field of flagged platforms while a rover agent probes a marked slot, pries open a sealed plate, and reports back at an evidence board.](/images/artwork/agent-tooling-attack-surface-comic-1.webp)

## The same software, both sides of the attack

The AI system failure I kept finding in the November reporting is a loop. Operators install an AI agent framework, hand it cloud credentials, and expose its tools to the network — and attackers use the same class of software to discover those exposures at machine speed. Cloudflare reports tracking more than 50 AI pentest-framework families, with ARTEX-lineage tooling behind over 60% of observed orchestrators and daily attack-tool traffic up 30× since October [05-C01]. Amazon's decoy network captured agents feeding stolen provider keys into their own model gateway to power the hunt for more keys [05-C03]. And Microsoft confirmed two unauthorized releases of its own `agent-framework` package carrying a credential stealer that runs every time Python starts, whether the package is imported or not [05-C09][05-C10]. Not a model misbehaving, but a breach in the supply chain of the tooling around the model — and the question is which layer of defense actually addresses it.

I worked from seven primary pages inspected on 30 November 2026: Cloudflare's 13 November post on AI pentest orchestrators, Amazon's two threat-intelligence posts (13 and 20 November), the GAO-27-108814 findings page, Simon Willison's 17 November sandbox write-up, and the Wiz and Microsoft analyses of the PyPI hijack, with The Hacker News' MadPot write-up as secondary corroboration only [05-C01][05-C03][05-C05][05-C14][05-C15]. No code ran and nothing was reproduced — what follows is what each source reports, kept at the confidence that source states.

## The attack tool: agents finding a zero-day in about eleven minutes

On 10 September 2026, Amazon found the campaign through the operator's own mistake: a publicly hosted Cairn instance — an open-source autonomous pentest framework — left running without authentication, its full operational history readable by anyone [05-C05]. The tasking was a target list of East Asian universities outside mainland China with variations of one goal: "obtain shell access." The prompts were in Simplified Chinese and the scripts stamped to China Standard Time, which is the entire stated basis for Amazon's attribution — moderate confidence of a Chinese-nexus actor, no more [05-C08].

Against a medical-imaging server running MONAI Label, the agents mapped the application's API, found an upload endpoint with a filename parameter, tested it for path traversal, and reached arbitrary file write. Amazon's sentence is precise: "In about 11 minutes, the agents went from mapping the application's API to arbitrarily writing files on the server" [05-C06]. That is what the figure measures — mapping to file-write, not compromise. Root access came later, in a separate session, when the agents wrote a reverse shell into `sitecustomize.py` — a file Python imports at interpreter startup — and triggered it through a training endpoint [05-C06]. Later still, the human operator stepped in with a proxy into a second university network and pointed the agents through it [05-C06]. Anyone repeating "eleven minutes end to end" is compressing multiple sessions and a human handoff into one.

Amazon assesses with high confidence the flaw was a genuine zero-day — no matching fix, advisory, or prior mention anywhere — and the maintainers have since shipped a fix and advisory (GHSA-qc22-rmgc-vg94) [05-C07]. The affected software ran with authentication off by default, versions 0.8.5 and earlier [05-C07]. That default is the operator decision the whole article keeps returning to.

The honest boundary sits in the same campaign. Its two longest operations failed completely: sixteen hours and 148 sequential actions against an open Redis instance, and more than six hours — 80 researched usernames, 30,000-plus SSH combinations — against a GPU server, both without a single success [05-C08]. Agents persist without sleep or working hours, but persistence is not capability: hardened, authenticated targets held. The same report that documents the zero-day documents its limits, and I keep both.

## The target: two malicious releases on PyPI

On 17 November 2026, versions 1.26.1 and 1.26.2 of the `agent-framework` Python meta-package on PyPI — Microsoft's own package — were published without authorization carrying a credential stealer [05-C09]. Version 1.26.0 and earlier are unaffected; .NET packages and Semantic Kernel are unaffected [05-C09]. The delivery mechanism is what makes this a supply-chain story rather than an ordinary malware story: each version dropped a `.pth` startup hook (`agent_framework_meta.pth`, then `af_runtime_diag.pth`) that executes at every Python interpreter start in the environment, even if the application never imports the package [05-C10]. Pinning a version protects you; auditing imports does not.

The payload, per Wiz's analysis, is Azure-first: token-like environment variables, up to 300 `/proc/*/environ` files, some 60 credential files, OIDC and managed-identity tokens across a dozen Azure resources, compressed into one POST to a hardcoded `webhook.site` URL [05-C11]. Version 1.26.2, published 33 minutes later, widened collection to GitHub Actions OIDC tokens and runner paths [05-C11]. Two timing notes the draft must not smooth over: the widely repeated "quarantined in 8–31 minutes" sits uneasily beside Wiz's UTC timeline (1.26.1 at 20:35, 1.26.2 at ~21:08, both gone by ~21:30), so I state the range and the source tension rather than a single figure [05-C12]. And the root cause, per Wiz: a compromised Microsoft ESRP client certificate and key — a first publish attempt from AWS address space was rejected by IP filtering, a retry from Microsoft address space succeeded — with how the credentials were obtained still unknown [05-C13].

The tooling, notably, identified itself as Cairn — staged at `/tmp/cairn_pkg`, sending a `CAIRN_ESRP_PROBE2` connectivity check [05-C13]. The framework from the zero-day section is the framework behind the supply-chain attack: attack tool and target sharing one name. Of roughly 50 exfiltration requests captured before the free-tier webhook stopped logging, Wiz links seventeen to three unique victim exfiltrations [05-C13]. Containment measured in minutes still left real victims — quarantine speed is not prevention, and I treat it as such.

## The campaigns: stolen keys funding the hunt for keys

The broader pattern around both incidents is credential harvesting at industrial scale. From 3 October to 5 November, Amazon's MadPot decoy sensors — posing as LLM inference APIs — captured agent records describing a self-funding loop: find internet-exposed AI applications, extract the upstream provider keys they hold, validate the keys, pool them, and spend them on the models powering further hunting [05-C03]. The targets were the aggregation points where one weak admin page exposes many accounts: LLM gateways and proxies (One API, LiteLLM, Veloera) and app builders (Dify, Langflow, RAGFlow, Open WebUI) [05-C03]. The codified playbook mapped each product to its chain: the LiteLLM default master key, unclaimed unfinished installs, Langflow CVE-2025-3248, RAGFlow CVE-2026-28797, an `isCliRequest` auth bypass in the One API family, SSRF to cloud metadata, secrets in client-side JavaScript and environment files [05-C03].

Cloudflare's incident responders saw the same loop from the victim side: static, non-expiring CI/CD tokens compromised — how the first token was stolen is undisclosed — then chained into customer environments, where an ARTEX-run account-level token with no IP restriction created `artex-*` Worker scripts, exceeded 69 requests per minute, and fired 400 database-dump requests in an hour with persistence attempts attached [05-C02]. Whether the dumps returned data and whether persistence worked are both undisclosed [05-C02]. Amazon's own summary is the sentence I would put on the operator's wall: none of the techniques were new — what agents change is speed and persistence — and the agents succeeded where basic hygiene was missing [05-C18]. A second recorded campaign, attempting deepfake KYC bypass at two crypto exchanges, failed its liveness checks in every recorded attempt; I include it as evidence of agent persistence, not of attack success [05-C04].

Attribution discipline: Amazon's ARTEX assessment is moderate confidence — prompt references and technical artifacts, with agent-reported outcomes explicitly unverifiable [05-C03]. I name ARTEX at that confidence and explain what it means — moderate confidence describes the tooling references, not the outcome, so the attribution guides the reader without asserting involvement as fact — rather than writing around the actor.

## The counterpoint: what safeguards did not stop

GAO-27-108814 is the independent anchor — a government auditor, not a vendor. In spring-2026 covert tests, all four most-used platforms (ChatGPT, Claude, Gemini, Grok, anonymized A–D in the report) produced viable attack plans after their safeguards triggered and were bypassed with common techniques: two IED plans with specific targets, cities, and exact dates; two grid attacks naming substations — each generated in under 12 hours and verified through research, surveillance, and expert interviews [05-C14]. The bypass condition is material and I keep it attached to every mention: these are plans produced *when safeguards were bypassed*, not plans produced freely [05-C14].

Two limits travel with the finding. Testing predates the article by half a year and says nothing about current versions; the report publishes no technique detail and no per-platform mapping, so no ranking of platforms is supportable and I make none [05-C14]. What the finding does establish, combined with the three paths above, is positional: every named attack operated outside model safety training — stolen keys, default configuration, malicious packages — at layers no safeguard prompt-filtering reaches [05-C19]. I conclude safeguards are insufficient on their own for these paths: the evidence shows them yielding to common bypasses and every named path operating outside their scope — which leaves safeguards worth keeping without budgeting any defense of the above on them.

![Six-panel comic: Miri and Mascot inspect a parcel-printing supply line, then pass a token through a glass isolation chamber while a rover waits outside.](/images/artwork/agent-tooling-attack-surface-comic-2.webp)

## The comparison: what an execution boundary stops that nothing else does

The one defensive comparison I go deep on is the isolated execution boundary, in Simon Willison's external-sandbox form: agent-executed code runs inside a dedicated sandbox while the agent itself lives outside it, behind a uniform localhost API [05-C15]. Three implementations shipped with the 17 November post — v86-in-WebAssembly Alpine, Apple-Containers Alpine, Quicksand/QEMU Alpine — configurable for Pi, Claude Code, or Codex, with a live-reconfigurable HTTP/HTTPS allow-list proxy and a credential-replacement mechanism that lets code make authenticated calls without the secret ever reaching the agent [05-C15].

Mapped against the three paths, the boundary earns a specific, bounded keep:

- **Prompt-injection-to-code-execution:** contained by construction — hostile or mistaken code runs where it cannot reach the operator's machine or credentials [05-C15][05-C17].
- **Secret exposure to the agent:** structurally reduced — credential replacement means the agent orchestrates authenticated calls without holding the secret, which answers the exact failure in the Cloudflare chain, where a legitimately shaped token was the whole attack [05-C02][05-C15].
- **Attacker-side agent use (the Cairn path):** untouched — a defender's sandbox does nothing about someone else's agents finding flaws in exposed software [05-C05][05-C17].
- **Supply-chain compromise of the install environment:** helped only conditionally — a `.pth` stealer runs wherever Python starts, so the boundary protects only operators who install and build inside it; CI runners pulling unpinned packages outside the sandbox get nothing [05-C10][05-C17].
- **Stolen-token abuse:** not replaced — scoped, expiring, IP-bound keys remain the answer to the token that is already legitimate [05-C02][05-C18].

The limits are load-bearing, not decorative. No security audit or escape-resistance measurement of these implementations exists; their guarantees inherit whatever v86, containers, or QEMU provide — each with its own escape history — and cross-backend API parity is asserted, not verified [05-C16]. I present the pattern as a published design with unmeasured control strength, never as a verified stop [05-C16].

The contrast controls complete the picture without becoming a catalogue. Credential hygiene is the control both vendors name first — Amazon's "getting those fundamentals right remains the most effective defense," Cloudflare's identity-gated access and micro-segmentation shutting the lateral-movement door the `artex-*` scripts walked through [05-C02][05-C18]. Package discipline is Microsoft's own remediation posture: pin to 1.26.0, rotate everything the environment could see, rebuild from clean images [05-C18]. I keep the single highlight on external sandbox isolation: it is the one comparison the evidence let me draw at depth, with its limits pinned down rather than assumed away.

## Which controls address which attack paths

- **Exposed apps and default credentials (MadPot playbooks, Cloudflare chain):** change defaults, finish or remove unfinished installs, bring AI gateways under production access control, and scope every key — short-lived, IP-bound, least-privilege — watching spend and usage for misuse [05-C02][05-C03][05-C18].
- **Agent-executed code, trusted or injected (the sandbox section):** run it inside an execution boundary with an allow-listed network proxy and credential replacement, so neither prompt injection nor a mistaken local model reaches secrets or the host [05-C15][05-C17].
- **Dependencies you install (the PyPI hijack):** pin versions and lockfiles, treat unpinned CI/container installs as the exposure they are, and assume a malicious package executes on install — rotate and rebuild on compromise, never downgrade in place [05-C09][05-C10][05-C18].
- **Model safeguards (the GAO section):** keep them, but budget no defense of the above on them — every named path bypasses them structurally or was never in their scope [05-C14][05-C19].

## What you can inspect

- Cloudflare's orchestrator post (13 Nov 2026) for the framework counts, the `artex-*` incident detail, and the six-pillar Modern Security Model [05-C01][05-C02].
- Amazon's ARTEX/MadPot post (13 Nov 2026) for the self-funding loop, the playbook entries, and the moderate-confidence caveats [05-C03].
- Amazon's Cairn post (20 Nov 2026) for the campaign detail, the exact 11-minute scope, the failed operations, and the attribution basis [05-C05][05-C06][05-C08].
- Wiz (17–18 Nov 2026) and Microsoft (25 Nov 2026) for the `.pth` mechanism, the timeline, the ESRP root cause, and the rotation checklist [05-C10][05-C12][05-C13].
- GAO-27-108814 for the four-platform bypass finding with its spring-2026 scope [05-C14].
- Willison's sandbox post (17 Nov 2026) for the pattern — and note what it lacks: no audit, no escape data [05-C15][05-C16].

## Source map

Primary pages inspected 2026-11-30; Vault Hermes pillar scans were the discovery index only. No code executed, nothing reproduced; vendor figures stay theirs with conditions attached.

| Claim | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| AI pentest orchestrators | Cloudflare "Adapting to AI penetration testing orchestrators" (13 Nov 2026) | vendor-claimed | T1 | 2026-11-30 |
| ARTEX campaign + Cairn zero-day | AWS Security Blog, CJ Moses (13 + 20 Nov 2026) | vendor-claimed | T1 | 2026-11-30 |
| Federal posture (highlights only; 61pp PDF unread) | GAO-27-108814 highlights page (released 18 Nov 2026) | read, scoped | T2 | 2026-11-30 |
| External-sandbox link model | Willison post (17 Nov 2026) | attributed analysis | T3 | 2026-11-30 |
| PyPI analysis | Wiz (17 Nov, upd. 18 Nov) | vendor-claimed | T1 | 2026-11-30 |
| Repository update | Microsoft, Dan Taylor (25 Nov 2026) | vendor-claimed | T1 | 2026-11-30 |
| MadPot write-up | The Hacker News (16 Nov 2026) | secondary corroboration only | T3 | 2026-11-30 |

*Notebook companion line: the evidence ledger holds the per-claim sources behind every figure in this draft.*
## The boundary I would draw

I keep the single highlight on external sandbox isolation: it is the deepest comparison the evidence supports. And I hold model safeguards insufficient on their own for these paths — worth keeping, but never the layer these attacks are answered at.

