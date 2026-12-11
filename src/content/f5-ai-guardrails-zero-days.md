# When the AI safety tool is the attack surface

**Short version.** F5 confirms two exploited zero-days disclosed 9 December 2026: CVE-2026-145717, an unauthenticated eval-injection RCE in BIG-IP APM (CVSS 3.1 9.8 / 4.0 9.3) where APM is provisioned with a VDI profile configured, and CVE-2026-144435, an SSRF in F5 AI Guardrails / AI Red Team (CVSS 3.1 6.5 / 4.0 8.5) requiring high-privilege admin plus non-default `CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL=True`. I treat Shadowserver's 14,600+ exposed APM instances as the outer exposure bound, not a victim count, and I could not verify whether the Guardrails SSRF reaches model endpoints or only local network resources — that boundary stays explicitly unknown throughout.

![Schematic: BIG-IP APM (VDI profile) network-edge appliance with a red CVE-2026-145717 RCE badge; AI Guardrails scan-workflow Kubernetes-operator sidecar firing a red SSRF arrow that stops at a dashed amber UNKNOWN line labeled reach beyond local network NOT VERIFIED; grayed-out model-endpoints and training-data icons quarantined behind the line.](/images/artwork/f5-ai-guardrails-zero-days-lead.webp)

## The APM hole: unauthenticated RCE behind a VDI precondition

CVE-2026-145717 is the patch-now item. F5's advisory K000163963 describes an evaluation-injection flaw (CWE-95) in BIG-IP Access Policy Manager that permits unauthenticated remote code execution in the Traffic Management Microkernel — data plane only, with no control-plane exposure — scored CVSS 3.1 9.8 (4.0: 9.3). I read that as: no credentials required, network-reachable, full-compromise potential — conditioned on one big if. Affected trains are 21.1.0, 17.5.0–17.5.1, and 17.1.0–17.1.3.

The if is the VDI profile. F5's text limits exploitability to deployments where APM is provisioned and a VDI profile is configured. That precondition does real work in this article: it separates the internet-wide exposure count from the actually-exploitable population. I state it in every risk sentence about APM, because dropping it would convert an outer-bound measurement into a false victim count.

F5 credits Magnus Stubman of Mandiant with the discovery — an external-researcher find, the classic zero-day shape. The fix train is engineering hotfixes rather than a single maintenance release: 21.1.0.4.0.48.3, 17.5.1.11.0.177.12, 17.5.1.10.0.104.35, 17.1.3.7.0.57.4, and 17.1.3.6.0.17.20. Operators should match their exact train rather than assuming the next minor covers them.

CISA's treatment confirms urgency: added to the Known Exploited Vulnerabilities catalog on 9 December 2026 with a December 13, 2026 federal remediation deadline and an explicit forensic/interrogation triage note — CISA expects federal teams to hunt for compromise, not merely patch forward.

I verified the RCE nature, precondition, fixes, credit, and KEV entry across CVE.org records (CNA: F5) and corroborating secondary reads. I did not review the vulnerable code path or an exploit sample; the article makes no claim about either. One provenance caveat I carried through the whole run, stated plainly: MyF5 advisory bodies would not render through my direct fetch in this session (JavaScript + login wall), so F5-text claims lean on CVE-record excerpts plus KEV and secondary corroboration.

## The Guardrails hole: SSRF in the safety product

CVE-2026-144435 is the stranger story and the reason this article exists on this site. F5's advisory K000163962 describes a server-side request forgery (CWE-918) in F5 AI Guardrails and AI Red Team — the products whose job is scanning and securing AI traffic. (Secondary reads describe it as DNS-rebinding-assisted; the CVE.org record text I verified states SSRF CWE-918 only, so I do not attribute the DNS-rebinding mechanism to F5 here.) CVSS 3.1 gives 6.5; CVSS 4.0 gives 8.5. I report both numbers and the split matters: the newer scale weights this higher, and I do not cherry-pick the scarier one without saying so.

The preconditions are steep, and I state them every time: exploitation requires authenticated high-privilege administrative access AND the non-default setting `CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL=True` (wording as seen in the 9 December 2026 text). This is not a drive-by against arbitrary Guardrails installs. It is a sharp tool in the hands of someone already inside the admin boundary, or a misconfiguration that widens that boundary — which is exactly the shape worth covering carefully rather than hyping.

The fix is 10.160.5.1 (affected range 10.102.0.7 up to but not including 10.160.5.1 per the CVE.org record and CERT-FR AVIS CERTFR-2026-AVI-1087). Discovery was internal to F5 — no external researcher credit — which gives the disclosure a different texture from the APM item: vendor-found, vendor-fixed, then KEV-listed on 9 December 2026 with a 23 December 2026 deadline. KEV listing means CISA has evidence of exploitation; it does not publish victim details, and I claim none. F5 lists no workaround; its only mitigation is removing access for users who are not completely trusted.

## Who is actually at risk

Three populations, kept separate:

