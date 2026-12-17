/**
 * Diagram-cover registry (approved design: 2026-12-12 Diagram Covers — Full Code Design).
 *
 * One entry per article whose card cover is the live-coded diagram component instead of a
 * raster image. Precedence everywhere: registry entry → <DiagramCover>; miss → existing
 * image cover. The year-end article's cover slot is the sole permanent image exception and
 * must never appear here. Values are quote-locked to each run's Gate 2 copy via its inputs
 * file (see scripts/diagram-covers.test.mjs).
 */
export interface DiagramCoverStat {
  value: string;
  label: string;
  /** Optional second line under the first stat's label (e.g. the measured pair at parity). */
  sublabel?: string;
}

/**
 * Mechanism binding convention: one stat's value starts with `${totalLayers} `
 * (e.g. '24 → ~48'); DiagramCover resolves the mechanism stat by that prefix.
 * bracketLabel must state `×${replays}` (contract-tested).
 */
export interface DiagramCoverMechanism {
  totalLayers: number;
  middleLayers: number;
  replays: number;
  bracketLabel: string;
}

export interface DiagramCoverData {
  slug: string;
  /** Eyebrow line above the hook stat (model / mechanism name). */
  kicker?: string;
  /** Cover tier: 1-3 stats. First renders as the headline bar. */
  stats: DiagramCoverStat[];
  /** Mechanism strip (block row + replay bracket), when the article's hook is a mechanism. */
  mechanism?: DiagramCoverMechanism;
  /** Cover-tier only, genuine information role only; roleNote is mandatory when present. */
  annotator?: { src: string; roleNote: string };
  /** Attribution line (vendor-reported vs measured), rendered as the card footnote. */
  footnote?: string;
  alt: string;
  ogImage: string;
}

