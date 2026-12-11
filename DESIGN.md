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

## 11. Contrast audit at AA floor (C4/D-2, December 2026)

WCAG AA floor 4.5:1 for all normal text pairs, both themes; AAA (7:1) recorded where met
(large text: AA-large 3.0, AAA 4.5). Full post-fix measurement of every rendered pair
(`src/index.css` rules + authored Tailwind colour classes, light = default theme,
dark = `html.dark` / `.article-page-dark` toggle states):

- Theme-scoped accent token (Chris ruling): `--color-orange-500` is `#AC500F` in the light
  theme and `#F97316` under `html.dark`, defined in `src/index.css`. Light small text and
  white-on-orange hovers pass on the darkened value (4.92 / 5.37); dark black-on-orange
  hovers and orange-on-dark text pass on the bright value (7.49 / 6.93). Browser-probed
  computed vars and hover colours in both toggle states.
- Foreground tokens darkened (light theme, hue preserved): orange-600 `#EA580C` -> `#B64409`
  (css rules + `--color-orange-600`), `#FF4500` -> `#C63500` (light hover fg only),
  `#E8602B` -> `#B34A21` (light fg only), zinc-500 `#71717A` -> `#686871` (css + `--color-zinc-500`).
  Dark occurrences, backgrounds, table/chip tokens unchanged.
- Rendered yellow chip `.ot-chip--mid` untouched (6.82 light / 8.63 dark). Unrendered dead
  classes `.score-*` / `.threat-*` (no `.tsx`/`.md` usage) excluded from this table.

