# Orange Tomato — Design System (as built, December 2026 renovation)

This document describes the design system **as it actually stands** after the
Tier 0–2 renovation work (worktree `orange_-tomato-renovation-baseline`,
`7580159` + uncommitted Tier 0–2.5 changes at time of writing). It records
decisions already implemented and measured — it does not propose new ones.

Artwork standards (budgets, formats, derivatives, approval) are owned by the
Artwork Production Spec — see §9. They are pointed to, not copied here.

## 1. Surfaces and ink

| Role | Light | Dark | Where |
|---|---|---|---|
| Page surface | `#F5F5F1` | `#0D0D0D` | `body`, header, lists (`src/index.css`) |
| Ink | `#0D0D0D` | white / `#ecefe9` (article) | `body` / `.article-page-dark` |
| Accent (site) | `#FF4500` | `#FF4500` | buttons, nav hover, header borders |
| Accent (article) | `#e8602b` | `#ffa25e` / `#ff7a45` (table head) | TOC hover, copy-link, earlier-coverage, footnote rule |
| Card surface | white | black | `PostCard`, `DeepDiveCard` |
| Table card | `--ot-card: #fffdf9` | `--ot-card: #1a1511` | `.ot-table-wrap` (+ `--ot-line/zebra/hover/head`, §6) |

Article links: `#a33d16` light / `#ff9b70` dark, underline with `0.18em`
offset, `overflow-wrap: anywhere` so bare URLs wrap instead of overflowing.

## 2. Typography roles

- **Body/prose:** Inter 400, `1.05rem`, line-height 1.8 (Task 1.1: was 500/16px).
- **Headings:** Space Grotesk 700, tight (`-0.035em`); article H1
  `clamp(2.4rem, 6vw, 4rem)`, H2 `clamp(1.7rem, 4vw, 2.3rem)`.
- **Data/mono:** IBM Plex Mono for table heads, score chips, bar values.
- **Byline name:** Space Grotesk 600 request, resolves to the shipped 700 face.

Fonts are self-hosted (`public/fonts/`, OFL 1.1 — see `public/fonts/FONTS.md`):
Inter 400/500/700/900 (one shared `inter-latin.woff2`), Space Grotesk 700,
IBM Plex Mono 500/700. No Google Fonts requests remain (Task 1.4: homepage
fonts 47 KB, LCP 428→236 ms; article ~75 KB, LCP 484→328 ms).

## 3. Measure and responsive behavior

- Article shell: `52rem` centered (`.article-shell`).
- Prose column: `42rem` centered — applies to H1–H3, p, ul, ol, blockquote,
  footnotes section, byline (Task 1.1: desktop 68–76 chars/line; 390px: 38–41).
- **Wide content may break the prose column** — and only this content:
  `.ot-table-wrap` and `.ot-diagram-wrap` keep the full 52rem shell; `pre`
  scrolls internally (`overflow-x: auto`, never the page).
- Tables ≤640px fit the column (reduced padding/font, no inner scroll);
  diagrams ≤1024px keep design width and pan inside their container.
- Header nav: compact row (5 links + native `More` disclosure) below 640px,
  full 8-link row at `sm+`. Reading-nav TOC: disclosure on narrow, capped
  2-col list (`max-height: 9rem`, inner scroll) on `sm+`.
- Anchored H2s carry `scroll-margin-top: 15rem` to clear the tallest sticky state.

## 4. Card hierarchy

1. **Listing cards** (`PostCard`, `DeepDiveCard`): `border-2` (black light /
   orange-500 dark), image-first 16:10 cover with `border-b-2` divider, tag
   eyebrow, title, excerpt, date + “Read story” link.
2. **Pagination controls:** `border-2` buttons, orange fill on hover.
3. **`.brutalist-card` utility:** 4px black border + `8px 8px 0` hard shadow,
   lifts on hover — reserved for hero/CTA-level emphasis.
