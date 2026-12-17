# Essays Editorial Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Amend the vault editorial source of truth so essays run as a second kind inside the same pipeline with a fixed six-move form, full gates, and a recorded one-visual exception.

**Architecture:** Dated-row amendments in place following each doc's existing style (no new conventions, history preserved never deleted): Ledger pointer first, then identity/form/workflow, then templates, then visual mirrors, then the SEO pillar. Each task re-reads its region to verify.

**Tech Stack:** Obsidian vault Markdown with `[[wikilink]]` pointers; amendment style is dated rows plus explicit `Mirrors:` lists (pattern: vault `AGENTS.md` change log).

**Spec:** `docs/superpowers/specs/2026-12-12-essays-design.md` (Approach A; decisions: new essay SEO pillar, own essay tag set, shared feed with essay label; fixed outline Thesis → Context → Evidence → Wider consequence → Limits → Closing judgment; cadence 2×/week → weekly → biweekly).

**Vault root for every path below:** `C:/Users/user/Documents/Obsidian Vaults/Orange Tomato/Orange Tomato/`

## Global Constraints

- No `pending`, `awaiting`, or `working revision` markers anywhere (Chris's standing order); work is done or stops with one concrete question.
- History is preserved, never deleted: retired forms keep dated retirement notes; amendments state what they do not change.
- Every dated amendment cites the new Decision Ledger row from Task 1; the vault `AGENTS.md` change-log row carries the full `Mirrors:` list so one amendment propagates.
- Owner-change family drift check (`python Orange Tomato/Tools/check_standards_drift.py --family <id>`) runs in the same session for any canonical-owner rule change; the checker only lists candidates, each read in context.
- Nothing here publishes anything: vault edits never touch the production checkout; the site plan wires code separately.

## Review Focus

- A Gate 1 reviewer cannot tell which outline applies: classification must name the matching template (`03-outline.md` vs `essay-outline.md`) with the six-move shape check, tested in Task 3 by reading back the amended Gate 1 block.
- An essay drifts into agent-thesis voice: the provenance field must separate Chris judgment lines from agent-checked evidence, tested in Task 4 by reading back the template skeleton.
- The one-visual exception leaks into news: every visual amendment must carry the explicit bound "essays only; the news two-concept no-crop rule is unchanged", tested in Task 5 by reading back each mirror.
- An essay title passes Gate 1 with news-pillar terms only: the Gate 1 checklist must require an essay-pillar term in the provisional fields, tested in Task 6 by reading back the amended checklists.
- A future reader cannot find why the lane exists: every amendment must cite the Task 1 Ledger row, tested in the final task by grepping the row pointer across amended files.

---

### Task 1: Decision Ledger pointer row (all other tasks cite it)

**Files:**
- Modify: `Niche Identity/Decision Ledger.md` (after line 98, before the Documentation Ownership gates heading at line 100)

**Interfaces:**
- Consumes: spec path + approval date 2026-12-12.
- Produces: the Ledger row every later amendment cites.

- [ ] **Step 1: Confirm the gap**

Read `Niche Identity/Decision Ledger.md:23-100` and confirm the last recorded-decisions row is line 98 (`Followed-publications watchlist (decided 2026-12-08)`) with no essays row.

- [ ] **Step 2: Add the essays row after line 98**

One 3-column row in the existing `| Decision | Current record | Source |` style: `| Essays lane — Approach A (decided 2026-12-12) | Second kind in the same pipeline: fixed six-move essay form, full gates, own route/cards/tag set, one-visual exception, new essay SEO pillar, shared labeled feed; cadence 2×/week → weekly → biweekly. Pillar terms and tag values drafted by the builder for approval at first essay Gate 1. | Chris's chat decision 2026-12-12; spec `C:/Users/user/orange_-tomato/docs/superpowers/specs/2026-12-12-essays-design.md` |`.

- [ ] **Step 3: Verify by re-read**

Re-read the table tail and confirm one row, `(decided 2026-12-12)` in the Decision cell, spec pointer in Source, no pending markers.

### Task 2: Editorial Identity — essays lane plus scope adaptation

**Files:**
- Modify: `Niche Identity/Editorial Identity.md` (beats table after line 46, scope test after line 84, dated amendment after line 111)

**Interfaces:**
- Consumes: Task 1 Ledger row.
- Produces: lane definition + scope note other docs cite.

- [ ] **Step 1: Confirm the gap**

Read lines 38–111 and confirm the beats table has exactly three rows (Model Releases, Harnesses, Agent Ecosystem) and the scope test has four numbered tests with no essay provision.

- [ ] **Step 2: Add the Essays lane row, scope note, and dated amendment**

After line 46 add the Essays-lane beats-table row (complementary wider-analysis lane: energy, work/markets, intelligence power, lab ideology, daily-life products, art/way of life; standard-post production forms do not apply — essays ship under Form E). After test 4 (line 84, before the failure rule at 86) add the adaptation note: same four parts, breadth lives in consequence, never in looser grounding. After line 111 add `**Dated amendment 2026-12-12.**` paragraph citing the Task 1 Ledger row and stating the subject, method, scope test, and boundaries are unchanged.

- [ ] **Step 3: Verify by re-read**

Re-read lines 38–end: three-plus-one beats rows, scope note present, dated amendment cites the Ledger row, no pending markers.

### Task 3: Article Formats Form E + Gate 1 classification backbone

**Files:**
- Modify: `Article Structure/Article Formats.md` (line 9 count; new form between line 33 and line 35)

**Interfaces:**
- Consumes: six moves from spec (Thesis, Context, Evidence, Wider consequence, Limits, Closing judgment).
- Produces: Form E definition the workflow and template tasks reference.

- [ ] **Step 1: Confirm the gap**

Read the file and confirm the intro at line 9 proposes two starting forms and no live essay form exists between Form B (ends 33) and the retired Form C (35).

- [ ] **Step 2: Insert Form E and update the count**

Between line 33 and line 35 insert `## E. Essay (adopted 2026-12-12)` with the six numbered moves plus the Gate 1 shape check (an outline missing any move, or asserting without ledger-backed evidence, is rejected at Gate 1 before any draft). Update line 9 to propose three starting forms. State that Forms A/B are unchanged and Form C stays retired history.

- [ ] **Step 3: Verify by re-read**

Re-read the file: live forms A, B, E read in order, retired C untouched below, count matches, no pending markers.

### Task 4: Workflow gates + essay outline template + run-template pointers

**Files:**
- Modify: `Processes step by step/Editorial Workflow.md` (classification line 69; essay branch after 69 before ~76; line 113 exception; Stage 4 lines 97–105 ref; Stage 8 line 196 ref; frontmatter status entry), `Templates/Article Run Template.md` (Required files after line 15), `Templates/Article Run/09-process-report.md` (no change — verify only)
- Create: `Templates/Article Run/essay-outline.md`

**Interfaces:**
- Consumes: Form E (Task 3), Task 1 Ledger row.
- Produces: enforceable gate path for essay runs; template skeleton below is exact copy.

- [ ] **Step 1: Confirm the gaps**

Read Workflow lines 56–130 and 184–205 and confirm classification at 69 names only the standard post, Judgment questions sit at Stage 5 (113, after research), and no essay outline template exists.

- [ ] **Step 2: Amend the gates and create the template**

Amend line 69 to classify `standard post` vs `essay` with the matching outline approved at Gate 1 (`03-outline.md` vs `essay-outline.md`). After line 69 add the essay branch: six-move shape check plus Judgment questions moved to Gate 1 for thesis capture before research. Append the essay exception to line 113 (thesis already captured at Gate 1; Stage 5 only supplements). Add the essay-outline reference in Stage 4 and the essay content-type check at line 196, plus the `2026-12-12` frontmatter status entry. Create `essay-outline.md` with exactly these sections: `# Essay outline: <working thesis>`, `## 1. Thesis (Chris)`, `## 2. Context`, `## 3. Evidence (ledger refs)`, `## 4. Wider consequence`, `## 5. Limits`, `## 6. Closing judgment (Chris)`, `## Scope test`, `## Thesis provenance` (which lines are Chris judgment vs agent-checked evidence), `## Provisional SEO (essay-pillar terms)`, `## Visual branch (one visual, two slots)`. In the Run Template Required files, add `essay-outline.md` after the `03-outline.md` bullet (line 15) and name the essay branch on the `01-brief`, `visual-handoff`, and `08-release-packet` bullets.

- [ ] **Step 3: Verify by re-read**

Re-read every edited region: classification names both templates, Gate 1 holds the shape check and early Judgment, line 113 carries the exception, template skeleton matches exactly, `09-process-report.md` confirmed unchanged in shape, no pending markers.

### Task 5: One-visual exception mirrors (Spec canonical, four propagations)

**Files:**
- Modify: `Visual Identity/Artwork Production Spec.md` (§2 product table 174–190; §2.1 after derivatives bullet ~203–206 and role-to-source map ~213–218; §2.4 step 1 ~247; §3 Lane B ~256–262; §6.1 after exception path ~466–474; §6.3 line 531; §7 change log after row 591), `Visual Identity/Infographic Lead Checklist.md` (after line 30, before `## Approval` at 32; date in line 1), `Templates/Article Run/visual-handoff.md` (`content_type` line 5; Gate 1 bullet line 15; new subsection after line 66 before line 68), `Templates/Article Run/08-release-packet.md` (content type line 23; new manifest after line 71 before line 73; Preview checks; Gate 3 lines 91–96), `Processes step by step/Artwork Process.md` (Stage 7 lane text — mirror the Spec wording with a dated note), vault `AGENTS.md` (change-log row with `Mirrors:` list), `Site structure/Content Model.md` (Essays bullet after line 11; `kind` in Article record; manifest paragraph ~32; Status note), `Processes step by step/Preview Workspace and Release Protocol.md` (registration paragraph line 51; release checks after line 112)

**Interfaces:**
- Consumes: Form E + workflow refs (Tasks 3–4), Task 1 Ledger row.
- Produces: the bounded exception, identically worded in all mirrors.

- [ ] **Step 1: Confirm the gaps**

Read each listed region and confirm no essay one-visual provision exists (notably the two-role required table in `visual-handoff.md:56-65` and the year-end-only exception anchor at Spec `§6.3` line 531).

- [ ] **Step 2: Record the exception in the Spec, then propagate verbatim**

In the Spec: new essay row in the §2 product table; in §2.1 record that one chalk-head diagram serves both card and article top as same-asset reuse, not a crop of a second concept, bounded with the exact clause "essays only; the news two-concept no-crop rule is unchanged"; §2.4 classification branch; §3 Lane B note (neither essay slot is a Lane B asset); §6.1 clarification (role/configuration exception, not a byte-budget exception); §6.3 extension at line 531; §7 dated change-log row. Propagate the same clause to the Checklist (`### Essay — one visual, two slots` with `roleNote`, relationship trace, 354px light+dark and 390px proofs; update line 1 date), `visual-handoff.md` (`### Essay — one visual in two slots` after line 66, one-row table, proofs, no-crop rule restated for standard posts; `essay` added to line 5 and line 15), `08-release-packet.md` (`### Essay route + card manifest` after line 71: `/essays` presence, distinct card label, single asset in both slots, feed item label, og:image; `essay` at line 23; route/card assertions in Preview checks; essay confirmation in Gate 3), Artwork Process.md Stage 7 lane text, Content Model (`Essays` bullet, `kind: essay`, `/essays` derivation, Status note), and the Preview/Release Protocol (line 51 registration with `kind: essay` + essay tag set + `/essays`; essay release checks after line 112 under the existing waiver rule). Close with the vault `AGENTS.md` change-log row carrying the full `Mirrors:` list.

- [ ] **Step 3: Verify by re-read plus drift check**

Re-read every mirror: identical bound clause present, news rule restated unchanged, dated rows cite the Task 1 Ledger row, no pending markers. Run the owner-change family drift check for the Spec family and read each candidate in context.

### Task 6: Essay SEO pillar + gate checklists

**Files:**
- Modify: `Article Structure/Searchable Titles and Descriptions Method.md` (pillar after line 75 before `## 5` at 76; Gate 1 lines 80–87; Gate 2 lines 88–94; Gate 3 lines 110–118)

**Interfaces:**
- Consumes: site plan's `ESSAY_SEO_TERMS` draft (same term values both sides); Task 1 Ledger row.
- Produces: the enforceable essay term rule from provisional title to `verify:seo`.

- [ ] **Step 1: Confirm the gap**

Read §4 lines 60–75 and confirm exactly three pillars (Agents & Delegation, Model Evaluation, Systems/Infrastructure & Failure) with no essay coverage.

- [ ] **Step 2: Add pillar 4 and wire the gates**

After line 75 add pillar 4 "Essay consequence subjects" with `Primary:`/`Modifiers:` terms covering energy, work and markets, intelligence power and geopolitics, lab ideology, products in daily life, art and way of life (same values as the site plan's `ESSAY_SEO_TERMS` draft), plus the rule that every essay `seoTitle`/`seoDescription` carries at least one essay-pillar term. Gate 1 (80–87): require an essay-pillar term in the provisional fields. Gate 2 (88–94): confirm the term and that it claims no more than the evidence. Gate 3 (110–118): `verify:seo` essay-pillar assertion.

- [ ] **Step 3: Verify by re-read**

Re-read §4–§5: four pillars, gate checklists name the essay term at all three gates, values match the site plan draft, no pending markers.

### Task 7: Pilot commission — energy essay Gate 1 (content owner: Chris)

**Files:**
- Modify: none (run folder created by the normal commission flow)
- Test: Gate 1 approval record in the run's `01-brief.md` + `essay-outline.md`

**Interfaces:**
- Consumes: Tasks 1–6 (all gates and templates in force); thesis from Chris.
- Produces: approved pilot outline proving the path before the remaining pillars are commissioned.

- [ ] **Step 1: Capture thesis and approve the outline at Gate 1**

Chris supplies the energy-essay thesis through Judgment questions at Gate 1 (before research, per Task 4). The agent builds the constructed-research outline in the Task 4 template, including scope test, provenance, provisional essay-pillar SEO, and the visual branch. Chris approves the brief plus outline, the final essay-pillar terms, and the essay tag values at this Gate 1.

- [ ] **Step 2: Verify the gate record**

Confirm the run holds the approved `01-brief.md` and `essay-outline.md` with the six moves, scope test, provenance, and SEO fields complete, Thesis-provenance lines attributed, and no pending markers. Only then does research proceed; the remaining pillars (work/markets, intelligence power, product piece) commission after this pilot clears Gate 2.
