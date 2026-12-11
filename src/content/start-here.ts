/**
 * /start-here/ hub copy — approved exact text (§§1–§3 of Release 2 Hub Copy,
 * Chris Gate 2 approved 2026-12-11). Transcribed byte-exact; never reword here.
 * §4 lead-magnet block: hold lifted 2026-12-11 — asset approved as rendered, derivation
 * verified, and Kit delivery proven end-to-end (confirmation-link PDF download, tested
 * and confirmed by Chris both times). §5 remains intentionally absent.
 */

export const START_HERE_H1 = "Start here";

export const START_HERE_INTRO =
  "I'm Chris. I report on AI tools and agentic systems — what they claim to do, what they actually do, and where they hold up or break. This page is the map: the topic hubs below group the reporting by the question it answers, so you can start from the decision in front of you rather than from a launch announcement.";

export const START_HERE_METHOD_HEADING = "How to read this work";

export const START_HERE_METHOD_PARAGRAPHS = [
  "I start from a claim and work back to the originals — the repository, the documentation, the paper, the changelog, the pricing page — and I read the primary source before I characterise what it says.",
  "I mark what the evidence supports and note what remains unknown; if a number comes from someone else's measurement, I say whose it is and under what conditions it was produced.",
  "I look for the counterevidence before I conclude — the failure mode, the edge case, the cheaper alternative, the condition where the claim stops holding — and I state important limitations plainly.",
  "Then I follow the consequence: what the evidence does and does not support building on today, and what to check before the claim changes a decision.",
  "I date the work and revisit it when the evidence moves; if I get something wrong, I correct it on the page and note what changed, with the date.",
  "Money cannot buy a verdict — a commercial or affiliate relationship never decides what I cover, never softens a critique, and never prevents an unfavourable finding.",
  "You can check the method in the work itself: sources traced, limits stated, dates shown.",
];

export const START_HERE_LEAD_MAGNET_HEADING = "The Operator's Verification Checklist";

export const START_HERE_LEAD_MAGNET_BODY =
  "The checks I apply before I trust a claim, distilled from the source-map standard behind the reporting.";

export const START_HERE_HUBS = [
  {
    slug: "release-audits",
    title: "Release audits: what a launch actually shipped",
    promise:
      "Separate what a launch actually shipped — documented, downloadable, or priced — from the story told about it, and see what you can build on today.",
  },
  {
    slug: "benchmark-trust",
    title: "Benchmarks and evaluation method: can you trust the rank",
    promise:
      "See what to require — paired runs, disclosed judges, price-per-solve — before a rank changes a buying decision.",
  },
  {
    slug: "agent-security",
    title: "Agent security, isolation and approval boundaries",
    promise:
      "Trace which safeguard covers which failure at each layer — sandbox, shared infrastructure, tooling, approval gate — and what no layer covers.",
  },
  {
    slug: "agent-memory",
    title: "Agent memory, state and self-improvement: what persists and what it risks",
    promise:
      "Check what persistence preserves besides lessons — stale leases, bad rules, cheating shortcuts — before a resumed or “improved” agent acts.",
  },
  {
    slug: "operating-costs",
    title: "Cost and operating economics: the meter, not the model",
    promise:
      "Read the meter, not the model: cost per verified outcome on your hardware and your acceptance rate, not per token.",
  },
];
