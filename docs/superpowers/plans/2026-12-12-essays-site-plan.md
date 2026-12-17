# Essays Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add `kind: essay` with an `/essays/` index, distinct essay cards, essay labels on every cross-kind surface, and a labeled shared feed, without changing any news behavior.

**Architecture:** Extend the existing manifest-driven pipeline in place: widen the `kind` union and add an `ESSAYS` selector, add one view plus one card component reusing `Posts`/`DiagramCover` patterns, add one metadata branch and three generator edits, and extend the two verifier scripts. No new dependencies, no URL-shape change.

**Tech Stack:** React 19 + TypeScript + react-router-dom, Vite build, Node generator/verifier scripts (`scripts/generate-routes.mjs`, `scripts/verify-content-output.mjs`, `scripts/verify-seo-output.mjs`), ESLint.

**Spec:** `docs/superpowers/specs/2026-12-12-essays-design.md` (Approach A; decisions: new essay SEO pillar, own essay tag set, shared feed with essay label; pilot: first essay through the full path).

## Global Constraints

- Never push to `main` (push = publication via GitHub Actions auto-deploy). All verification is local.
- Pre-push gate shape for every task: `npm run lint && npm run build && npm run verify:seo` must all pass before the task is called done.
- Article URL shape stays `/articles/:slug`; the only new route is the `/essays/` index.
- `POSTS` is news-only after Task 1; essays never render through `PostCard` or `POST_COVERS` (sole-consumer pin at `verify-seo-output.mjs:862-881` stays intact).
- Shared feed: essays are included with a per-item `<category>Essay</category>` label; `feed.xml` must keep byte-equaling `rss.xml`.
- Essay tags are disjoint from news tags (`evaluation`, `cost`, `ai agents`, `cloudflare`); every cross-kind surface shows a kind label.
- Essay og images come from `DIAGRAM_COVERS[slug].ogImage`; no entry means the og census fails (no silent fallback).
- Essays at 3800–4800 words read 19–24 min at 200 wpm and inherit the existing 8+ min reading-progress/inline-subscribe behavior; accepted, no change.
- Every new essay needs an inbound editorial link (another article's `keepReading` or a topic-hub spoke) or `generate-routes.mjs:75-96` refuses the build.

## Review Focus

- An essay ships without a `DIAGRAM_COVERS` entry and renders a broken card/og image: the og-image census must fail the build, tested in Task 5 by wiring the pilot essay then asserting the census passes only with the entry present.
- A feed reader cannot tell an essay from news: every essay `<item>` carries `<category>Essay</category>`, tested in Task 4 by asserting the label on essay items and its absence on news items.
- An essay tag collides with a news tag and silently mixes taxonomies: `verify:seo` asserts zero intersection between essay-record tags and the news set, tested in Task 5 once the pilot record exists.
- A new essay with no inbound link passes silently: Task 5 runs the build once without the inbound link (expected: build refuses per the `keepReading` gate) and once with it (expected: PASS).
- A 19–24 min essay double-triggers or breaks the 8+ min subscribe gate: existing gate assertions in both verifiers must stay green with an essay in the manifest, tested in Task 5.

---

### Task 1: Kind union, ESSAYS selector, news-only POSTS

**Files:**
- Modify: `src/content/articles.ts:59-63` (kind contract), `:185-186` (add `ESSAYS` beside `DEEP_DIVES`), `:300` (POSTS filter)

**Interfaces:**
- Consumes: nothing new.
- Produces: `kind?: 'article' | 'deep-dive' | 'essay'`; `ESSAYS: ArticleEntry[]`; `POSTS` = news only for Tasks 3–5.

- [ ] **Step 1: Widen the kind union and add the selector in `src/content/articles.ts`**

Widen the union at `:59-63` to `'article' | 'deep-dive' | 'essay'` and update the contract comment (essay = the long consequence piece in the `/essays/` stream; article URL shape unchanged). Add `export const ESSAYS: ArticleEntry[] = ARTICLES.filter((entry) => entry.meta.kind === 'essay');` beside `DEEP_DIVES`. Change `POSTS` at `:300` to the explicit news rule `ARTICLES.filter((entry) => entry.meta.kind === undefined || entry.meta.kind === 'article')`.

- [ ] **Step 2: Make the content-source callout gate kind-aware in `scripts/verify-content-output.mjs:60-87`**

News keeps the universal `> **The number:` callout rule unchanged. Essays are exempt from the number callout; instead an essay body must contain `**Short version.**`. Gate on the manifest record's `kind`, not on body content.

- [ ] **Step 3: Run static checks and confirm zero behavior change**

Run: `npx tsc --noEmit && npx eslint src/content/articles.ts scripts/verify-content-output.mjs`
Expected: PASS with no output.

Run: `npm run build`
Expected: PASS; `verify:content` output identical to before (no essay records exist yet, so every count and check is unchanged).

- [ ] **Step 4: Commit**

```bash
git add src/content/articles.ts scripts/verify-content-output.mjs
git commit -m "feat(essays): kind union, ESSAYS selector, news-only POSTS, kind-aware callout gate"
```

### Task 2: Red — verifier assertions for the essays lane (must FAIL)

**Files:**
- Modify: `scripts/verify-seo-output.mjs` (routes table `:42-100`, nav lists `:121-153`, sitemap `:346-401`, RSS `:403-412`, `NON_ARTICLE_OG_ROUTES` `:590-606`), `scripts/verify-content-output.mjs:89-90` (generated-pages list)
- Test: same files (these assertions are the permanent tests)

**Interfaces:**
- Consumes: Task 1 selectors.
- Produces: failing assertions that Tasks 3–4 turn green.

- [ ] **Step 1: Add `/essays/` route, nav, sitemap, and RSS-label assertions**

Add `['/essays/', { title: 'Essays | Orange Tomato', description: 'Longer Orange Tomato essays on what AI systems mean for energy, work, power, and daily life.', robots: 'index,follow' }]`-shaped entry to the routes table (match the existing entry shape at `:42-100`, including the content-substring field — use `'Essays'`). Insert `'Essays'` after `'Topics'` in every pinned nav list (`:121-153`). Add `'https://orange-tomato.com/essays/'` to `expectedLocs` (`:346-401`) and `'/essays/'` to `NON_ARTICLE_OG_ROUTES` (`:590-606`). Add RSS assertions: every manifest record with `kind === 'essay'` has an `<item>` containing `<category>Essay</category>`, and no non-essay item contains that string. Add the essay-pillar assertion: every essay record's `seoTitle` and `seoDescription` each contain at least one term from `ESSAY_SEO_TERMS` (define the list at the top of the script — draft values: `AI energy`, `AI work`, `AI power`, `AI geopolitics`, `AI labs`, `AI products`, `AI art`, `AI economy`, `agentic economy`, `AI daily life`; Chris approves the final terms at the first essay Gate 1).

- [ ] **Step 2: Run verifiers to confirm red**

Add `/essays/index.html` to the generated-pages list at `verify-content-output.mjs:89-90`, then run: `npm run build && npm run verify:seo`
Expected: FAIL twice over — `verify:content` on the missing `/essays/` page, then `verify:seo` on the new route assertions. Nothing else regresses.

- [ ] **Step 3: Commit**

```bash
git add scripts/verify-seo-output.mjs scripts/verify-content-output.mjs
git commit -m "test(essays): red assertions for essays route, nav, sitemap, labeled feed, essay SEO pillar"
```

### Task 3: Essays view, EssayCard, nav, and kind labels

**Files:**
- Create: `src/views/Essays.tsx`, `src/components/EssayCard.tsx`
- Modify: `src/App.tsx:1-15,99-117` (import + route), `src/components/Header.tsx:9-28` (nav items), `src/components/Footer.tsx:35-54` (Discover link), `src/views/Article.tsx:303-305` (essay kicker), `src/views/Archive.tsx:40-46`, `src/views/Search.tsx:107`, `src/views/Tags.tsx:40`, `src/components/KeepReading.tsx:23-44`, `src/components/EarlierCoverage.tsx:20-40` (kind labels)

**Interfaces:**
- Consumes: `ESSAYS` selector from Task 1.
- Produces: `/essays/` route rendering essay cards; `Essay` label component pattern reused by Task 4 surfaces.

- [ ] **Step 1: Implement `Essays.tsx` and `EssayCard.tsx` plus the route and nav**

`Essays.tsx` mirrors `Posts.tsx` layout (`PAGE_SIZE = 10`, sr-only `<h1>Essays</h1>`, featured card + grid + pagination) over `ESSAYS` with `EssayCard`. `EssayCard.tsx` mirrors `PostCard` structure but renders an explicit `Essay` kicker, reuses `DiagramCover`/`DIAGRAM_COVERS`, and never references `POST_COVERS`/`POST_COVER_ALT`. Add `<Route path="/essays" element={<Essays isDarkMode={isDarkMode} />} />` before the `*` route in `App.tsx`. Insert `{ to: '/essays', label: 'Essays', end: false }` after Topics in `Header.tsx` primary nav (keep the existing slice pattern for the desktop row) and an `/essays/` link under `Discover` in `Footer.tsx`.

- [ ] **Step 2: Add kind labels to the Article view and cross-kind surfaces**

In `Article.tsx`, immediately before `<ReactMarkdown>` at `:303-305`, insert an essay kicker gated on `entry.meta.kind === 'essay'`. In `Archive.tsx:40-46`, `Search.tsx:107`, `Tags.tsx:40`, `KeepReading.tsx:23-44`, and `EarlierCoverage.tsx:20-40`, append an `Essay` marker beside any entry whose `meta.kind === 'essay'` (text label, inside existing metadata strings, no layout change). Leave `Topics.tsx`/`topics.ts` untouched (hubs stay news-only for the pilot per spec; state the call in the commit message).

- [ ] **Step 3: Run checks — nav asserts green, page and route asserts still red**

Run: `npx tsc --noEmit && npx eslint src/views/Essays.tsx src/components/EssayCard.tsx src/App.tsx src/components/Header.tsx src/components/Footer.tsx src/views/Article.tsx src/views/Archive.tsx src/views/Search.tsx src/views/Tags.tsx src/components/KeepReading.tsx src/components/EarlierCoverage.tsx`
Expected: PASS.

Run: `npm run build && npm run verify:seo`
Expected: nav assertions now PASS; `verify:content` page check and `/essays/` route/metadata/sitemap assertions still FAIL (Task 4 owns them).

- [ ] **Step 4: Commit**

```bash
git add src/views/Essays.tsx src/components/EssayCard.tsx src/App.tsx src/components/Header.tsx src/components/Footer.tsx src/views/Article.tsx src/views/Archive.tsx src/views/Search.tsx src/views/Tags.tsx src/components/KeepReading.tsx src/components/EarlierCoverage.tsx
git commit -m "feat(essays): essays index, EssayCard, nav entries, kind labels; hubs stay news-only for pilot"
```

### Task 4: Metadata branch and route generator (turns Task 2 green)

**Files:**
- Modify: `src/seo/metadata.ts:136-218,248` (add `/essays` branch), `scripts/generate-routes.mjs:22-42,75-96,108-117,236-254,295-326,328-413` (top-level routes, sitemap, RSS label, llms labels)

**Interfaces:**
- Consumes: `ESSAYS`, `EssayCard` visual (og via `DIAGRAM_COVERS`), Task 2 assertions.
- Produces: built `/essays/` route, labeled feed, full verifier green.

- [ ] **Step 1: Add the `/essays` metadata branch in `src/seo/metadata.ts`**

Before the fallback at `:214-218`, add an `/essays` branch with title `Essays | Orange Tomato`, description `Longer Orange Tomato essays on what AI systems mean for energy, work, power, and daily life.`, `indexable: true`, reusing the standard page OG/Twitter/canonical pattern of the neighboring index branches. No new feed-discovery link (single RSS discovery at `:248` stays).

- [ ] **Step 2: Extend the generator — routes, sitemap, labeled RSS, labeled llms entries**

Add `'essays'` to `topLevelRoutes` (`:22-42`) **and** to the `sitemapUrls` route list (`:236-254`) — the two lists are separate and both are required. In the RSS item template (`:295-326`), emit `<category>Essay</category>` inside items whose manifest record has `kind === 'essay'` (exact string `<category>Essay</category>`). In `llms.txt` (`:328-366`) and `llms-full.txt` (`:368-413`), suffix essay entry titles with ` (Essay)`. Do not change the `keepReading`/inbound-link gate (`:75-96`).

- [ ] **Step 3: Run the full gate — everything green**

Run: `npm run lint && npm run build && npm run verify:seo`
Expected: all PASS, including every Task 2 assertion (`/essays/` generated page, route, nav order with Essays after Topics, sitemap equality with `/essays/`, RSS item count still equal to manifest length, essay-label assertions vacuously true with no essays yet).

- [ ] **Step 4: Commit**

```bash
git add src/seo/metadata.ts scripts/generate-routes.mjs
git commit -m "feat(essays): essays metadata branch, generator routes, sitemap, labeled feed and llms entries"
```

### Task 5: Pilot wiring — first essay through the full path

**Files:**
- Modify: `src/content/manifest.json` (new record), `src/content/articles.ts:1-32,114-133` (import + `contentBySlug`), `src/content/<pilot-slug>.md` (new body), `src/content/diagramCovers.ts:45-end` (`DIAGRAM_COVERS[pilotSlug]` + ogImage), one existing article's `keepReading` (inbound link)
- Test: `scripts/verify-content-output.mjs`, `scripts/verify-seo-output.mjs` (existing assertions)

**Interfaces:**
- Consumes: copy, manifest fields, and cover art **only** from the Gate-3-approved release packet (nothing is invented here); `ESSAY_SEO_TERMS` and tag values already approved at the pilot Gate 1.
- Produces: live pilot essay proving the lane end to end.

- [ ] **Step 1: Wire the pilot essay exactly from the release packet**

Copy the Gate-3-approved body to `src/content/<pilot-slug>.md`, add the raw import plus `contentBySlug` entry, add the manifest record with `"kind": "essay"`, Gate-approved essay tags, `seoTitle`/`seoDescription` carrying an approved essay-pillar term, and the `keepReading` block, add the `DIAGRAM_COVERS` entry with `ogImage` + alt, and add the inbound `keepReading` link from the packet's named existing article. Do not run if Gate 3 has not approved the exact package.

- [ ] **Step 2: Prove the link gate bites, then satisfies**

Run: `npm run build`
Expected with the inbound link temporarily removed: FAIL at the `keepReading`/inbound-link gate. Restore the link and rerun. Expected: PASS.

- [ ] **Step 3: Run the full gate with an essay in the corpus**

Run: `npm run lint && npm run build && npm run verify:seo`
Expected: all PASS — `/essays/` lists the card, the essay article shows the kicker, the feed item carries `<category>Essay</category>`, tag pages label it, sitemap/llms include it, essay-pillar and tag-disjointness assertions hold, and the 8+ min gate assertions stay green at 19–24 min read time. Verify `dist/essays/index.html` exists and `dist/rss.xml` contains the essay `<link>` plus label.

- [ ] **Step 4: Commit (no push — publication authorization is a separate explicit decision)**

```bash
git add src/content/manifest.json src/content/articles.ts src/content/<pilot-slug>.md src/content/diagramCovers.ts <inbound-article-path>
git commit -m "feat(essays): pilot essay <slug> through the full essays path"
```