4. **`.btn-brutalist` / `.input-brutalist`:** orange fill button with 4px
   border; 2px-bordered inputs with orange focus. Shared by the subscribe band
   and the inline article form (identical submit behavior).

## 5. Navigation behavior

Sticky header (`z-50`, 4px bottom border, blur). Desktop order, fixed:
Home, Deep Dives, Magazine, Topics, Archive, Search, Tags, About
(Home first, About last). Narrow viewports show the first five + `More`.
Magazine is a plain link to `/magazine/volume-1/` in both rows.
Footer: Trust nav (Method / Disclosure / About) + Discover nav
(RSS / `/#subscribe` / X). Homepage subscribe band `id="subscribe"` exists
exactly once; the inline article form is a separate compact variant.

## 6. Tables, chips, footnotes

Orange Tomato table style (`src/rehypeTableStyle.ts` + `.ot-*` rules):
accent top border, dark header row with mono uppercase heads, zebra rows,
hover tint, `hi/mid/lo` verdict chips with theme-scoped token pairs
(all chips ≥ AA both themes as measured). Verification footnotes are part of
the reading layer: 42rem, `0.9rem`, accent top rule, bold markers, never
collapsed, every backref resolving to its own reference.

## 7. Theme toggle and dark-mode contrast (as measured)

One toggle flips the `dark` class on `<html>`. Hand-written `.dark` /
`.article-page-dark` rules are used wherever the theme matters — Tailwind's
`dark:` variant tracks the OS preference, which is the wrong signal
(see `About.tsx`). No second palette, no generic component system.

Measured pairs (light / dark, AA floor 4.5), Task 1.1 + 1.3 probes:

| Element | Light | Dark |
|---|---|---|
| Body text | 14.25 | 16.74 |
| Links | 5.94 | 9.42 |
| Byline `#666/#aaa` | 5.25 | 8.37 |
| Footer copyright | 4.83 | 6.91 |
| `.score-medium` | 4.59 | 9.05 |
| Footnote ref markers | 6.49 | ≈9 |
| `.ot-chip--mid` | 6.82 | 8.63 |

Known marginal: `text-zinc-500` labels on the page surface at 4.42:1 —
recorded as a follow-up, not yet changed.

## 8. Subscribe surfaces

Cadence-neutral copy only (“New deep dives, by email” / “Deep dives, by
email” — no fixed Kit cadence exists to promise). Two variants, one handler:
the homepage band and the compact inline article card (long articles only,
rendered above the midpoint section). Error/success states announced via
`role="status"`.

## 9. Canonical owners (documentation links)

- Artwork standards, budgets, derivatives, approval: `Orange Tomato/Visual Identity/Artwork Production Spec.md`
- Artwork method (ladder, ledger, per-asset approval): `Orange Tomato/Processes step by step/Artwork Process.md`
- Gates, preview, publication, deploy verification: `Orange Tomato/Processes step by step/Editorial Workflow.md`, `Orange Tomato/Processes step by step/Preview Workspace and Release Protocol.md`
- Repo rules: `AGENTS.md` (site root)
- Font licenses: `public/fonts/FONTS.md`
- Renovation evidence: `Command Center/Workflows/Plans/Actions/Web Design December Renovation/Tier 0/1/2 Release Packet.md`

## 10. Prose measure assertion (C1, December 2026)

Ordinary prose holds to `42rem` inside the `52rem` article shell (§3): the
42rem column is the reading measure, while the wider shell exists only so
tables, diagrams, and code can break out without reflowing the text column.
`scripts/check-layout.mjs` check 3 asserts that distinction: at 768px and
1280px viewports the first `.article-prose` paragraph must measure 45–75ch
(measured in-page against the rendered font). Current reading: 63.5ch at both
widths (672px at 10.58px/ch); the 52rem shell measures 78.6ch at 1280px, above
the band, so the check discriminates measure from shell. At 390px the column
is viewport-bound (~33ch), so 390px remains overflow-only (check 1) with no
measure assertion. Non-article pages report check 3 NOT PERFORMED.
