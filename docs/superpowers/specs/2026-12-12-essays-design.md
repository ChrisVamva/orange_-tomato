# Essays lane — design (Approach A: second kind in the same pipeline)

Date: 2026-12-12. Status: draft for Chris approval. Nothing builds until approved.

## Intent and why

Orange Tomato runs a single live product: standard posts (Deep Dive retired 2026-12-09, Magazine retired 2026-12-10). News covers what a release or harness change actually did, under stated conditions, with inspected evidence.

Essays are the complementary second lane Chris commissioned in chat 2026-12-12: wider thinking and analysis of what AI and agentic systems do to the world when they stick around. First subjects: climate and energy consumption, economy and work-market change, geopolitics of intelligence and state power, ideological readings of AI companies and labs, products that cut across daily life (e.g. Meta glasses), art, economics, way of life. News says what shipped. Essays say what it means at consequence scale.

## Goals

- Dedicated reader-facing section: own index route plus distinct cards so a reader can tell essay from news before opening.
- Same evidence promise as news, adapted to form: every essay passes the 4-part scope test (one inspectable AI claim or system behavior, evidence that can support or challenge it, a named reader with something at stake, new understanding beyond restating the claim). Breadth lives in the consequence, never in looser grounding.
- Fixed essay outline, separate from the news claim-led and field-report forms, with six moves in order: Thesis, Context, Evidence, Wider consequence, Limits, Closing judgment.
- Voice: Chris first-person thesis and judgment throughout. Agent never advances its own thesis; it checks every load-bearing claim against inspected sources, holds the outline and the gates, and stops unsupported material moving to draft.
- Pipeline: brainstorm from thought and analysis first, then constructed research and evidence that earns the outline, then full draft. Full gates stay structured (Gate 1 brief plus outline approval, Gate 2 evidence-reviewed draft, Gate 3 release package), Chris approves at each gate.
- Visuals stay in the house family: Miri and Orange Tomato presence, chalk-head diagram language per reference `rag-vs-maintained-wiki-correction.svg` (dark chalk ground, annotated groupings traced to approved copy, `prefers-reduced-motion` respected). One image does both jobs (card plus article top) — a recorded exception to the news two-concept no-crop rule.
- Length: 3800–4800 words target, 5500 hard cap. Standard posts cluster near 2000 (most 1950–2700), so essays run about double. Short version block stays mandatory at the top.
- Cadence: twice weekly to seed the base, then weekly, then steady biweekly once the section stands. Target 6–8 pillar essays by mid January 2027, then regulated releases. No daily essays: the gate math (Chris as single approver at three gates per piece) does not survive daily double-length output.

## Non-goals

- No new publication, no forked workflow, no second visual identity. Essays reuse Editorial Workflow, Preview and Release Protocol, Research and Evidence Protocol, Searchable Titles method, and DESIGN.md tokens.
- No tag-filter pseudo-section. Essays are a real second `kind`, not a tag inside standard posts.
- No opinion exemption: reasoning-I comes only from Chris via Judgment questions (moved earlier for essays, before research, so analysis is captured before the ledger fills). No agent thesis, no invented runs, no marketing-as-evidence, no futurism without an inspectable claim.
- No retroactive reclassification of existing posts as essays.

## Anti-goals (failure even if it ships)

- Essays read as generic futurism or commentary without a pinned claim and ledger.
- Cards or listings mix news and essays without a label.
- The one-visual exception leaks back into news (news keeps lead-plus-cover as two separately generated concepts, no crops).
- Cadence pressure softens Gate 1 outline rejection or Gate 2 evidence review.

## Constraints

- Vault is canonical (`Orange Tomato/` source of truth; AGENTS.md, Editorial Workflow, Preview and Release Protocol, Research and Evidence Protocol, Drafting and Review Protocol, Searchable Titles Method, Artwork Production Spec, Artwork Process, Author Byline). `src/content/` in `C:\Users\user\orange_-tomato` is the site copy; a push to `main` is publication (GitHub Actions deploys automatically).
- Manifest is the single addition point: `src/content/manifest.json` registers each piece (`slug`, `title`, `seoTitle` ≤ 60 incl suffix, `date`/`publishedAt`, `excerpt`, `seoDescription` 130–155, controlled `tags`, optional `kind`); bodies live at `src/content/<slug>.md`. `src/content/articles.ts` derives POSTS (`kind !== 'deep-dive'`), DEEP_DIVES, covers, read time. Any new kind touches the filter, the listing, Archive, Search, Tags, Topics hubs (H1–H5, six routes live), feed, and `generate-routes.mjs` fallbacks.
- Routes today (`src/App.tsx`): `/` Posts stream, `/articles/:slug`, `/archive`, `/search`, `/tags`, `/topics`, `/method`, `/about`, `/subscribe`, `/start-here`. Article URL shape `/articles/:slug` is SEO-loaded; keep it for essays.
- Visual rules: Artwork Production Spec §§2–4 (roles, lanes, evaluation bar), Infographic Lead Checklist, DESIGN.md (ink-on-paper body, orange accent for kickers/links only, Space Grotesk + Inter + IBM Plex Mono for technical only, 4–8px radius, no shadows, dark-mode orange-400 on black, static by default with `prefers-reduced-motion` honored). News cover carries code DiagramCover plus WebP og derivative; quote-locked numerals recomputed from source map.
- Process rules: dirty-tree rule (identify every entry before other work), no pending states, Gate 3 named exceptions only (never a pass for incomplete work), pre-push gate `npm run lint && npm run build && npm run verify:seo` must all pass, live URL verified after push (headless-Chrome preview flow; BrowserOS Neo retired).
- Voice rules: first-person Option A (2026-11-21); procedural-I written freely, reasoning-I only from Chris Judgment input; short version block (2–4 sentences, finding plus boundary, no new claims) directly after H1; byline rendered site-wide, never hand-written into the md.

