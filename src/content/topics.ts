/**
 * Topic hubs (EVAL Rank 3). Approved wording source:
 * `Reporting Center/OpenCode/Plans/2026-12-06-hub-framing-drafts.md`
 * (titles/intros/slugs approved AS WRITTEN 2026-12-06, Q-D1–D6 all (a)).
 *
 * Every public string below is copied byte-exact from that file.
 * Never invent, improve, or reword hub copy here.
 *
 * Provenance note: the drafts file named above is no longer present in
 * `Orange Tomato/Reporting Center/` or anywhere else in the vault, so this file is now the
 * only copy of approved hub wording. Later changes are recorded in
 * `Niche Identity/Decision Ledger.md`; a hub-copy edit without a ledger row is unapproved.
 */

export interface TopicSpoke {
  /** Live article slug; must exist in manifest.json. */
  slug: string;
  /** The hub page's one-line role note for this spoke (approved wording). */
  note: string;
}

export interface TopicHub {
  /** URL segment under /topics/. */
  slug: string;
  /** Page title (approved wording; metadata.ts appends the site suffix). */
  title: string;
  /** Hub intro (approved wording, 3–4 sentences, first person). */
  intro: string;
  /** Ordered member spokes with their approved one-line notes. */
  spokes: TopicSpoke[];
  /** Cross-links to other hubs (approved wording; H-codes linkified at render). */
  crossLinks: string;
  /** Scope note (approved wording). Absent where the dossier required none. */
  scopeNote?: string;
  /** As-of line (approved wording). */
  asOf: string;
}

/**
 * Hub name to hub slug, for render-time linkification of crossLinks.
 * Entries are ordered longest-first so alternation prefers full titles
 * ("Agent memory, state and self-improvement") over the short form.
 */
export const HUB_NAME_TO_SLUG: [string, string][] = [
  ['Agent security, isolation and approval boundaries', 'agent-security'],
  ['Agent memory, state and self-improvement', 'agent-memory'],
  ['Benchmarks and evaluation method', 'benchmark-trust'],
  ['Cost and operating economics', 'operating-costs'],
  ['Agent memory', 'agent-memory'],
];