| Pair | Theme | FG token | FG hex | BG token | BG hex | Ratio | Verdict |
|---|---|---|---|---|---|---|---|
| body text | light | body #0D0D0D | #0D0D0D | page #F5F5F1 | #F5F5F1 | 17.78 | AAA |
| article text/headings | light | .article-page #202521 | #202521 | page #F5F5F1 | #F5F5F1 | 14.25 | AAA |
| header/nav link | light | .nav-link-brutalist #0D0D0D | #0D0D0D | header #F5F5F1 | #F5F5F1 | 17.78 | AAA |
| header/nav hover | light | .nav-link-brutalist:hover #FF4500 | #C63500 | header #F5F5F1 | #F5F5F1 | 4.91 | AA |
| posts h2 link (inherit) | light | inherit #0D0D0D | #0D0D0D | page #F5F5F1 | #F5F5F1 | 17.78 | AAA |
| btn-brutalist text | light | #0D0D0D | #0D0D0D | #FF4500 bg | #FF4500 | 5.65 | AA |
| btn-brutalist hover | light | #FF4500 | #C63500 | page #F5F5F1 | #F5F5F1 | 4.91 | AA |
| input text | light | #0D0D0D | #0D0D0D | white | #FFFFFF | 19.44 | AAA |
| subscribe band label | light | #EA580C | #B64409 | band #F5F5F1 | #F5F5F1 | 5.03 | AA |
| subscribe status | light | #52525B | #52525B | band #F5F5F1 | #F5F5F1 | 7.07 | AAA |
| subscribe status error | light | #B91C1C | #B91C1C | band #F5F5F1 | #F5F5F1 | 5.92 | AA |
| subscribe status success | light | #15803D | #15803D | band #F5F5F1 | #F5F5F1 | 4.59 | AA |
| about/subscribe page p | light | #3F3F46 | #3F3F46 | page #F5F5F1 | #F5F5F1 | 9.56 | AAA |
| about h1 (large) | light | #EA580C | #B64409 | page #F5F5F1 | #F5F5F1 | 5.03 | AAA |
| about section heading | light | #EA580C | #B64409 | page #F5F5F1 | #F5F5F1 | 5.03 | AA |
| about cta lead | light | #EA580C | #B64409 | page #F5F5F1 | #F5F5F1 | 5.03 | AA |
| about lead | light | #0D0D0D | #0D0D0D | page #F5F5F1 | #F5F5F1 | 17.78 | AAA |
| about start-here link | light | #EA580C | #B64409 | page #F5F5F1 | #F5F5F1 | 5.03 | AA |
| about start-here link hover | light | #C2410C | #C2410C | page #F5F5F1 | #F5F5F1 | 4.74 | AA |
| about desc | light | #3F3F46 | #3F3F46 | page #F5F5F1 | #F5F5F1 | 9.56 | AAA |
| TOC link | light | inherit #202521 | #202521 | reading-nav white | #FFFFFF | 15.58 | AAA |
| TOC hover | light | #E8602B | #B34A21 | reading-nav white | #FFFFFF | 5.36 | AA |
| section-copy-link | light | #71717A | #686871 | page #F5F5F1 | #F5F5F1 | 5.05 | AA |
| section-copy-link hover | light | #E8602B | #B34A21 | page #F5F5F1 | #F5F5F1 | 4.90 | AA |
| earlier-coverage title (large) | light | #E8602B | #B34A21 | page #F5F5F1 | #F5F5F1 | 4.90 | AAA |
| earlier-coverage time | light | #52525B | #52525B | page #F5F5F1 | #F5F5F1 | 7.07 | AAA |
| earlier-coverage link hover | light | #E8602B | #B34A21 | page #F5F5F1 | #F5F5F1 | 4.90 | AA |
| article link | light | #A33D16 | #A33D16 | page #F5F5F1 | #F5F5F1 | 5.94 | AA |
| article link on callout | light | #A33D16 | #A33D16 | callout #FFF8F1 | #FFF8F1 | 6.16 | AA |
| callout text | light | #202521 | #202521 | callout #FFF8F1 | #FFF8F1 | 14.80 | AAA |
| footnote text+refs | light | inherit/link #202521/#A33D16 | #202521 | page #F5F5F1 | #F5F5F1 | 14.25 | AAA |
| image caption | light | #666666 | #666666 | page #F5F5F1 | #F5F5F1 | 5.25 | AA |
| byline date | light | #666666 | #666666 | page #F5F5F1 | #F5F5F1 | 5.25 | AA |
| author-card bio/meta | light | #444444 | #444444 | card white | #FFFFFF | 9.74 | AAA |
| author-card link | light | #A33D16 | #A33D16 | card white | #FFFFFF | 6.49 | AA |
| table body on card | light | #202521 | #202521 | --ot-card #FFFDF9 | #FFFDF9 | 15.33 | AAA |
| table body on zebra | light | #202521 | #202521 | --ot-zebra #FFF6EA | #FFF6EA | 14.56 | AAA |
| table body on hover | light | #202521 | #202521 | --ot-hover #FDE3D3 | #FDE3D3 | 12.69 | AAA |
| table head | light | --ot-head-ink #FFF3E6 | #FFF3E6 | --ot-head #0D0D0D | #0D0D0D | 17.78 | AAA |
| chip hi | light | --ot-hi-ink #2C5A1E | #2C5A1E | --ot-hi-bg #E3F1D9 | #E3F1D9 | 6.90 | AA |
| chip mid (yellow) | light | --ot-mid-ink #6B4A05 | #6B4A05 | --ot-mid-bg #FBEBc4 | #FBEBc4 | 6.82 | AA |
| chip lo | light | --ot-lo-ink #8A2517 | #8A2517 | --ot-lo-bg #FBD9D3 | #FBD9D3 | 6.77 | AA |
| body text | dark | white | #FFFFFF | page #0D0D0D | #0D0D0D | 19.44 | AAA |
| article text/headings | dark | #ECEFE9 | #ECEFE9 | page #0D0D0D | #0D0D0D | 16.74 | AAA |
| header/nav link | dark | white | #FFFFFF | header #0D0D0D | #0D0D0D | 19.44 | AAA |
| header/nav hover | dark | #FF4500 | #FF4500 | header #0D0D0D | #0D0D0D | 5.65 | AA |
| posts h2 link | dark | #FFFFFF | #FFFFFF | page #0D0D0D | #0D0D0D | 19.44 | AAA |
| posts h2 link hover | dark | #FF4500 | #FF4500 | page #0D0D0D | #0D0D0D | 5.65 | AA |
| btn-brutalist text | dark | #0D0D0D | #0D0D0D | #FF4500 bg | #FF4500 | 5.65 | AA |
| btn-brutalist hover | dark | #FF4500 | #FF4500 | page #0D0D0D | #0D0D0D | 5.65 | AA |
| input text | dark | white | #FFFFFF | black input | #000000 | 21.00 | AAA |
| subscribe band label | dark | #FB923C | #FB923C | band #0D0D0D | #0D0D0D | 8.59 | AAA |
| subscribe status | dark | #A1A1AA | #A1A1AA | band #0D0D0D | #0D0D0D | 7.58 | AAA |
| subscribe status error | dark | #F87171 | #F87171 | band #0D0D0D | #0D0D0D | 7.03 | AAA |
| subscribe status success | dark | #4ADE80 | #4ADE80 | band #0D0D0D | #0D0D0D | 11.15 | AAA |
| about/subscribe page p | dark | #A1A1AA | #A1A1AA | page #0D0D0D | #0D0D0D | 7.58 | AAA |
| about h1 (large) | dark | #FB923C | #FB923C | page #0D0D0D | #0D0D0D | 8.59 | AAA |
| about section heading | dark | #FB923C | #FB923C | page #0D0D0D | #0D0D0D | 8.59 | AAA |
| about link | dark | #FB923C | #FB923C | page #0D0D0D | #0D0D0D | 8.59 | AAA |
| about link hover | dark | #FDBA74 | #FDBA74 | page #0D0D0D | #0D0D0D | 11.52 | AAA |
| TOC link | dark | #ECEFE9 | #ECEFE9 | reading-nav #000000 | #000000 | 18.09 | AAA |
| TOC hover | dark | #FFA25E | #FFA25E | reading-nav #000000 | #000000 | 10.58 | AAA |
| section-copy-link | dark | #A1A1AA | #A1A1AA | page #0D0D0D | #0D0D0D | 7.58 | AAA |
| section-copy-link hover | dark | #FFA25E | #FFA25E | page #0D0D0D | #0D0D0D | 9.79 | AAA |
| earlier-coverage title (large) | dark | #FFA25E | #FFA25E | page #0D0D0D | #0D0D0D | 9.79 | AAA |
| earlier-coverage time | dark | #A1A1AA | #A1A1AA | page #0D0D0D | #0D0D0D | 7.58 | AAA |
| earlier-coverage link hover | dark | #FFA25E | #FFA25E | page #0D0D0D | #0D0D0D | 9.79 | AAA |
| article link | dark | #FF9B70 | #FF9B70 | page #0D0D0D | #0D0D0D | 9.42 | AAA |
| callout text | dark | #ECEFE9 | #ECEFE9 | callout composite | #201B16 | 14.71 | AAA |
| article link on callout | dark | #FF9B70 | #FF9B70 | callout composite | #201B16 | 8.27 | AAA |
| image caption | dark | #AAAAAA | #AAAAAA | page #0D0D0D | #0D0D0D | 8.37 | AAA |
| byline date | dark | #AAAAAA | #AAAAAA | page #0D0D0D | #0D0D0D | 8.37 | AAA |
| author-card bio/meta | dark | #D4D4D4 | #D4D4D4 | card #171717 | #171717 | 12.09 | AAA |
| author-card link | dark | #FF9B70 | #FF9B70 | card #171717 | #171717 | 8.69 | AAA |
| table body on card | dark | #ECEFE9 | #ECEFE9 | --ot-card #1A1511 | #1A1511 | 15.60 | AAA |
| table body on zebra | dark | #ECEFE9 | #ECEFE9 | --ot-zebra #231B15 | #231B15 | 14.60 | AAA |
| table body on hover | dark | #ECEFE9 | #ECEFE9 | --ot-hover #4A2414 | #4A2414 | 11.64 | AAA |
| table head | dark | --ot-head-ink #1A0E07 | #1A0E07 | --ot-head #E8602B | #E8602B | 5.53 | AA |
| chip hi | dark | --ot-hi-ink #B9E3A4 | #B9E3A4 | --ot-hi-bg #22371A | #22371A | 8.95 | AAA |
| chip mid (yellow) | dark | --ot-mid-ink #F2D58A | #F2D58A | --ot-mid-bg #40330F | #40330F | 8.63 | AAA |
| chip lo | dark | --ot-lo-ink #F5B4A8 | #F5B4A8 | --ot-lo-bg #4A1D17 | #4A1D17 | 8.10 | AAA |
| TSX small labels orange-500 | light | orange-500 #F97316 | #AC500F | page #F5F5F1 | #F5F5F1 | 4.92 | AA |
| TSX headings orange-500 (large) | light | orange-500 #F97316 | #AC500F | page #F5F5F1 | #F5F5F1 | 4.92 | AAA |
| TSX footer heading orange-500 (large) | light | orange-500 #F97316 | #AC500F | footer white | #FFFFFF | 5.37 | AAA |
| TSX eyebrow orange-600 | light | orange-600 #EA580C | #B64409 | card white | #FFFFFF | 5.50 | AA |
| TSX orange-600 on page | light | orange-600 #EA580C | #B64409 | page #F5F5F1 | #F5F5F1 | 5.03 | AA |
| TSX small labels zinc-500 | light | zinc-500 #71717A | #686871 | page #F5F5F1 | #F5F5F1 | 5.05 | AA |
| TSX footer copyright zinc-500 | light | zinc-500 #71717A | #686871 | footer white | #FFFFFF | 5.52 | AA |
| TSX secondary zinc-600 on white | light | zinc-600 #52525B | #52525B | card white | #FFFFFF | 7.73 | AAA |
| TSX secondary zinc-600 on page | light | zinc-600 #52525B | #52525B | page #F5F5F1 | #F5F5F1 | 7.07 | AAA |
| TSX zinc-700 on page | light | zinc-700 #3F3F46 | #3F3F46 | page #F5F5F1 | #F5F5F1 | 9.56 | AAA |
| TSX white text on orange-500 bg (light hover) | light | white | #FFFFFF | orange-500 bg #F97316 | #AC500F | 5.37 | AA |
| TSX black text on orange-500 bg (dark hover) | dark | black | #000000 | orange-500 bg #F97316 | #F97316 | 7.49 | AAA |
| TSX orange-500 on dark page | dark | orange-500 #F97316 | #F97316 | page #0D0D0D | #0D0D0D | 6.93 | AA |
| TSX zinc-400 on dark page | dark | zinc-400 #A1A1AA | #A1A1AA | page #0D0D0D | #0D0D0D | 7.58 | AAA |
| TSX zinc-400 on black card | dark | zinc-400 #A1A1AA | #A1A1AA | card black | #000000 | 8.19 | AAA |
| TSX zinc-400 on zinc-900 footer | dark | zinc-400 #A1A1AA | #A1A1AA | footer zinc-900 #18181B | #18181B | 6.91 | AA |
| TSX orange-400 on dark page | dark | orange-400 #FB923C | #FB923C | page #0D0D0D | #0D0D0D | 8.59 | AAA |
| TSX orange-400 on black card | dark | orange-400 #FB923C | #FB923C | card black | #000000 | 9.28 | AAA |
| TSX orange-400 on zinc-900 footer (large) | dark | orange-400 #FB923C | #FB923C | footer zinc-900 | #18181B | 7.83 | AAA |
| TSX orange-300 hover on dark | dark | orange-300 #FDBA74 | #FDBA74 | page #0D0D0D | #0D0D0D | 11.52 | AAA |