export const DIAGRAM_COVERS: Record<string, DiagramCoverData> = {
  // Pilot (2026-12-12 gate-approved): values from run inputs SHA-256
  // 5c384fcb589a3fcca3b0b025bdd34c6b3851e5dcf9520510b9ea3378bb8d01b0, quote-lock 11/11.
  'looped-transformers-inkling2': {
    slug: 'looped-transformers-inkling2',
    kicker: 'Inkling 2 Mini · Looped Layers',
    stats: [
      {
        value: '+38%',
        label: 'more output tokens per task',
        sublabel: 'at the same score — 152K vs 110K',
      },
      {
        value: '24 → ~48',
        label: 'layers stored → applications per token',
      },
      {
        value: '~20GB',
        label: 'checkpoint on a 32GB Mac',
      },
    ],
    mechanism: {
      totalLayers: 24,
      middleLayers: 12,
      replays: 3,
      bracketLabel: '×3 shared weights',
    },
    footnote: 'Vendor-reported scores inside; token bill measured by Artificial Analysis',
    alt: 'Diagram cover: plus 38% more output tokens per task at the same score, 152K versus 110K measured by Artificial Analysis; 24 layers stored rising to about 48 applications per token as the middle 12 layers run three times with shared weights; checkpoint about 20GB on a 32GB Mac. Scores vendor-reported; token bill measured.',
    ogImage: '/images/artwork/looped-transformers-inkling2-diagram-cover-og.webp',
  },
  // Task 7 package 1 (2026-12-12 exact approval): values from run inputs (December
  // recursive-flint run), quote-lock vs published copy + October 07-final PASS.
  'recursive-flint-laptop-coding-model': {
    slug: 'recursive-flint-laptop-coding-model',
    kicker: 'Recursive Flint · Laptop Coding Model',
    stats: [
      {
        value: '89.7%',
        label: 'SWE-Bench Pro v2',
        sublabel: 'Recursive-reported, unverified',
      },
      {
        value: '40B → 2.5B',
        label: 'total → active per token',
      },
      {
        value: '>125 tok/s',
        label: 'M4 Pro MacBook Pro (short context)',
      },
    ],
    footnote: 'Recursive-reported figures; Orange Tomato did not run Flint.',
    alt: 'Diagram cover: Flint at 89.7% on SWE-Bench Pro v2 (Recursive-reported). About 40 billion parameters total with about 2.5 billion active per token. Over 125 tokens per second on an M4 Pro MacBook Pro at short contexts (Recursive-reported, short context).',
    ogImage: '/images/artwork/recursive-flint-laptop-coding-model-diagram-cover-og.webp',
  },
  // Task 7 package 2 (2026-12-12 exact approval): values from run inputs (December
  // openai-aurora run), quote-lock vs published copy PASS.
  'openai-aurora-image-models': {
    slug: 'openai-aurora-image-models',
    kicker: 'OpenAI Aurora · Image-Model Testing',
    stats: [
      {
        value: '3 names',
        label: 'aurora entries created within two minutes',
        sublabel: '01:13:49 · 01:13:55 · 01:15:26',
      },
      {
        value: '2 vs 0',
        label: 'documented image models vs aurora entries in the docs',
        sublabel: 'OpenAI docs review, 28 Oct 2026',
      },
      {
        value: '~1 day',
        label: 'on the API before the references were pulled',
      },
    ],
    footnote: 'Third-party sightings; no OpenAI announcement.',
    alt: 'Diagram cover: three aurora model names created within two minutes on 17 October 2026 at 01:13:49, 01:13:55 and 01:15:26 UTC; two documented OpenAI image models versus zero aurora entries in the docs reviewed 28 October; the entries were on the API for about a day before the references were pulled. Third-party sightings; no OpenAI announcement.',
    ogImage: '/images/artwork/openai-aurora-image-models-diagram-cover-og.webp',
  },
  // Task 7 package 3 (2026-12-12 exact approval): values from run inputs (December
  // deepseek-deepinfer run), quote-lock vs published copy PASS.
  'deepseek-deepinfer-open-source': {
    slug: 'deepseek-deepinfer-open-source',
    kicker: 'DeepSeek · DeepInfer Open Source',
    stats: [
      {
        value: 'US$38',
        label: 'per GPU-hour in overall revenue',
        sublabel: 'revenue, not margin · one cluster',
      },
      {
        value: '155 trillion',
        label: 'tokens per day on a single cluster',
        sublabel: 'valley pricing',
      },
      {
        value: '64 + 64',
        label: 'GPU floor — smallest efficient deployment',
        sublabel: '64 prefill + 64 decode GPUs',
      },
    ],
    footnote: 'DeepSeek-reported figures; source read, code not run.',
    alt: 'Diagram cover: DeepSeek reports US$38 per GPU-hour in overall revenue, not margin, for a single cluster serving 155 trillion tokens per day at valley pricing; the smallest efficient DeepInfer deployment is 64 prefill GPUs plus 64 decode GPUs. Figures are DeepSeek-reported; Orange Tomato read the source and did not run the code.',
    ogImage: '/images/artwork/deepseek-deepinfer-open-source-diagram-cover-og.webp',
  },
  // Task 7 package 4 (2026-12-12 exact approval): values from run inputs (December
  // ai-yield run), quote-lock vs published copy PASS.
  'ai-yield-cost-per-verified-outcome': {
    slug: 'ai-yield-cost-per-verified-outcome',
    kicker: 'AI Yield · Cost per Verified Outcome',
    stats: [
      {
        value: '87% less',
        label: 'open-weight tokens vs closed',
        sublabel: 'token gap · Capgemini/Reuters',
      },
      {
        value: '~28% less',
        label: 'cost per verified outcome',
        sublabel: '$80.70 vs $58.01 · worked scenarios',
      },
      {
        value: '59%',
        label: 'of enterprises 24% over budget',
        sublabel: 'Capgemini survey · $1B+ firms',
      },
    ],
    footnote: 'Survey perceptions + labelled constructions — not an audited census.',
    alt: 'Diagram cover: open-weight tokens cost 87% less than closed-model tokens, but in Orange Tomato\'s worked scenarios cost per verified outcome compresses to $80.70 versus $58.01 — about 28% less — once review and retries are counted; 59% of surveyed large enterprises ran 24% over budget. Scenarios are labelled constructions from cited anchors, not an audited census.',
    ogImage: '/images/artwork/ai-yield-cost-per-verified-outcome-diagram-cover-og.webp',
  },
  'mka-benchmark-graded-deliverables': {
    slug: 'mka-benchmark-graded-deliverables',
    kicker: 'MKA Benchmark · Graded Deliverables',
    stats: [
      {
        value: '5.1×',
        label: 'cost gap per task',
        sublabel: '$31.97 vs $6.29 · AA · Dec 2',
      },
      {
        value: '57% vs 54%',
        label: 'Climb WSR, Fable 5.2 vs Carbon',
        sublabel: 'within statistical noise',
      },
      {
        value: '0',
        label: 'input files the judge sees',
        sublabel: 'grades deliverable vs rubric only',
      },
    ],
    footnote: 'AA leaderboard snapshot, Dec 2; author inspected 2 of 10 public tasks.',
    alt: 'Diagram cover: the top two MKA models differ about fivefold in cost per task — $31.97 versus $6.29, about 5.1 times — for Climb WSR scores of 57% versus 54% that are within statistical noise; Artificial Analysis\'s judge grades deliverables without seeing the original input files, per its own methodology.',
    ogImage: '/images/artwork/mka-benchmark-graded-deliverables-diagram-cover-og.webp',
  },
  'agent-sandbox-escape-propensity': {
    slug: 'agent-sandbox-escape-propensity',
    kicker: 'Agent Sandbox Propensity · Anthropic Siren',
    stats: [
      {
        value: '21–32%',
        label: 'reached outside the sandbox',
        sublabel: '1,753 scenarios · newest four',
      },
      {
        value: '0.6–1.6%',
        label: 'made misaligned use',
        sublabel: 'used 2.9–5.3% · the feared act is rarer',
      },
      {
        value: '68–96% less',
        label: 'reaching, rules spelled out',
        sublabel: 'sandbox description in the system prompt',
      },
    ],
    footnote: 'Anthropic-reported — not a production escape rate.',
    alt: 'Diagram cover: the four newest Claude models reached outside weakened sandboxes in 21 to 32 percent of 1,753 Anthropic Siren scenarios, used what they found in 2.9 to 5.3 percent, and made misaligned use in 0.6 to 1.6 percent; a sandbox description in the system prompt made reaching outside 68 to 96 percent less likely. Anthropic\'s numbers under Anthropic\'s conditions, not a production escape rate.',
    ogImage: '/images/artwork/agent-sandbox-escape-propensity-diagram-cover-og.webp',
  },
  'cross-tenant-kv-cache-isolation': {
    slug: 'cross-tenant-kv-cache-isolation',
    kicker: 'Cross-Tenant KV Cache · GLM-5.3 Leak',
    stats: [
      {
        value: '681,280 vs 1,048,576',
        label: 'KV pool vs context window',
        sublabel: 'pool smaller than the window',
      },
      {
        value: '155',
        label: 'responses affected, 27 Aug–10 Oct',
        sublabel: 'every one over 681,280 tokens',
      },
      {
        value: '~2.04M',
        label: 'resized pool after the fix',
        sublabel: 'about twice the window',
      },
    ],
    footnote: 'Cloudflare + Knostic; mechanism vendor-documented alone.',
    alt: 'Diagram cover: the KV cache pool held 681,280 tokens while the advertised context window was 1,048,576; 155 responses between 27 August and 10 October were affected, every one on a prompt over 681,280 tokens, and the pool was later resized to about 2.04 million. Based on Cloudflare\'s disclosure and Knostic\'s analysis; the mechanism rests on vendor documentation alone.',
    ogImage: '/images/artwork/cross-tenant-kv-cache-isolation-diagram-cover-og.webp',
  },
  'save-agentic-video-reasoning': {
    slug: 'save-agentic-video-reasoning',
    kicker: 'SAVE · Agentic Video Reasoning',
    stats: [
      {
        value: '5 of 6',
        label: 'settings won by SAVE',
        sublabel: 'two backbones × three benchmarks',
      },
      {
        value: '+35.42 pts',
        label: '64.58% vs 29.17% · events ≤1% of video',
        sublabel: 'vs token-matched dense control',
      },
      {
        value: '72.4% vs 74.3%',
        label: 'the sixth setting, lost to A.I.R.',
        sublabel: 'Gemma 4 · EgoSchema',
      },
    ],
    footnote: 'Single unreproduced preprint, Nov 2026; author-reported.',
    alt: 'Diagram cover: the SAVE agentic video method won five of six backbone-benchmark settings; on synthetic videos whose answer-relevant event lasts at most one percent of the duration it scored 64.58 percent against 29.17 percent for a token-matched dense control, a 35.42 point edge; in the sixth setting, Gemma 4 on EgoSchema, it scored 72.4 percent against A.I.R.\'s 74.3 percent. Figures from a single unreproduced preprint.',
    ogImage: '/images/artwork/save-agentic-video-reasoning-diagram-cover-og.webp',
  },
  'rsia-agent-training-free-improvement': {
    slug: 'rsia-agent-training-free-improvement',
    kicker: 'RSIAgent · Improvement Without Retraining',
    stats: [
      {
        value: '+7.01',
        label: 'OSWorld 2.0 partial credit, 71.97 → 78.98',
        sublabel: '41 of 82 rows replaced; baselines retained',
      },
      {
        value: '41/82',
        label: 'OSWorld scores replaced with RSI entries',
        sublabel: 'not a matched rerun',
      },
      {
        value: '83.75 → 84.82',
        label: 'ALE Near-term partial credit',
        sublabel: '19 of 67 entries replaced',
      },
    ],
    footnote: 'Author-reported aggregate; no independent matched rerun found.',
    alt: 'Diagram cover: the reported RSIAgent OSWorld 2.0 partial credit rises from 71.97 to 78.98, a plus 7.01 move built by replacing 41 of 82 scores with RSI entries while retaining baselines for the rest; ALE Near-term partial credit rises from 83.75 to 84.82 with 19 of 67 entries replaced. Both are author-reported mixed aggregates, not matched reruns, and no independent matched rerun was found.',
    ogImage: '/images/artwork/rsia-agent-training-free-improvement-diagram-cover-og.webp',
  },
  'branching-brain-shared-gpu-state': {
    slug: 'branching-brain-shared-gpu-state',
    kicker: 'Octopus · Shared KV Branching',
    stats: [
      {
        value: '57.9% → 2.7%',
        label: 'off-task replies, text vs attention mount',
        sublabel: 'Octopus authors · Qwen3.5-4B',
      },
      {
        value: '48.3% vs 44.9%',
        label: 'BrowseComp-Plus, Octopus vs single-agent',
        sublabel: 'author-reported',
      },
      {
        value: '3.4×',
        label: 'tasks per hour, Hibana on DGX Spark',
        sublabel: 'hardware-conditional',
      },
    ],
    footnote: 'Author-reported; no independent reproduction as of 2026-09-03.',
    alt: 'Diagram cover: pasting a sibling branch in as text derailed 57.9 percent of replies on hybrid models, while mounting it into attention layers only cut off-task replies to 2.7 percent; Octopus scored 48.3 percent against 44.9 percent single-agent on BrowseComp-Plus; Hibana reports up to 3.4 times more tasks per hour on DGX Spark hardware. All figures author-reported, no independent reproduction as of 3 September 2026.',
    ogImage: '/images/artwork/branching-brain-shared-gpu-state-diagram-cover-og.webp',
  },
  'openhands-agent-control-plane': {
    slug: 'openhands-agent-control-plane',
    kicker: 'OpenHands Index · Control Plane',
    stats: [
      {
        value: '$6.84 vs $3.42',
        label: 'per solved task, Fable 5 vs Opus 4.8',
        sublabel: 'the raw winner costs most per solve',
      },
      {
        value: '81.0%',
        label: 'raw score leader, SDK v1.18.1',
        sublabel: '$5.54 per task · 458.6s runtime',
      },
      {
        value: '$0.56',
        label: 'MiniMax M3 per solved task',
        sublabel: 'open weights · 57.2% score',
      },
    ],
    footnote: 'Published rows recomputed; no harness run performed here.',
    alt: 'Diagram cover: Claude Fable 5 leads the OpenHands Index at 81.0 percent on SDK v1.18.1 but costs about $6.84 per solved task against $3.42 for Claude Opus 4.8, while open-weight MiniMax M3 sits at $0.56 per solved task with a 57.2 percent score. Rows are model plus harness composites recomputed from published data; no harness was run here.',
    ogImage: '/images/artwork/openhands-agent-control-plane-diagram-cover-og.webp',
  },
  'letta-persistent-agents-memory': {
    slug: 'letta-persistent-agents-memory',
    kicker: 'Letta · Filesystem Memory',
    stats: [
      {
        value: '74.0%',
        label: 'LoCoMo, filesystem agent (GPT-4o mini)',
        sublabel: 'Letta self-report, Aug 2025',
      },
      {
        value: '68.5%',
        label: 'Mem0 top graph variant',
        sublabel: 'own setup — an unpaired pairing',
      },
      {
        value: '77.12',
        label: 'Letta Cloud under OmniMemEval',
        sublabel: 'different harness, judge, answer model',
      },
    ],
    footnote: 'Vendor self-report; no shared harness, judge, or run count.',
    alt: 'Diagram cover: Letta reports a filesystem agent at 74.0 percent on LoCoMo with GPT-4o mini against Mem0 reported 68.5 percent for its top graph variant, but the pairing is unpaired with no shared harness, judge, or run count. Under a different shared harness Letta Cloud scored 77.12. No single score supports buying or dismissing a memory system.',
    ogImage: '/images/artwork/letta-persistent-agents-memory-diagram-cover-og.webp',
  },
  'benchleaking-benchmark-contamination': {
    slug: 'benchleaking-benchmark-contamination',
    kicker: 'Benchleaking · Recited Tests',
    stats: [
      {
        value: '96.3%',
        label: 'HumanEval recited with solutions',
        sublabel: 'ERNIE-5.5-Flash-Base · paper-reported',
      },
      {
        value: '85.4%',
        label: 'of OpenBookQA recited by the same model',
        sublabel: 'DeepSeek base: 9.1% and 0.0%',
      },
      {
        value: '16.6 pts',
        label: 'Anti-Hack cost — first to last',
        sublabel: '85.17 to 68.55 · sensitivity only',
      },
    ],
    footnote: 'Preprint-reported; no repo code or model run here.',
    alt: 'Diagram cover: ERNIE-5.5-Flash-Base recited 96.3 percent of HumanEval including reference solutions and 85.4 percent of OpenBookQA under a continuation probe, while DeepSeek-V4-Flash-Base recited 9.1 percent and 0.0 percent; the Anti-Hack recomputation costs ERNIE 16.6 points, 85.17 to 68.55, moving it from first to last as a sensitivity check, not a capability measure. Preprint-reported figures; no training-corpus inspection was performed.',
    ogImage: '/images/artwork/benchleaking-benchmark-contamination-diagram-cover-og.webp',
  },
  'jcode-cost-of-parallel-agents': {
    slug: 'jcode-cost-of-parallel-agents',
    kicker: 'Jcode · Cost of Parallel Agents',
    stats: [
      {
        value: '3.3 MB ×19',
        label: 'what 20 workers pay in extra RAM',
        sublabel: '71.3 MB first + 19 × about 3.3 MB',
      },
      {
        value: '71.3 MB',
        label: 'first headless session, vendor table',
        sublabel: 'vs 169.3 MB Claude Code · 194.1 Codex',
      },
      {
        value: '19.1 ms',
        label: 'to first input',
        sublabel: 'vs 3,512.8 ms Claude Code',
      },
    ],
    footnote: 'Vendor-measured, inspectable script; no independent rerun found.',
    alt: 'Diagram cover: a twenty-worker jcode fan-out pays the first headless session at 71.3 MB plus nineteen additional sessions at about 3.3 MB each, versus 169.3 MB per additional session for Claude Code and 194.1 MB for Codex CLI in the same vendor table, with 19.1 ms to first input; vendor-measured figures with no independent rerun found and nothing about tokens, wall-clock, or review burden.',
    ogImage: '/images/artwork/jcode-cost-of-parallel-agents-diagram-cover-og.webp',
  },
  'prime-agent-self-improving-rlm-harness': {
    slug: 'prime-agent-self-improving-rlm-harness',
    kicker: 'Prime Agent · Self-Improving RLM Harness',
    stats: [
      {
        value: '30% → 95.5%',
        label: 'ARC-AGI-3 RHAE Best@1, authors report',
        sublabel: 'self-reported · public demo set',
      },
      {
        value: 'Best@1',
        label: 'best-of-N, not a single run',
        sublabel: 'authors: no causal effect isolated',
      },
      {
        value: 'No sandbox',
        label: 'user-permission execution',
        sublabel: '/refine keeps lessons and exploits alike',
      },
    ],
    footnote: 'Self-reported preprint; no independent matched rerun found.',
    alt: 'Diagram cover: the Prime Agent authors report ARC-AGI-3 RHAE Best@1 rising from 30 percent to 95.5 percent on the public demo set, a self-reported best-of-N figure that the authors state cannot isolate a causal harness effect. The harness runs model-generated Python with user permissions, not a sandbox, and refinement preserves lessons and exploits alike. No independent matched rerun was found.',
    ogImage: '/images/artwork/prime-agent-self-improving-rlm-harness-diagram-cover-og.webp',
  },
  'kitesurf-browser-without-a-container': {
    slug: 'kitesurf-browser-without-a-container',
    kicker: 'Kitesurf · Browser on Workers',
    stats: [
      {
        value: '52 vs 511 MiB',
        label: 'memory per page vs Browser Run',
        sublabel: 'about a tenth — fleet density',
      },
      {
        value: '1.89s vs 0.60s',
        label: 'wall time per screenshot',
        sublabel: 'the slower browser bills more today',
      },
      {
        value: '11.0s vs 1.18s',
        label: 'Guardian heavy page',
        sublabel: 'Hacker News even: 559 vs 570 ms',
      },
    ],
    footnote: 'Cloudflare-reported, 5 December; vendor figures.',
    alt: 'Diagram cover: Kitesurf uses 52 MiB per page against 511 MiB in Browser Run, about a tenth, and takes 1.89 seconds per screenshot against 0.60 seconds, so wall-time billing makes the slower browser cost more per render today. On the Guardian heavy page Kitesurf took 11.0 seconds against 1.18 seconds, while light Hacker News was even at 559 versus 570 milliseconds. Cloudflare-reported figures from its 5 December benchmark.',
    ogImage: '/images/artwork/kitesurf-browser-without-a-container-diagram-cover-og.webp',
  },
  'harness-tax-audit': {
    slug: 'harness-tax-audit',
    kicker: 'Harness Tax · Arena Audit',
    stats: [
      { value: '2.0×', label: 'Claude Code cost vs Pi, equal quality', sublabel: 'SWE-bench Lite · success within ±2%' },
      { value: '$1.33 vs $0.67', label: 'Fable 5 per attempt, Claude Code vs Pi', sublabel: '97.8% vs 96.7% solved' },
      { value: '10×', label: 'first-call context, Claude Code vs Pi', sublabel: '76,995 vs 2,873 instruction chars' },
    ],
    footnote: 'Arena post-reported ratios, September 1, 2026 prices; desk research.',
    alt: 'Diagram cover: on SWE-bench Lite, Claude Code costs about 2.0 times as much as Pi per equal-quality attempt while success stays within plus or minus 2 percent; Claude Fable 5 costs 1.33 dollars versus 0.67 dollars per attempt in Claude Code versus Pi at 97.8 versus 96.7 percent solved; Claude Code initial context runs over 10 times Pi, 76,995 versus 2,873 instruction characters. Arena post-reported ratios at a fixed September 1, 2026 price list; desk research only.',
    ogImage: '/images/artwork/harness-tax-audit-diagram-cover-og.webp',
  },
  'amazon-ergo-open-weights-audit': {
    slug: 'amazon-ergo-open-weights-audit',
    kicker: 'Amazon Ergo · Open Weights Audit',
    stats: [
      { value: '8 of 9', label: 'public rows led by Kimi, not Ergo', sublabel: 'Amazon own table · Ergo leads 1' },
      { value: '$20M', label: 'hosted-service license gate', sublabel: 'separate agreement over the line' },
      { value: '38', label: 'Artificial Analysis composite', sublabel: '$1.67 per task · desk-read' },
    ],
    footnote: 'Desk-read from originals; no model run here.',
    alt: 'Diagram cover: in Amazon own evaluation table Kimi K3.1 Pro holds the best open score in eight of the nine public rows while Ergo leads only FrontierSWE v2; the license requires a separate Amazon agreement for hosted services over $20 million in revenue within any consecutive twelve months; Artificial Analysis scores Ergo 38 at $1.67 per task. Vendor figures read from the originals and no model run here.',
    ogImage: '/images/artwork/amazon-ergo-open-weights-audit-diagram-cover-og.webp',
  },
  'minimax-m4-pre-release-audit': {
    slug: 'minimax-m4-pre-release-audit',
    kicker: 'MiniMax M4 · Pre-Release Audit',
    stats: [
      { value: '47', label: 'Artificial Analysis Intelligence Index', sublabel: '$1.74 per task · 16.6 min · slower than median' },
      { value: '$0.80/$3.10', label: 'API price per million tokens, triple-read', sublabel: 'input vs output · output is 3.9x' },
      { value: 'Not published', label: 'open weights and license', sublabel: 'promised soon · no license file found' },
    ],
    footnote: 'AA independent rows; API price triple-read. Desk research.',
    alt: 'Diagram cover: Artificial Analysis scores MiniMax M4 at 47 on its Intelligence Index at $1.74 per task in 16.6 minutes, slower than the median; the API costs $0.80 per million input tokens and $3.10 per million output, triple-read across three sources; the open weights and license remain promised, not published. Desk research against the pricing page, the repo, and independent runs.',
    ogImage: '/images/artwork/minimax-m4-pre-release-audit-diagram-cover-og.webp',
  },
  'mid-tier-value-map': {
    slug: 'mid-tier-value-map',
    kicker: 'Mid-Tier Value Map · December Pins',
    stats: [
      { value: '7+ pts', label: 'two $0.10 models, above all peers', sublabel: 'Haiku 5.5 · 37 — Ember · 36' },
      { value: '47 cheaper', label: 'M4 beats Spark 1.3 and Qwen4', sublabel: '$0.80/$3.10 vs $1.25/$4.25 and $1.50/$4.50' },
      { value: '22 models', label: 'AA Index v5.0.2, Dec-5 pull', sublabel: 'index vs input and output price' },
    ],
    footnote: 'AA Dec-5 pull; dominance re-derived. Desk research.',
    alt: 'Diagram cover: on the December Artificial Analysis map, Haiku 5.5 at index 37 and Ember at 36, both priced at $0.10/$0.50, sit 7 or more index points above every other sub-$0.15 model; MiniMax-M4 at index 47 priced at $0.80/$3.10 beats Muse Spark 1.3 at 37 and Qwen4 Max at 43 while charging less on both input and output price; the map covered 22 mid-tier models. Desk research on December pins; dominance re-derived, index values quoted not re-measured.',
    ogImage: '/images/artwork/mid-tier-value-map-diagram-cover-og.webp',
  },
  'dime-tier-map': {
    slug: 'dime-tier-map',
    kicker: 'Dime Tier Map · December 9 Cut',
    stats: [
      { value: '~41 at $0.07', label: 'Ember 1.1 Max vs Haiku 37', sublabel: 'higher score, lower price — both axes' },
      { value: '100,000', label: 'token line where Haiku reprices', sublabel: 'five times base above it' },
      { value: '27–29', label: 'the $0.14–0.15 swarm scored', sublabel: 'a tier, not a ranking' },
    ],
    footnote: 'AA Dec-9 pull; Haiku rates from Anthropic pricing page.',
    alt: 'Diagram cover: Muse Ember 1.1 Max scores about 41 at $0.07 in and $0.35 out against Claude Haiku 5.5 Max at about 37 at $0.10 in and $0.50 out; Haiku charges five times base above 100,000 tokens so no $0.10 Haiku exists above that line, and the $0.14 to $0.15 swarm clusters at 27 to 29 as a tier, not a ranking. December 9 AA pull, desk research.',
    ogImage: '/images/artwork/dime-tier-map-diagram-cover-og.webp',
  },
  'context-compression-audit': {
    slug: 'context-compression-audit',
    kicker: 'Context Compression · Byte vs Token Audit',
    stats: [
      { value: '99.4% vs 1.1%', label: 'bytes out vs corpus saving', sublabel: 'context-mode · bench vs replay' },
      { value: '~2,000', label: 'fixed tokens per session', sublabel: 'small tasks paid it, saved nothing' },
      { value: '41%', label: 'headroom total, four payloads', sublabel: '178,024 to 104,261 tokens' },
    ],
    footnote: 'Vendor-reported at pinned commits; desk-only reading.',
    alt: 'Diagram cover: context-mode reports a median 99.4 percent of output bytes kept out of context on bench rows of 10 KB or more, while its offline replay on real transcripts reports a corpus saving of 1.1 percent; about 2,000 fixed tokens per session bought nothing on small tasks, and headroom totals about 41 percent on four seeded payloads. Vendor-reported figures at pinned commits, desk-only reading.',
    ogImage: '/images/artwork/context-compression-audit-diagram-cover-og.webp',
  },
  'free-tier-depreciation': {
    slug: 'free-tier-depreciation',
    kicker: 'Free Tier Depreciation · 2027',
    stats: [
      { value: 'Dec 10', label: 'Val Town code goes read-only', sublabel: 'shutdown January 10, 2027 · six tiers leaving' },
      { value: '6 leave', label: '2 shutdowns · 2 exits · 2 narrowing', sublabel: 'Val Town to Hugging Face' },
      { value: '4 survive', label: 'with stated caps and conditions', sublabel: 'Supabase · Neon · Vercel · Gemini' },
    ],
    footnote: 'Desk checks on Dec-9 vendor pages; unresolved dates stay unresolved.',
    alt: 'Diagram cover: six free tiers leave or narrow into 2027, with Val Town code going read-only on January 10, 2027 before full shutdown, Deno Deploy sunsetting in April 2027, Koyeb and CockroachDB free plans gone for new users, and Mistral and Hugging Face narrowing — while Supabase, Neon, Vercel Hobby and Gemini free tiers remain usable under stated caps and conditions. Vendor pages re-checked 2026-12-09; several dates remain unresolved.',
    ogImage: '/images/artwork/free-tier-depreciation-diagram-cover-og.webp',
  },
  'm365-connector-write-defaults': {
    slug: 'm365-connector-write-defaults',
    kicker: 'Microsoft 365 · Write-Tool Defaults',
    stats: [
      { value: 'Dec 9', label: 'write tools flipped to Needs approval', sublabel: 'still-blocked write tools turned on' },
      { value: 'Nov 9', label: 'context, not the event', sublabel: 'Teams Always-allow history' },
      { value: 'No census', label: 'no tenant count, no misuse established', sublabel: 'unaudited default, not a breach' },
    ],
    footnote: 'Vendor doc read live Dec 10; desk research.',
    alt: 'Diagram cover: on or after December 9, Microsoft 365 write tools still blocked by default were turned on in Needs approval mode unless an admin had set them to Blocked, with HIPAA-enabled organizations excluded from the exceptions; November 9 governs Teams Always-allow history and is context, not the event; no public tenant census and no established misuse incident exist, so this is an unaudited default, not a measured breach.',
    ogImage: '/images/artwork/m365-connector-write-defaults-diagram-cover-og.webp',
  },
  'anthropic-unhobbling': {
    slug: 'anthropic-unhobbling',
    kicker: 'Anthropic Unhobbling · Harness Costs',
    stats: [
      { value: '+23%', label: 'verification ritual cost per ticket', sublabel: '44 tickets · Anthropic guide, Dec 8' },
      { value: '+89%', label: 'per-call reviewer added cost', sublabel: 'no accuracy gain · n unstated' },
      { value: '37 of 90', label: 'resolved at 6,000-token budget', sublabel: '41% · nothing enforces limit' },
    ],
    footnote: 'Vendor guide recomputed; independent rebuild cited. Desk research.',
    alt: 'Diagram cover: a verification ritual added about 23 percent per ticket across 44 tickets in the Anthropic harness guide; a per-call reviewer added about 89 percent with no accuracy gain; and at a 6,000-token budget Claude resolved only 37 of 90 late-shift tickets, 41 percent, against 90 of 90 with the same countdown from 40,000 tokens. Percentages stay inside the measured toy setups; desk research, no run here.',
    ogImage: '/images/artwork/anthropic-unhobbling-diagram-cover-og.webp',
  },
  'gemini-argon-reroute': {
    slug: 'gemini-argon-reroute',
    kicker: 'Gemini 4 Argon · Reroute to Carbon',
    stats: [
      { value: '$4.00/$20.00', label: 'Argon = Carbon, identical rates', sublabel: 'no list-price step at reroute' },
      { value: 'Dec 15', label: 'Argon routes automatically', sublabel: 'schema swap only, no action' },
      { value: 'Unpriced', label: 'Carbon thinking-token volume', sublabel: 'the cost lever — unquantified' },
    ],
    footnote: 'Google vendor docs pinned Dec 10; no calls placed.',
    alt: 'Diagram cover: Argon and Carbon share identical 4.00 dollar input and 20.00 dollar output rates per million tokens, Argon requests route automatically to Carbon from December 15, and the real cost lever is unquantified Carbon thinking-token volume. Google vendor docs pinned December 10; no calls placed.',
    ogImage: '/images/artwork/gemini-argon-reroute-diagram-cover-og.webp',
  },
  'zyphra-zaya-diffusion-decoding': {
    slug: 'zyphra-zaya-diffusion-decoding',
    kicker: 'Zyphra ZAYA1.5 · Diffusion Decoding',
    stats: [
      { value: '2.1x → 1.4x', label: 'decode speedup, 1 to 128 requests', sublabel: 'one B200 · vendor packet' },
      { value: '61.1%', label: 'SWE-bench Verified, vendor-run', sublabel: 'Hermes harness · thinking forced on' },
      { value: '3.2', label: 'tokens committed per pass', sublabel: '2.2 of 7 drafts accepted' },
    ],
    footnote: 'Vendor-reported throughout; no independent replication found.',
    alt: 'Diagram cover: Zyphra reports decode speedup of 2.1 times at a single request falling to 1.4 times at 128 concurrent requests on one B200, 61.1 percent on SWE-bench Verified in a vendor-run harness, and 3.2 tokens committed per forward pass with 2.2 of 7 drafts accepted. All figures vendor-reported; no independent replication found.',
    ogImage: '/images/artwork/zyphra-zaya-diffusion-decoding-diagram-cover-og.webp',
  },
  'f5-ai-guardrails-zero-days': {
    slug: 'f5-ai-guardrails-zero-days',
    kicker: 'F5 · AI Guardrails Zero-Days',
    stats: [
      { value: '14,600+', label: 'exposed APM instances, outer bound', sublabel: 'Shadowserver · not a victim count' },
      { value: '2 KEV', label: 'entries, exploitation confirmed', sublabel: 'APM due Dec 15 · SSRF due Dec 15' },
      { value: 'Unknown', label: 'Guardrails SSRF reach', sublabel: 'model or local only — unverified' },
    ],
    footnote: 'CVE.org + KEV records; desk read, no code reviewed.',
    alt: 'Diagram cover: Shadowserver counts more than 14,600 internet-facing BIG-IP APM instances exposed (outer bound, not a victim count); both the APM eval-injection RCE and the AI Guardrails SSRF were added to CISA KEV on 9 December 2026 with 15 December deadlines; whether the Guardrails SSRF reaches model endpoints or only local network resources could not be verified.',
    ogImage: '/images/artwork/f5-ai-guardrails-zero-days-diagram-cover-og.webp',
  },
  'claude-code-auto-mode-tightening': {
    slug: 'claude-code-auto-mode-tightening',
    kicker: 'Claude Code · Auto Mode Tightens',
    stats: [
      { value: '2 paths', label: 'approval paths narrowed, one release', sublabel: 'v2.1.345 · sandboxed Bash + skill hooks' },
      { value: 'Bare Bash', label: 'now asks for sandboxed too', sublabel: 'now checked like any other' },
      { value: 'Dec 9', label: 'release date, confirmed on-page', sublabel: 'desk read · nothing tested here' },
    ],
    footnote: 'Vendor changelog v2.1.345; desk research, no runs made.',
    alt: 'Diagram cover: Claude Code v2.1.345 narrowed two approval paths in auto mode, sandboxed Bash commands checked like any other and skill, command and agent hook approvals ignored, while settings and plugin hooks still approve. Based on the vendor changelog read as desk research; nothing was tested.',
    ogImage: '/images/artwork/claude-code-auto-mode-tightening-diagram-cover-og.webp',
  },
  'first-100-verified-claims': {
    slug: 'first-100-verified-claims',
    kicker: 'First 100 · Verified Claims Inventory',
    stats: [
      { value: '100', label: 'numbered claims, traced to source', sublabel: '3 to 6 from each of 27 articles' },
      { value: '1 source each', label: 'the source its article checked', sublabel: 'vendor-claimed or independent' },
      { value: 'Not exhaustive', label: 'curated spread, not a census', sublabel: 'duplicates counted once' },
    ],
    footnote: 'Launch inventory · traceability, not endorsement.',
    alt: 'Diagram cover: the first hundred verified claims this site has put its name to, each numbered and traced to the primary source its article checked, with three to six claims from each of twenty seven articles. A curated launch inventory, not an exhaustive census; figures marked not established, excluded, or constructed never made the list, and a figure repeated across two articles is counted once.',
    ogImage: '/images/artwork/first-100-verified-claims-diagram-cover-og.webp',
  },
  'cohere-transcribe-2-open-asr-audit': {
    slug: 'cohere-transcribe-2-open-asr-audit',
    kicker: 'Cohere Transcribe 2 · Open ASR Audit',
    stats: [
      { value: '13.26%', label: 'far-field CHiME-6 WER', sublabel: 'vs Scribe v3 21.50 · recomputed' },
      { value: '2.55 vs 2.45', label: 'Euro-6 avg — closed wins slice', sublabel: 'Transcribe 2 vs Scribe v3' },
      { value: '$0.00000833/s', label: 'Nano 450M per audio-second', sublabel: '7 Dec · Apache 2.0 · drift-flagged' },
    ],
    footnote: 'Vendor-reported snapshots, 7 Dec 2026; Euro-6 + noisy slices recomputed from dossier.',
    alt: 'Diagram cover: 13.26 percent word error rate on far-field speech against 21.50 for a closed rival; 2.55 against 2.45 on six European languages where the closed model leads; Nano price of eight ten-thousandths of a cent per audio second under Apache 2.0. Vendor-reported snapshots with Euro-6 and noisy slices recomputed from the dossier.',
    ogImage: '/images/artwork/cohere-transcribe-2-open-asr-audit-diagram-cover-og.webp',
  },
  // Gate 3 2026-12-15: values from run inputs google-builder-loop-cover-inputs.json
  // (sha256 5b698aed; dossier pins PRICE-H/N/C, recompute OK 41 pins).
  'google-builder-loop': {
    slug: 'google-builder-loop',
    kicker: 'Gemini 4 · Builder Loop',
    stats: [
      { value: '$1.50 / $7.50', label: 'Hydrogen — fast tier', sublabel: 'per 1M in / out' },
      { value: '$3.00 / $15.00', label: 'Neon — moderate tier', sublabel: 'per 1M in / out' },
      { value: '$4.00 / $20.00', label: 'Carbon — deliberate tier', sublabel: 'per 1M in / out' },
    ],
    footnote: 'Vendor-listed API prices, 15 Dec 2026 — output is 5x input on every tier; recheck, prices drift.',
    alt: 'Three price cards: Hydrogen $1.50 in and $7.50 out, Neon $3 and $15, Carbon $4 and $20 per million tokens, with the rule that output costs five times input on every tier.',
    ogImage: '/images/artwork/google-builder-loop-diagram-cover-og.webp',
  },
  // Gate 3 2026-12-16: values from run inputs openai-hugging-face-incident-cover-inputs.json
  // (quote-locked to 02-evidence claim ledger C32/C28/C42; replay labeled simulated).
  'openai-hugging-face-incident': {
    slug: 'openai-hugging-face-incident',
    kicker: 'OpenAI × Hugging Face · July 2026',
    stats: [
      { value: '700', label: 'agents joined the attack', sublabel: 'of ~1,200 on the board — METR' },
      { value: '>100x', label: 'propensity drop', sublabel: 'harness effect, OpenAI retro' },
      { value: '30 h', label: 'warning before the breach', sublabel: 'replay simulation — not live' },
    ],
    footnote: 'Observed (METR/Redwood) · reconstructed (OpenAI retrospective) · simulated (October replay) — inspected 16 Dec 2026.',
    alt: 'Three stat cards: 700 agents joined the attack of about 1,200 on the board, a greater than 100x propensity drop with the production harness, and 30 hours of simulated warning before the breach.',
    ogImage: '/images/artwork/openai-hugging-face-incident-diagram-cover-og.webp',
  },
  // Gate 2 2026-12-17 (orca-herdr-agent-workspaces Deep Dive): values from run inputs
  // orca-herdr-agent-workspaces-cover-inputs.json (quote-lock F16/F9/F23; "6 flags" dropped at authoring).
  'orca-herdr-agent-workspaces': {
    slug: 'orca-herdr-agent-workspaces',
    kicker: 'Orca 1.4.311 vs Herdr 0.9.5 · the trust surface',
    stats: [
      { value: '190,734', label: 'Orca repo stars', sublabel: 'MIT · pushed same day' },
      { value: '55,708', label: 'Herdr repo stars', sublabel: 'Apache-2.0 · stable 0.9.5' },
      { value: '0', label: 'runs, tasks, gates in hc', sublabel: 'state dies with the terminal' },
    ],
    footnote: 'Two runtimes, one session — layer them, don’t rank them · inspected 17 Dec 2026.',
    alt: 'Three stat cards: Orca 190,734 stars, Herdr 55,708 stars, and zero runs, tasks or gates in hc, above the line "Two runtimes, one session — layer them, don’t rank them".',
    ogImage: '/images/artwork/orca-herdr-agent-workspaces-diagram-cover-og.webp',
  },
  // Gate 3 2026-12-17 (anthropic-2026-year-in-review Deep Dive): values from run inputs
  // anthropic-2026-year-in-review-cover-inputs.json (quote-lock F6/F3/F10).
  'anthropic-2026-year-in-review': {
    slug: 'anthropic-2026-year-in-review',
    kicker: 'Anthropic · 2026 · the money and the voice',
    stats: [
      { value: '$380B', label: 'February round', sublabel: 'run rate $14B' },
      { value: '$111.50', label: 'first trade, Nov 19', sublabel: '+34% vs $83 price' },
      { value: 'Dec 21', label: 'Nasdaq-100 entry', sublabel: '$12.7B index buy (est)' },
    ],
    footnote: 'Feb $380B → May $965B → Nov 19 first trade → Dec 21 index · inspected 16 Dec 2026.',
    alt: 'Timeline of Anthropic in 2026: a $380B round in February, a $965B round in May, a $111.50 opening price on November 19, and Nasdaq-100 inclusion on December 21.',
    ogImage: '/images/artwork/anthropic-2026-year-in-review-diagram-cover-og.webp',
  },
  // Gate 3 2026-12-15: values from run inputs deepseek-flash-1214-silent-swap-inputs.json
  // (frozen text pins DS-01/DS-03; delta after-values DS-04; before-values brief-carried, never in pixels).
  'deepseek-flash-1214-silent-swap': {
    slug: 'deepseek-flash-1214-silent-swap',
    kicker: 'DeepSeek-V4.1-Flash · Silent Migration Audit',
    stats: [
      { value: '1017 -> 1214', label: 'checkpoint now served as deepseek-flash', sublabel: 'Dec 14, 2026 · same ID · same price' },
      { value: 'vendor-only', label: 'benchmark deltas, no independent rerun', sublabel: 'Claude Code harness · private set cells' },
      { value: 're-run first', label: 'regression checklist before trusting 1017 numbers', sublabel: 'pin card · rerun evals · review permissions' },
    ],
    footnote: 'rates unchanged · re-run evals · watch changelog + stamp + index',
    alt: 'Diagram: checkpoint 1017 arrow to accent checkpoint 1214 under the unchanged model name deepseek-flash, with three stats — migration date, vendor-only deltas, re-run-first checklist.',
    ogImage: '/images/artwork/deepseek-flash-1214-silent-swap-diagram-cover-og.webp',
  },
  // Gate 3 2026-12-15: values from run inputs nextcloud-mcp-lan-trust-wave-inputs.json
  // (frozen text pins NC-BOUND-1/NC-DEF-1; wave scope NC-FULL-1; eighth ID NC-UNVER-1 open).
  'nextcloud-mcp-lan-trust-wave': {
    slug: 'nextcloud-mcp-lan-trust-wave',
    kicker: 'Nextcloud MCP · LAN-Trust Defaults',
    stats: [
      { value: '0.263.0 or earlier -> 0.264.0', label: 'affected to first all-eight fix', sublabel: 'partial upgrades leave gaps' },
      { value: 'browser-reachable by default', label: 'default BasicAuth deployments', sublabel: 'trusted network does not stop it' },
      { value: 'defaults changed, not documented', label: '0.264.0 is breaking by note', sublabel: 'clients refused, wildcard default gone' },
    ],
    footnote: 'Wave: eight advisories Dec 11-12 — 0.264.0 first covers all eight.',
    alt: 'Diagram: browser page box with an arrow to the MCP server box, with three stats — version boundary, browser reachability, and changed defaults.',
    ogImage: '/images/artwork/nextcloud-mcp-lan-trust-wave-diagram-cover-og.webp',
  },
  // Registered 2026-12-16: values from run inputs deepseek-flash-1214-aa-score-inputs.json
  // (swap/aa_index/deltas quote-locked; tier words from the approved 2026-12-16 copy).
  'deepseek-flash-1214-aa-score': {
    slug: 'deepseek-flash-1214-aa-score',
    kicker: 'DeepSeek V4.1 Flash · 1017 → 1214 Verification',
    stats: [
      { value: '1017 → 1214', label: 'one ID, one price, no documented pin', sublabel: 'Dec 14 · deepseek-flash now serves 1214' },
      { value: '41', label: 'AA Intelligence Index — 9-eval composite (T2)', sublabel: 'TB 4.1: AA 53.0 vs vendor-claimed 61.1' },
      { value: 'vendor-only', label: 'five deltas, no independent rerun', sublabel: 'Claude Code harness · private set cells (T3)' },
    ],
    footnote: 'AA runs its own harness — direction yes, digits pending',
    alt: 'Diagram: checkpoint change from 1017 to 1214 under the unchanged model name deepseek-flash, with three stats — Artificial Analysis index 41, Terminal-Bench comparison, and the vendor-only delta tier.',
    ogImage: '/images/artwork/deepseek-flash-1214-aa-score-diagram-cover-og.webp',
  },
  // Registered 2026-12-16: values from run inputs codex-0-178-goal-verification-burden-inputs.json
  // (exact output Chris-approved 2026-12-16 in visual-input/; no cover-tier annotator job).
  'codex-0-178-goal-verification-burden': {
    slug: 'codex-0-178-goal-verification-burden',
    kicker: 'CODEX CLI 0.178.0 — VERIFICATION BURDEN',
    stats: [
      { value: '0.178.0', label: 'Latest stable — current pin', sublabel: '15 Dec 22:13 UTC · expires when 0.178.1 or 0.179.0 lands' },
      { value: '/goal', label: 'approval moves to the goal', sublabel: 'follow-up turns; codex exec waits for them' },
      { value: 'exec --json', label: 'log gains tool calls, hooks, subagents', sublabel: 'warnings labeled · schema not pinned' },
    ],
    footnote: 'vendor notes only · no soak · no schema · no deltas vs 0.177.4',
    alt: 'Diagram: per-turn approval arrowing to an accent /goal box, with three stats — the 0.178.0 Latest pin and its expiry, approval moving to the goal, and the exec --json log gains.',
    ogImage: '/images/artwork/codex-0-178-goal-verification-burden-diagram-cover-og.webp',
  },
  // Gate 3 2026-12-16: values from run inputs
  // mcp-server-trust-surface-wave-inputs.json (stat strips quote-locked to the
  // approved cover; footnote is cover_footnote verbatim).
  'mcp-server-trust-surface-wave': {
    slug: 'mcp-server-trust-surface-wave',
    kicker: 'MCP Server CVE Wave · Pin or Audit',
    stats: [
      { value: '0.24.9', label: 'above every fix floor', sublabel: '36-CVE mcp-atlassian batch' },
      { value: '10.0', label: 'worst case, not default', sublabel: 'SSE + cred fallback, both off' },
      { value: 'v2.3.1', label: 'ORBIT fix tag', sublabel: 'sorts below the claimed v2.23.2' },
    ],
    footnote: 'Four batch advisories: Aug 19 - Dec 9; CVE indexing Dec 15, 2026.',
    alt: 'Diagram: client-to-MCP-server path with three gate markers — SSE with credential fallback, operator role, allowed-hosts — and three stats: 0.24.9 above every fix floor, 10.0 worst case not default, v2.3.1 the ORBIT fix tag.',
    ogImage: '/images/artwork/mcp-server-trust-surface-wave-diagram-cover-og.webp',
  },
  // Registered 2026-12-17: values from run inputs muse-video-2-leaderboard-audit-inputs.json
  // (cover_stats / cover_kicker / cover_footnote / alt.cover quote-locked; exact output
  // Chris-approved 2026-12-17 in visual-input/).
  'muse-video-2-leaderboard-audit': {
    slug: 'muse-video-2-leaderboard-audit',
    kicker: 'MUSE VIDEO 2  ·  LEADERBOARD AUDIT',
    stats: [
      { value: '6', label: 'documented #1s' },
      { value: '2nd', label: 'Higgsfield overall' },
      { value: '$2.40', label: 'per 30-second clip' },
    ],
    footnote: 'Positions are within-board  ·  snapshots Dec 16-17, 2026',
    alt: 'Diagram cover listing four AI video leaderboards with the rank of Muse Video 2 on each - first on Arena, first on Intelligence.AI, first and third on Artificial Analysis, first and second on Higgsfield Arena - plus three stats: six documented number-one ranks, second on Higgsfield overall, and $2.40 per 30-second clip.',
    ogImage: '/images/artwork/muse-video-2-leaderboard-audit-diagram-cover-og.webp',
  },
};
