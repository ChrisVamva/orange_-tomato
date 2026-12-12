# Artwork pattern finalisation — design (2026-12-12)

## Intent and why
Orange Tomato artwork drifts across sessions because the pattern language lives in transcripts
and in a retired magazine system. This design locks one palette and one duo treatment
everywhere, and leaves creativity only in backgrounds and interactions. Magazine first,
then Essays, then `DESIGN.md`, then news systems — so the comeback issue can ship without
revisiting rules, and every later prompt, generation run, and code diagram cites the same
bytes.

## Decisions already made (Chris)
- Both characters in every image-model image, same style always: Orange Tomato + Miri the
  Researcher from the design sheet, flat retro-futurist comic language (heavy black ink,
  flat fills, halftone dot shading). No solos, no photographic/painterly detours.
- Same palette everywhere, chalk included. Code infographics and chalk-head diagrams adopt
  the exact duo-scene palette codes; the chalk dark ground is a bounded use of the same
  palette, not a second palette.
- Creativity lives in background concepts and interactions only: place, scale, and what the
  duo do with the article's object and with each other.
- Magazine: 7 features → 7 distinct background concepts, one per feature (verified 2026-12-12
  in `Magazine and Comic Productions/volume-1-archive/index.html`: what-did-the-score-mean,
  what-the-agent-remembers, who-authorized-the-agent, when-systems-fail,
  agent-runtime-state-and-recovery, shell-decides-approval-screens,
   agent-tooling-attack-surface) plus the cover as the 8th pattern entry
   (`assets/cover.webp`). No replication, pattern-following only.
- Essays (open-ended rule, every future essay): one duo scene serving both cover and lead
  (same-asset reuse) with a distinct background per essay, plus one chalk-head diagram
  per essay in the language of
  `rag-vs-maintained-wiki-correction.svg` (chalk on dark inside mascot-head outline:
  title, versioned shelf, outcomes, traceability card, limits).
- `DESIGN.md` carries the actual pattern rules inline AND points to the `Artwork data base`
  as the updatable source. Inline for awareness, pointers for authority.
- News systems keep the same locks; code diagrams follow the same palette.
- `Artwork data base` (`C:/Users/user/Documents/Obsidian Vaults/Orange Tomato/Artwork data base`)
  is the steady updatable reference both prompts and generation bind.

## Goals
- A measurable lock: palette codes, duo anchors, per-lane background counts, and pointer
  paths a builder can check without asking Chris.
- Magazine comeback can be prompted/generated from the lock with no new identity decisions.
- Essays lane ships duo + diagram from the same lock.
- `DESIGN.md` optimisation: readable rules inline, every rule pointing at exact database bytes.
- Systems principles finalised: news code artefacts visibly in the same family.

## Non-goals
- No new characters, no new drawing language, no photographic treatment.
- No rewrite of article copy, claims, evidence, or links.
- No change to byte budgets, export widths, or delivery scripts except re-pointing palette
  tokens where the plan says so.

## Anti-goals (failure even if it technically ships)
- Copying a Latest reference image's subject, pose, or layout into a magazine/essay image.
- A second palette smuggled in via "chalk exception" or code-diagram defaults.
- Rules restated in two places with different numbers.
- Building in the production checkout or pasting previews into transcripts (house rules stand).

## Constraints (owners win on conflict)
- `Orange Tomato/AGENTS.md` governs gates and process status.
- Artwork Production Spec owns identity (§1.1), doctrine, roles, evaluation bar, delivery
  numbers (§§6.1–6.4). Where this design disagrees with the Spec, the Spec governs until a
  dated amendment lands — this design proposes those amendments, it does not make them.
- `DESIGN.md` tokens are normative for the web surface; print-blue stays retired.
- Byte budgets, formats, derivatives, and the per-asset exact-approval rule are unchanged.
- Current contradictions this design must resolve by amendment, not by ignoring:
  magazine retired 2026-12-10; essay one-visual exception 2026-12-12 (one chalk-head
  diagram dual-use); news lead carries no characters and cover carries a character element
  only with a genuine information job + `roleNote`.

## Approaches considered
- **A. One pattern library, three lanes (recommended, picked).** Database holds measured
  anchors; `DESIGN.md` carries rules inline + pointers; Spec gets dated amendments for
  magazine comeback, essays duo+diagram, news palette unification. Most wiring; the lock
  survives new sessions. Tradeoff: touches the canonical Spec, needs careful dates.
- **B. `DESIGN.md` + database only, Spec untouched.** Same inline rules, magazine/essays
  run as recorded exceptions. Faster, no canonical risk. Tradeoff: exceptions can be
  ignored by the next run; news never quite matches. Rejected: leaks the consistency back out.
- **C. Palette-only unification.** Share color tokens, leave characters out of news code
  work per current Spec. Smallest change. Tradeoff: breaks the both-in-every-image lock for
  news. Rejected by Chris's lock.