## Approaches considered

- **A. Second kind in the same pipeline (chosen).** Manifest gains `kind: essay`; new `/essays` index route plus distinct `EssayCard` treatment; article URLs stay `/articles/:slug`; same Gates 1–3 and ledger plus essay outline template; one-visual exception recorded in Artwork Spec; four spec-doc amendments plus site code. Cost: touches manifest, listing, archive, search, feed, route generation, and templates. Benefit: honors the dedicated-section promise with no fork and no brand split.
- **B. Essays as a tag inside standard posts.** Zero architecture change, fastest to mid January. Rejected: breaks the own-route plus distinct-cards promise, mixes streams, Gate 1 cannot enforce the essay form, section reads as filter not lane.
- **C. Separate essay pipeline with forked docs.** Own workflow and visual spec, maximal freedom. Rejected: duplicates every gate just reaffirmed, highest maintenance, reopens the December single-product retirements.

Chris chose A in chat 2026-12-12.

## What A changes (the parts already decided)

1. **Editorial docs (vault).** Editorial Identity: add Essays lane beside the three coverage beats plus scope-test adaptation note. Article Formats: add Form E (essay) with the six moves and the Gate 1 shape check. Editorial Workflow: Gate 1 classifies standard post vs essay and approves the matching outline; Judgment questions move earlier for essays (thesis capture before research). Artwork Production Spec §§2/2.1/2.4/3/4/6.1/6.3 plus Infographic Lead Checklist: record the essay one-visual exception (one chalk-head diagram serving card plus article top; card use is a same-asset reuse, not a crop of a second concept). Content Model: register `kind: essay` and the `/essays` index. Decision Ledger: one row for this decision with date and pointer here.
2. **Templates.** New `Templates/Article Run/essay-outline.md` (six moves plus scope-test slots plus thesis-provenance field: which lines are Chris judgment vs agent-checked evidence). `visual-handoff.md` gains an essay branch (single asset in two slots, `roleNote`, 354px and 390px proofs light plus dark). `08-release-packet.md` gains essay route-plus-card checks. `09-process-report.md` unchanged in shape.
3. **Site (production repo).** Manifest: `kind: essay` on essay records (retired `kind: deep-dive` handling untouched) with its own controlled essay tag set (Chris decision 2026-12-12, builder-check round) — essays never reuse the news `evaluation`/`cost`/`ai agents` vocabulary. `articles.ts`: `ESSAYS` selector, keep `POSTS` as news-only stream (`kind !== 'deep-dive'` becomes explicit news filter excluding essays or a dedicated `kind === undefined || kind === 'post'` rule — builder picks the minimal edit consistent with current filters), `getArticle` unchanged (slug lookup across kinds). New `/essays` index view plus Header/Footer nav entry; new `EssayCard` component (distinct label plus treatment inside DESIGN.md tokens, DiagramCover reuse for the single visual); Article view renders essay kicker/label when `kind === 'essay'`; Archive, Search, Tags, Topics, sitemap, and `generate-routes.mjs` include essays with the essay label — news and essays never mix unlabeled. Feed: essays join the shared `rss.xml` plus `feed.xml` alias with an essay label on the item (Chris decision 2026-12-12, builder-check round) — no separate feed, no new discovery link; the item template gains the label and RSS checks assert it. SEO: same Searchable Titles method shape applies (lengths, Gate 1/Gate 2 checks, machine counts), but essays get their own controlled term pillar (Chris decision 2026-12-12, builder-check round). The method doc gains an essay pillar covering the essay subjects (energy, work and markets, intelligence power and geopolitics, lab ideology, products in daily life, art and way of life); every essay `seoTitle`/`seoDescription` must carry at least one essay-pillar term. `verify:seo` assertions cover the essay pillar. Builder drafts the pillar terms; Chris approves at first essay Gate 1.
4. **Pilot.** First essay goes through the full new path (outline template plus one-visual handoff plus `/essays` index with one card) before the remaining pillars are commissioned. Pillar order proposed: energy, work and markets, intelligence power, one product piece; Chris confirms order at first Gate 1.

## Left to the builder

- Exact card CSS and kicker wording inside DESIGN.md tokens; exact `/essays` index layout (list form reusing Posts stream patterns, no new design language).
- Exact manifest `kind` string and filter edits in `articles.ts` (minimal diff honoring existing `deep-dive` handling). Builder also drafts the essay tag values and the essay SEO pillar terms for Chris approval at first essay Gate 1.
- Exact line edits to the vault docs above (no new conventions; mirror the existing amendment style with dated rows).
- Whether Topics hubs link essay spokes or stay news-only for the pilot (default: park-and-distribute per H2 fallback pattern; builder states the call plainly).
- Test additions limited to `verify:content`/`verify:seo` coverage for the new route, kind, essay tags, and labeled feed items; no new test frameworks.

## Decision record

- 2026-12-12: Approach A chosen (second kind in the same pipeline).
- 2026-12-12 (builder-check round, reviewer `UsedHare`): three calls by Chris — new essay SEO pillar (not a waiver), own essay tag set (not news-vocabulary reuse), shared feed with essay label (no separate feed). Recorded above; essay pillar terms and tag values drafted by the builder for approval at first essay Gate 1.