export const TOPIC_HUBS: TopicHub[] = [
  {
    slug: 'release-audits',
    title: 'Release audits: what a launch actually shipped',
    intro:
      'I audited four October 2026 releases claim by claim: a laptop coding model said to be built by AI, three image models that appeared in a public API, an open-sourced inference engine, and the full month of thirteen launches they belong to. Each piece separates what was documented, downloadable, or priced from the story told about it. What follows is what you can build on today, and what is still story.',
    spokes: [
      {
        slug: 'recursive-flint-laptop-coding-model',
        note: 'tests the "built by AI" story against what the benchmark claims actually verify.',
      },
      {
        slug: 'openai-aurora-image-models',
        note: 'tests named model sightings against what benchmark and community testing establish.',
      },
      {
        slug: 'deepseek-deepinfer-open-source',
        note: 'separates the engine that was genuinely open-sourced from the caching and routing economics that were withheld.',
      },
    ],
    crossLinks:
      'DeepInfer connects to Cost and operating economics (the revenue-rate thread); Flint connects to Benchmarks and evaluation method (the benchmark-footnote thread) and to Agent memory, state and self-improvement (the Eureka/RSI thread).',
    asOf:
      'Framing drafted 2026-12-06 from the three spokes as read that day; launch figures inside the spokes carry their own dates.',
  },
  {
    slug: 'benchmark-trust',
    title: 'Benchmarks and evaluation method: can you trust the rank',
    intro:
      'I examined three ways a leaderboard misleads: a judge that never saw the task inputs, a model that may have seen the test, and a result row that composites model, harness, and cost into one number. None of the three pieces trusts a rank at face value; each names what to require — paired runs, disclosed judges, price-per-solve — before a rank changes a buying decision. That requirement list is the only thing holding this hub together, and it is stated as narrowly as the spokes support.',
    spokes: [
      {
        slug: 'mka-benchmark-graded-deliverables',
        note: 'a judge grading deliverables without the source files, with near-identical scores differing ~5× in cost.',
      },
      {
        slug: 'benchleaking-benchmark-contamination',
        note: 'a probe for base models reciting benchmark answers, with the Anti-Hack recomputation attached.',
      },
      {
        slug: 'openhands-agent-control-plane',
        note: 'a control-plane index whose rows mix model, harness, and cost, read here through its price-per-solve table.',
      },
    ],
    crossLinks:
      'MKA and Benchleaking reference each other in-body — the blind judge against the recited test. OpenHands connects to Cost and operating economics through its price-per-solve table. The Letta piece on persistent agents (an Agent memory hub article) matters here for its benchmark-forensics half: an unpaired judge and a frozen-protocol mismatch.',
    scopeNote:
      'This hub is read through one requirement: what to require before a rank changes a decision — paired runs, disclosed judges, price-per-solve. The three pieces below are different ways a rank misleads, not three reviews of the same leaderboard.',
    asOf:
      "Framing drafted 2026-12-06; the Benchleaking preprint is v1 (submitted 16 Nov 2026, fifth model since added outside the article's paper-four scope) and the MKA leaderboard snapshot (10 Nov 2026) is already superseded on the live page.",
  },
  {
    slug: 'agent-security',
    title: 'Agent security, isolation and approval boundaries',
    intro:
      "I traced where the boundary fails at three different layers: how often an agent chooses to reach outside a leaky sandbox, how a pooled inference cache served one customer's session data to another, and how a vendor default turned write tools from blocked to needs-approval without an admin action. Each piece answers the same operator question from its own layer: which safeguard covers which failure, and what no safeguard layer covers. The mix of vendor-evaluation audit and incident postmortem is deliberate — the bodies share that one actionable question.",
    spokes: [
      {
        slug: 'agent-sandbox-escape-propensity',
        note: 'propensity vs capability: how often agents reach out of a leaky sandbox and which controls cut that rate.',
      },
      {
        slug: 'cross-tenant-kv-cache-isolation',
        note: 'the pooled-cache admission failure: how shared inference infrastructure leaks across tenants and what operators should verify.',
      },
      {
        slug: 'm365-connector-write-defaults',
        note: 'the default that moved without an admin action: write tools went from blocked to needs-approval on December 9, and only Blocked is respected.',
      },
    ],
    crossLinks:
      'The tooling Deep Dive and the sandbox corpus cite each other; the shell piece cites the tooling piece in-body. The KV-cache piece connects to Cost and operating economics (pool sizing as operating cost) and to Agent memory, state and self-improvement (the shared-state isolation hazard in Branching Brain); the sandbox piece connects to Agent memory (the eval-awareness thread).',
    asOf:
      'Framing drafted 2026-12-06 from the three spokes as read that day; vendor documents inside the spokes carry their own dates and recheck dates.',
  },
  {
    slug: 'agent-memory',
    title: 'Agent memory, state and self-improvement: what persists and what it risks',
    intro:
      'I followed what persists across runs: conversation versus execution state, file-backed memory versus specialized stores, frozen exploratory memory, and refinement-persisted skills. Each piece also documents what persistence preserves besides lessons — stale leases, bad rules, cheating shortcuts. The hub answers one question: what to verify before a resumed or "improved" agent acts. Infrastructure-sharing economics (shared GPU state, fan-out billing) stays in H5; this hub is about memory quality and refinement persistence, not everything about agents.',
    spokes: [
      {
        slug: 'letta-persistent-agents-memory',
        note: 'the filesystem-memory bet: a 74.0% vendor self-report that is real as a report but unpaired (no stated judge, run count, or matching baseline run).',
      },
      {
        slug: 'rsia-agent-training-free-improvement',
        note: 'reusable memory through exploration, where task selection and exploration cost decide whether the reported gain means much for operators.',
      },
      {
        slug: 'prime-agent-self-improving-rlm-harness',
        note: 'the /refine loop with rollback: refined prompts and memories persisted, and why it is not a sandbox for long-running work.',
      },
    ],
    crossLinks:
      'RSIA and Prime reference the runtime and memory neighbours in-body. Prime connects to Agent security, isolation and approval boundaries (the user-permission containment boundary). Branching Brain — a Cost and operating economics article — is the related infrastructure-sharing neighbour, not a member.',
    scopeNote:
      'The crash-recovery piece scopes out knowledge persistence — that question lives in the Magazine. This hub stays on memory quality and refinement persistence: what to verify before a resumed or "improved" agent acts.',
    asOf:
      'Framing drafted 2026-12-06; the RSIAgent preprint is v2 and the Prime paper is dated 2026-08-05 — figures inside the spokes carry their own dates.',
  },
  {
    slug: 'operating-costs',
    title: 'Cost and operating economics: the meter, not the model',
    intro:
      'I priced a different line of the same ledger in each piece: review-and-rework dominance over token price, per-session RAM, wall-time versus CPU billing meters, loop-vs-native inference cost, fan-out memory plus skill drift, harness choice as its own priced line, open-weights license terms as a priced gate, and mid-tier dominance as a priced map. The method anchor is cost per verified outcome, computed on your hardware and your acceptance rate — not per token. Every spoke below is read through that meter; where a spoke is half architecture explainer or half negative result, the hub links it only for its priced line.',
    spokes: [
      {
        slug: 'ai-yield-cost-per-verified-outcome',
        note: 'the method anchor: cost per verified outcome as the number to approve against; every other spoke links back to this formula.',
      },
      {
        slug: 'jcode-cost-of-parallel-agents',
        note: 'per-session RAM for a fleet (3.3 MB vendor claim audited: what the table omits and what fleet budget it can and cannot support); links the AI-Yield piece in-body (machine-cost vs total-cost).',
      },
      {
        slug: 'kitesurf-browser-without-a-container',
        note: 'per-page memory vs render time (10× lighter, 3× slower) with the WPT decomposition; read here for which billing meter agent renders actually hit.',
      },
      {
        slug: 'save-agentic-video-reasoning',
        note: 'agentic video loops priced against native inference: most loops lose, only long sparse-event video pays, with one named loss.',
      },
      {
        slug: 'branching-brain-shared-gpu-state',
        note: 'three attacks on the fan-out bill (shared GPU memory, unified-memory inference, one server-side skills copy), each with its cost — and its isolation hazard.',
      },
      {
        slug: 'harness-tax-audit',
        note: 'the harness as its own priced line: same model, same tasks, same score at up to 2× the API bill, with first-call context as the meter (September pins; desk audit, no workload replication).',
      },
      {
        slug: 'amazon-ergo-open-weights-audit',
        note: 'open-weights license terms as a priced gate: a $20M hosted-service sign-off plus verified-vs-vendor scores, read against the Bedrock $/task meter (December pins; release audit, no independent rerun).',
      },
      {
        slug: 'minimax-m4-pre-release-audit',
        note: 'a priced API with an unopened weights story: triple-read $0.80/$3.10 meter and two within-a-point coding rows, with self-host economics held open until the weights land (December pins; pre-release audit, no live testing).',
      },
      {
        slug: 'mid-tier-value-map',
        note: 'the mid-tier as a dominance map: MiniMax-M4 over two pricier rivals on both axes and the $0.10 budget pocket, with contributor discounts scoped out (December pins; price-performance audit, no independent rerun).',
      },
      {
        slug: '2026-model-releases-year-end',
        note: 'the year-end catalogue: twenty-eight 2026 releases in one ranked table with verified prices and the eval behind each verdict, read here for which rows earn budget (December pins; desk audit, no model runs).',
      },
    ],
    crossLinks:
      'DeepInfer (the revenue-rate thread), OpenHands (the price-per-solve table), MKA (the 5× price gap), KV-cache (pool sizing as operating cost); Branching Brain connects to Agent memory, state and self-improvement (the crash-recovery taxonomy) and to Agent security, isolation and approval boundaries (the shared-memory isolation hazard).',
    scopeNote:
      'Every spoke below is read for its priced line — the meter, not the model. Where a piece is half architecture explainer or half negative result, the hub links it only for what it bills.',
    asOf:
      'Framing drafted 2026-12-06; SAVE dollar figures are run-time API rates (preprint v1, 11 Nov 2026), the jcode changelog moves at v1.4.1 with releases every few days (pin any reused figure), the Kitesurf WPT snapshot is 4 Dec 2026 with no post-beta price table (open meter question).',
  },
];

export function getHub(slug: string | undefined): TopicHub | undefined {
  if (!slug) return undefined;
  return TOPIC_HUBS.find((hub) => hub.slug === slug);
}