## What gets built (builder scope)
1. **Measure and freeze the anchors.** Sample the `Artwork data base` + Latest set; record
   the exact palette codes (paper/cream, orange-red, teal-cyan, black, gold; chalk ground
   and chalk stroke values), the duo master/export paths + SHAs, and the 7 magazine
   background moves + essay diagram container. No eyeballing: numbers from files.
2. **Magazine pattern sheet.** 7 background concepts (one per archive feature slot above),
   each with environment direction, duo-to-place interaction, focal hierarchy, and text
   clear zones, plus the cover as its own 8th entry with the same lock.
   Pattern-following, not copies.
3. **Essay pattern sheet.** Duo-scene brief shape + chalk-head diagram shape (title, shelf,
   outcomes, traceability, limits), relationship-trace rule, 354/390px legibility proofs.
4. **`DESIGN.md` optimisation.** Inline pattern rules + pointer per rule to database bytes;
   no restated numbers; tokens updated to the frozen palette.
5. **Systems principles + Spec amendments (dated).** Magazine comeback status; essays
   duo+diagram replacing/augmenting the one-visual exception; news code palette unification
   (checklist palette line + site tokens cite the same frozen codes); diagram-cover
   annotator rule reconciled with the both-always lock for image-model lanes only.
6. **Database map + wiring.** Folder layout, naming, manifest/SHA list, update rule (who
   adds, when re-measure), and how prompts and generation bind references (file paths, not
   pasted images). Vault docs point at the map.

## Anchors (frozen by the builder in step 1; paths verified 2026-12-12)
- Latest pattern source: `C:/Users/user/Desktop/DATA/Orange Tomato Archive/Orange Tomato Artistic Legacy/Latest` (covers) and `Latest/2` (resized exports). Pattern reference only, never the bind target.
- Canonical bind target: `C:/Users/user/Documents/Obsidian Vaults/Orange Tomato/Artwork data base` (currently mirrors the Latest covers; builder lists exact filenames + SHAs in the database map).
- Duo masters (drawing language source): `Orange Tomato/Artistic Legacy` archive masters per Spec §1.1 — `Artwork/Source Originals/design-cards/Retro Character Design Sheet.jpg` and `Retro-Futuristic Researcher Duo(1).png` (vault path `Editorial Audits SEO and Personality/Plan/Artwork/Source Originals/design-cards/`). Exports: `C:/Users/user/orange_-tomato/design-cards/*.webp`.
- Essay diagram reference: `C:/Users/user/Desktop/DATA/Orange Tomato Archive/diagrams/rag-vs-maintained-wiki-correction.svg` (chalk `#f3f0e6` on radial `#27332d`→`#151c19`, KDL/Kalam hand; title, versioned shelf, outcomes, traceability card, limits).
- The 9 environment directions: `Orange Tomato/Visual Identity/Background Environment Composition.md` Gate 1 list (threshold, urban/industrial, natural/overgrown, water/reflection, roadside/liminal, cosmic/monumental, ritual/symbolic, decayed/disrupted, sparse/negative-space) + custom direction.
- Precedence on disagreement (my call): duo drawing language — design-sheet masters win; palette codes — the frozen database measurement wins, then `DESIGN.md` tokens and the checklist palette line are updated to match (never the reverse); Spec governs on conflict until Chris approves a dated amendment.
- Amendment authority (standing rule): Chris approves; amendments land as dated rows/sections in the Spec (§§2/2.1/2.4/3/6.1/6.3 + §7 change log) and the checklist header. The plan contains amendment text for approval, not placeholders.
- Legibility pass/fail (checklist I-07 + Spec §2.1): 390px render, smallest data glyph legible (no sub-7px CSS equivalent), no clipped numerals, short labels only; code covers additionally prove 354px light+dark. Fail = rework the script/composition, never shrink text to fit.
- Binding (my call): prompts and generation cite vault-relative database paths + SHAs (never absolute machine paths, never pasted images); the database map records manifest format, and the run's `visual-handoff.md` records bound files + SHAs + model + prompt inputs. Proposed owner: Chris adds/replaces references, run agent re-measures and updates SHAs.
- Code targets: `Orange Tomato/Visual Identity/Infographic Lead Checklist.md` palette line; vault `DESIGN.md` tokens; site `src/content/diagramCovers.ts`, `src/components/EssayCard.tsx`, article `visual-input/` scripts. News image-model lanes = magazine/essay duo scenes only; news code lanes keep the lead no-characters rule and the cover `roleNote` annotator rule.

## Left to the builder
- Exact background choices per feature/essay within the 9 environment directions.
- Folder/file naming inside the database within the map's contract.
- Prompt wording within the frozen anchors and the handoff sequence.

## Acceptance
- A fresh run agent can prompt/generate a magazine feature image and an essay pair citing
  only this design + the database, with no new identity questions to Chris.
- Every palette code in pixels traces to a database byte; every rule in `DESIGN.md` has a
  pointer; no number lives in two places with different values.
