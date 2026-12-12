# Artwork Patterns Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Freeze one palette and one duo treatment across magazine, essays, and news code work, with the database as the single bind target.

**Architecture:** Measure bytes first (script-extracted palette + SHA manifest), then write the three lane pattern sheets against the frozen anchors, then wire `DESIGN.md`, the Spec, and the database map to them. Later tasks consume the frozen anchors file; nothing is eyeballed.

**Tech Stack:** Python 3 stdlib (Pillow already used in repo scripts where needed, else byte-parse), vault Markdown, site TypeScript tokens, `npm run lint` + `npm run build` as gates.

**Spec:** `docs/superpowers/specs/2026-12-12-artwork-patterns-design.md` — the plan argues from the spec; executors read both.

## Global Constraints

- Both characters in every image-model image, same flat retro-futurist comic language; no solos, no photographic detours.
- Same palette everywhere, chalk included; the chalk dark ground is a bounded use of the same palette, never a second palette.
- Creativity lives only in backgrounds and interactions; no copied subject, pose, or layout from a reference image.
- `DESIGN.md` carries rules inline AND points at the database; no number lives in two places with different values.
- Per-asset exact-approval and the Artwork Process path (archive → export → rubric → approval → integration) are unchanged.
- Previews render as files/paths, never pasted into transcripts; no building in the production checkout.
- Spec governs on conflict until Chris approves a dated amendment.

## Review Focus

- A reference WebP with an embedded ICC profile shifts sampled hexes vs the sRGB read — expect the freeze script to normalize to sRGB and record the profile name, or two runs freeze different codes.
- A 390px proof where the smallest chalk glyph drops below ~7px CSS equivalent — expect FAIL and a recomposed diagram, never shrunken text.
- A database file renamed after `DESIGN.md` pointers were written — expect the manifest check to fail closed with the stale pointer named.
- A news cover script that reintroduces a hardcoded hex instead of the frozen token — expect the palette-audit step to flag the exact file and line.
- An essay that reuses the duo scene bytes as the card but crops rather than references — expect the same-asset-reuse check to require one file referenced twice plus the og derivative.

---

### Task 1: Freeze the anchors

**Files:**
- Create: `docs/superpowers/plans/artwork-anchors.json` (or alongside the plan: frozen palette codes, duo master/export paths + SHAs, 7+cover slot list, diagram reference SHA)
- Test: run freeze script twice, outputs byte-identical

**Interfaces:**
- Consumes: Spec §1.1 paths, `Artwork data base` contents, Latest pattern source
- Produces: `anchors.palette.*`, `anchors.duo.{masters,exports}`, `anchors.magazine.slots[8]`, `anchors.essay.diagram` — exact codes/paths/SHAs every later task cites

- [ ] **Step 1: Write the freeze script** (`scripts/freeze-artwork-anchors.py` or vault-side equivalent): walks the database, extracts palette codes normalized to sRGB (recording any ICC profile), SHAs every file, lists the 8 magazine slots against the archive index assets, SHAs the essay diagram SVG. Prints the anchors JSON to stdout.
- [ ] **Step 2: Run it twice, compare bytes**

Run: `python3 scripts/freeze-artwork-anchors.py > /tmp/anchors-a.json && python3 scripts/freeze-artwork-anchors.py > /tmp/anchors-b.json && cmp /tmp/anchors-a.json /tmp/anchors-b.json`
Expected: PASS (identical); any ICC-shifted file is named in stderr, not silently averaged.

- [ ] **Step 3: Save the frozen anchors beside the plan and commit**

```bash
git add docs/superpowers/plans/2026-12-12-artwork-patterns.md docs/superpowers/plans/artwork-anchors.json scripts/freeze-artwork-anchors.py
git commit -m "feat: freeze artwork anchors from measured bytes"
```

### Task 2: Magazine pattern sheet (8 entries)

**Files:**
- Create: vault `Orange Tomato/Magazine Runs/<comeback-run>/art-pattern-sheet.md` (8 entries: cover + 7 features from the archive index)
- Test: sheet completeness check — 8 entries, each with environment direction, duo interaction, focal hierarchy, text clear zone

**Interfaces:**
- Consumes: Task 1 `anchors.*`
- Produces: per-slot `background.direction`, `interaction`, `clearZone` cited by prompts

- [ ] **Step 1: Write the sheet** with one entry per slot (cover + the 7 archive slugs), each naming one of the 9 environment directions from `Background Environment Composition.md`, the duo-to-place interaction, first/second read, and the clear zone for any lettering. Pattern-following, not copies.
- [ ] **Step 2: Verify coverage**