## Responsive images (C2) — emission classes and waivers

Every raster `<img>` surface is in exactly one class. Classes 1–3 emit width-descriptor
`srcset` (derivatives `<stem>-<width>w.webp` beside the source, original kept as the
largest candidate, never upscaled) plus the `sizes` string recorded with the class;
`scripts/verify-seo-output.mjs` asserts emission per class on prerendered dist markup
and that every referenced derivative file exists in dist.

- Class 1 — card covers + featured lead (`POST_COVERS`): rungs 480/800/1200w below
  native width. Registered native-only exceptions (448w masters: the smallest rung,
  480w, would upscale them): `jcode-cost-of-parallel-agents`,
  `prime-agent-self-improving-rlm-harness` — original only, no srcset.
- Class 2 — article-body rasters (`ARTICLE_IMAGE_DIMS`, live articles): rungs
  480/800w below native. Retired-only assets are excluded while their articles render
  redirect stubs (no `<img>`); exclusion lapses automatically if an article un-retires.
- Class 3 — About portrait: one 720w derivative + original.
- WAIVED — DeepDive FRONTLINE: `FRONTLINE_SINGLES` is `{}` and `DeepDiveCard` is not
  imported anywhere; nothing renders. Waiver lapses the moment `FRONTLINE_SINGLES` is
  populated — derivatives + sizes must land in the same change or the build check fails.
- WAIVED — logo + avatar: fixed small slots. Logo 256w vs ≤84px display (≥3.0×);
  avatar 88w vs 44px byline (2.0×) / 64px author card (1.375×), file 3,320 B — a
  derivative would save <2 KB per request. Revisit only if the avatar master or its
  display size changes materially.
- N/A — SVG diagrams: vector scales natively; no raster srcset applies.