1. **BIG-IP APM where APM is provisioned with a VDI profile configured, and network-reachable.** Patch immediately; hunt per CISA's forensic note. The Shadowserver count of 14,600+ exposed APM instances is the outer bound of the conversation, not the victim count — honeypot, patch, and VDI-profile status are all unknown in that number, and I do not let it become "14,600 vulnerable" anywhere in this article.
2. **F5's 23,000+ customer base as scale context.** I use that number once, for scale, and explicitly not as an affected count.
3. **Guardrails / Red Team operators with the private-URL flag enabled.** Narrow population, but the consequence class is different: SSRF from a security-scanning workflow is the kind of primitive that, depending on topology, can touch things the scanner can reach.

The repeat-pattern context sharpens urgency without inflating it: CVE-2026-94127, a September 2026 BIG-IP APM OAuth RCE, was also KEV-listed and reported exploited. APM at the edge keeps drawing researcher and attacker attention. That is a pattern claim only — different vuln, different vector — and I keep it to one paragraph.

## The pipeline question: model endpoints or local network?

This is the commissioned question, and my answer is a labeled boundary: **I could not verify from F5's 9 December 2026 text whether the Guardrails SSRF reaches model endpoints and training data or only local/internal network resources.**

What I verified: Guardrails deploys as a Kubernetes operator with inline and out-of-band (ScanAPI) modes, per F5's AI Security install docs and the OpenShift / NVIDIA OpenShell reference architectures. A scan workflow that fetches URLs on behalf of the operator makes pipeline reach a *plausible threat model* — if the workflow can address model endpoints, the SSRF primitive could follow. (Secondary reads mention DNS rebinding as the assist; the CVE.org record I verified does not, so I keep the mechanism attribution separate from F5's confirmed text.) Plausible is not confirmed. No advisory, KEV, or secondary text I saw in-session confirms a model-endpoint or training-data access instance, and the article must not imply one.

I show this as an explicit UNKNOWN boundary in the lead schematic: APM edge box, Guardrails scan-workflow sidecar, red SSRF arrow stopping at a labeled unknown line before model-endpoint icons. The question that would settle it: a Guardrails deployment map showing which network identities the scan workflow can address in inline vs. ScanAPI mode, or any confirmed exploitation writeup describing an SSRF target beyond local resources. Until then, operators should assume the SSRF reaches whatever the scan workflow can reach in *their* topology and scope remediation accordingly — that is the actionable version of an honest unknown.

## What to do now

| CVE | Precondition | Fix | KEV due |
|---|---|---|---|
| CVE-2026-145717 (APM RCE) | APM provisioned + VDI profile configured | Engineering hotfix for your train (21.1.0.4.0.48.3 / 17.5.1.11.0.177.12 / 17.5.1.10.0.104.35 / 17.1.3.7.0.57.4 / 17.1.3.6.0.17.20) | December 13, 2026 + forensic triage |
| CVE-2026-144435 (Guardrails SSRF) | High-priv admin + `CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL=True` | 10.160.5.1 | 23 December 2026 |

APM operators: match your train, apply the hotfix, and — per CISA's triage note — interrogate rather than merely patch if the instance was exposed with APM provisioned and a VDI profile configured during the window. Guardrails operators: verify the flag value (unset means not exposed to this vector as described 9 December 2026), upgrade to 10.160.5.1, and review admin-role assignments.

> **The number: two KEV entries, 14,600+ exposed.** Both CVEs were added to CISA's Known Exploited Vulnerabilities catalog on 9 December 2026 — APM due December 13, 2026 with a forensic-triage note, Guardrails due 23 December 2026 — and Shadowserver counts 14,600+ internet-facing BIG-IP APM instances. **What it means:** exploitation is confirmed in the wild for both, and the APM deadline carries a hunt-for-compromise obligation, not just a patch order. **What it doesn't mean:** 14,600 vulnerable appliances — honeypot, patch, and VDI-profile status are all unknown in that count — nor a confirmed Guardrails-to-model-endpoint reach, which I could not verify. **Takeaways:** treat the count as the outer bound, scope by the preconditions in the table above, and recheck both F5 advisories before treating this piece as current.

## Sources

- F5 advisory K000163963 (BIG-IP APM, CVE-2026-145717) — https://my.f5.com/manage/s/article/K000163963
- F5 advisory K000163962 (AI Guardrails / Red Team, CVE-2026-144435) — https://my.f5.com/manage/s/article/K000163962
- CVE.org records CVE-2026-145717 / CVE-2026-144435 (CNA: F5) — https://cve.org/CVERecord?id=CVE-2026-145717 / https://cve.org/CVERecord?id=CVE-2026-144435
- CISA KEV catalog (both added 9 December 2026) — https://cisa.gov/known-exploited-vulnerabilities-catalog
- CERT-FR AVIS CERTFR-2026-AVI-1087 — https://www.cert.cyber.gouv.fr/avis/CERTFR-2026-AVI-1087
- Kudelski Security research, APM VDI eval injection (Dec 10) — https://kudelskisecurity.com/research/f5-big-ip-apm-vdi-eval-injection-leading-to-unauthenticated-rce

## Judgment

The APM item is the emergency and the Guardrails item is the essay: patch the unauthenticated RCE first, then sit with the inversion that an AI safety product needed its own KEV entry. I verified exploitation urgency and narrow preconditions; I did not verify pipeline reach, and I would rather publish that boundary labeled than fill it. The guardrail held for everyone except the people standing behind it — and the fix, unusually, is to patch the thing that was supposed to do the protecting.