Run: `grep -c '^## ' <sheet>` (expect 8) and confirm every slug in `anchors.magazine.slots` appears exactly once.
Expected: PASS; duplicates or missing slots FAIL.

- [ ] **Step 3: Commit**

```bash
git add <sheet>
git commit -m "feat: add magazine artwork pattern sheet (8 entries)"
```

### Task 3: Essay pattern sheet (open-ended rule)

**Files:**
- Create: vault essay pattern section (duo-scene brief shape + chalk-head diagram shape: title, versioned shelf, outcomes, traceability card, limits; relationship-trace rule; 354/390px proof rule)
- Test: 354px light+dark and 390px proof procedure on the reference SVG

**Interfaces:**
- Consumes: Task 1 `anchors.essay.diagram`, `anchors.palette.*`
- Produces: `essay.duoBrief`, `essay.diagramShape`, `essay.proofRule` reused by every future essay run

- [ ] **Step 1: Write the sheet** — duo-scene brief shape (distinct background per essay, same lock), diagram shape traced to the reference SVG structure, relationship-trace rule (every grouping traced to an approved-copy sentence), same-asset reuse (one file referenced in both slots + og derivative).
- [ ] **Step 2: Prove the reference diagram**

Render the reference SVG at 390px and 354px; smallest glyph legible per I-07, no clipped numerals.
Expected: PASS with recorded widths, or a recomposition note — never shrunken text.

- [ ] **Step 3: Commit**

```bash
git add <sheet>
git commit -m "feat: add essay artwork pattern rule (open-ended)"
```

### Task 4: Optimise `DESIGN.md`

**Files:**
- Modify: vault `DESIGN.md` (tokens → frozen palette; new artwork-patterns section with inline rules, one pointer per rule to database bytes)
- Test: pointer check — every rule has a pointer; every pointer resolves in the manifest

**Interfaces:**
- Consumes: Task 1 `anchors.*`
- Produces: updated `DESIGN.md` tokens + section

- [ ] **Step 1: Update tokens and add the section** — palette tokens set to frozen codes; rules inline (duo lock, background freedom, 8-entry magazine, essay duo+diagram, code palette unification); each rule ends with its database path + SHA.
- [ ] **Step 2: Verify pointers resolve**

Run: for each pointer path in the new section, confirm the file exists in the database manifest with matching SHA.
Expected: PASS; any stale pointer FAILs with the path named.

- [ ] **Step 3: Commit**

```bash
git add <DESIGN.md path>
git commit -m "feat: optimise DESIGN.md with artwork pattern rules and pointers"
```

### Task 5: Systems principles + dated Spec amendments

**Files:**
- Modify: `Orange Tomato/Visual Identity/Artwork Production Spec.md` (dated amendment rows: magazine comeback status, essays duo+diagram, news palette unification), `Orange Tomato/Visual Identity/Infographic Lead Checklist.md` (palette line → frozen codes)
- Test: `npm run lint` in the site repo (tokens/checklist references stay consistent); Spec §7 change-log rows present

**Interfaces:**
- Consumes: Tasks 1–4 anchors and sheets
- Produces: dated amendment text for Chris's approval (no self-approval of the Spec)

- [ ] **Step 1: Draft the amendments** — exact section replacements with dates, preserving the news lead no-characters rule and the cover `roleNote` annotator rule for code lanes (both-always lock applies to image-model lanes only).
- [ ] **Step 2: Run lint and confirm change-log rows**

Run: `npm run lint`
Expected: PASS; amendment rows present in §7, checklist palette line cites frozen codes.

- [ ] **Step 3: Commit**

```bash
git add <spec> <checklist>
git commit -m "feat: date artwork amendments (magazine comeback, essays, palette)"
```

### Task 6: Database map, wiring, and final verification

**Files:**
- Create: database `README`/`manifest.json` (layout, naming, SHA list, update rule: Chris adds/replaces, run agent re-measures)
- Test: full verification — manifest check + site `npm run build` + prompt-binding smoke test (a fresh run cites only design + database)

**Interfaces:**
- Consumes: Tasks 1–5 outputs
- Produces: the updatable source with an owner and a binding contract

- [ ] **Step 1: Write the map** — folder layout, naming convention, manifest format, vault-relative path contract, `visual-handoff.md` binding fields (files + SHAs + model + prompt inputs).
- [ ] **Step 2: Run final verification**

Run: manifest check (all files listed, SHAs match) then `npm run build`
Expected: PASS on both; any drift names the file.

- [ ] **Step 3: Commit**

```bash
git add <manifest> <readme>
git commit -m "feat: add artwork database map and binding contract"
```
