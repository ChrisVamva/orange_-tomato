# Muse Video 2 Benchmarks: Which #1 Counts?

**Short version.** I opened the four leaderboards the headline rests on — Arena, Intelligence.AI, Artificial Analysis and Higgsfield's — plus Meta's own pricing pages. The #1s are real where the headline points: three Arena boards, Intelligence.AI, and Artificial Analysis text-to-video with a 51-point lead whose confidence intervals don't touch. But the superlative is a composite — Muse Video 2 is second on Higgsfield's overall board and third, inside statistical noise, on Artificial Analysis image-to-video. I ran no generation tests; every figure is a snapshot dated December 16 or 17, 2026, and no board measures the 720p ceiling or the edit pass that bills your footage.

![Table: Muse Video 2's rank on four AI video leaderboards — first on Arena's three boards, Intelligence.AI and Artificial Analysis text-to-video, second on Higgsfield's overall board, third on Artificial Analysis image-to-video — with scores and snapshot dates.](/images/artwork/muse-video-2-leaderboard-audit-lead.webp)

> **The number:** 51 — Muse Video 2's Elo lead over PixVerse V7 on Artificial Analysis text-to-video with audio (1,260 against 1,209), with 95% intervals that do not touch.
> **What it means:** a genuine, CI-separated #1 on the board that matches the headline's core claim — text-to-video preference, at $4.80 a minute.
> **What it doesn't mean:** that Muse leads image-to-video — it sits third there, within noise of first — or editing everywhere; on Higgsfield's overall video board it is second.
> **Takeaways:** match the leaderboard to your job before reading any superlative; carry the snapshot date with every number; price the edit pass, because Meta charges submitted footage at the same $0.08 a second it charges for output.

Meta charges eight cents a second for Muse Video 2 — $2.40 for the full 30 seconds the model can generate in one pass, soundtrack included. One day after the December 16 launch, VentureBeat's headline called it "the highest scoring AI video model globally". I opened the four leaderboards behind the claim, plus Meta's research post and pricing pages, pinned December 17. The question a buyer actually has: which #1 counts for the job in front of you?

Here is the bounded answer. The headline's core holds: Muse Video 2 is first on all three Arena video boards and first on Intelligence.AI's video leaderboard. On Artificial Analysis text-to-video with audio it leads by 51 Elo points — a gap whose confidence intervals do not overlap. What the sentence hides is that four boards disagree about everything else. The model is second on Higgsfield's overall board and third on Artificial Analysis image-to-video; only the board you read decides whether "highest-scoring" means your use case. None of the four boards measures the 720p ceiling or what happens to your bill when you ask for a revision — and that is where the money is.

## What the headline is standing on

Meta's launch post is a film festival, not a scorecard: filmmaker showcases, prompt walkthroughs and edit demos, and no benchmark table anywhere on it. The #1 framing originates in coverage, and its most complete version is VentureBeat's. It grounds the superlative in two named boards — Arena, where Muse “has already displaced Google’s Gemini Omni 1.2 Flash atop two of the independent AI evaluation platform Arena’s leaderboards, and taken first place on a third for editing existing footage.” The second board is Intelligence.AI, where it took the top spot for text-to-video.

The specs underneath are solid and verifiable: 4 to 30 seconds at 720p in six aspect ratios. They include native synced audio, references for up to 20 stills, 5 videos and 5 audio samples, and plain-language editing of existing footage. All of it sits on Meta's developer page at $0.08 per second, input and output. Distribution is broad on day one: the Muse app, Runway, Higgsfield, fal, the Meta Model API, and a rollout across Meta's apps, with Adobe Firefly "soon".

One caution belongs here, once. Posts circulating alongside the launch claim $0.04 a second, "15 free minutes per day" and "100+ cuts" in 30 seconds. CineD found several such posts were paid partner content for Higgsfield, and none of the claims appear in Meta's or Higgsfield's own published material. The real list price is the eight cents above.

## How a video leaderboard actually scores

Two of the boards describe the instrument directly: Higgsfield — "Pick the better of two anonymous results" — and Arena, whose scores "reflect voters' preferences in head-to-head comparisons within each category." Artificial Analysis and Intelligence.AI publish scores, intervals and sample counts on the pages pinned here, but their voting mechanics are not stated in them. Artificial Analysis states the sample behind Muse's #1: 6,090 samples, ±13, a 95% interval of 1,247 to 1,273. Arena's text-to-video board has collected over a million votes across 52 models; Muse's own tally there is 1,285.

That instrument has three properties the headline does not carry. First, Elo scales are board-local — Arena's 1,595 and Artificial Analysis's 1,260 are not the same quantity and never compare; only positions within one board mean anything. Second, boards disagree because their voters, opponent pools and category definitions differ, which is why the same model can be first on one and third on another without anyone being wrong. Third, an Elo is a preference measurement, not a capability certificate: it records which clip viewers chose, nothing about resolution ceilings, per-second prices, or whether the output survives contact with a production pipeline.

## Four boards, four answers

**Arena (arena.ai), as of December 16.** Text-to-video: Muse Video 2 at **1,595**, Gemini Omni 1.2 Flash at 1,539 — 56 points. Image-to-video: **1,580** against 1,508 — 72 points. Video editing: **1,451**, with Alibaba's Wan 3.0 27 points behind. Three for three against Google's current model; the July preview of Muse sits 12th on the same board.

**Intelligence.AI, captured December 17.** Text-to-video **1,457** against Gemini Omni 1.2 Flash's 1,412 — 45 points.

**Artificial Analysis, pinned December 17.** Text-to-video with audio: **1,260 ±13**, first, 51 points clear of PixVerse V7 with non-overlapping intervals; HappyWan third at 1,197. Image-to-video: here Muse is **third** — HappyWan and PixVerse V7 both at 1,186, Muse at 1,185, all three intervals overlapping, so the "loss" is a statistical tie. Artificial Analysis's own announcement puts the tally at #1 on five of its six video leaderboards, and image-to-video is the exception.

**Higgsfield Arena, pinned December 17.** The board Muse voted in before launch, under the code name "Black Swan" — still displayed that way today. On the operator's overall video board it is **second**: Happy Wan 1,157 against Black Swan's 1,125, intervals apart, 12,980 votes against 58,830. On that board's text-to-video view, CineD's December 17 check found Muse first at 1,147 with a 70.9% win rate. By criterion, Black Swan leads none of the pinned rows: physics 68% against Kling 4.5 Preview's 69% and Happy Wan's 67%; acting and reference match 66% against Happy Wan's 67%. It clearly trails on camera movement (64% against Happy Wan's 77%) and on editing and montage (63%, behind Happy Wan's 70% and Kling 4.5 Preview's 68%).

So the composite reads: six documented #1s across the four platforms — three Arena boards, Intelligence.AI, Artificial Analysis text-to-video, and Higgsfield's text-to-video view. Alongside them: Artificial Analysis's own five-of-six tally — one clear second, one statistical third, and one operator-conflict disclosure.

## Where the #1 stops

Three gaps deserve the reader's attention, and none of them is a scandal.

**The boards are not neutral ground.** Higgsfield runs an arena and sells the model being ranked; it is a named launch partner on Meta's developer page with a glowing quote from its head of product. The voting is blind — two anonymous clips, side by side — and Muse competed as "Black Swan" without the brand attached, which cuts against simple name-recognition bias. The honest handling is disclosure, not dismissal: weight the two boards with no disclosed stake in this model's sales (Arena, Artificial Analysis) at least as heavily as the reseller's.

**Preference is not product-match.** As VentureBeat put it while checking the same boards: "Arena tells us which clips people prefer. How often the coat in the video matches the one a customer will receive in the mail is a question the retailer will have to answer for itself." The voters never saw your reference sheet, your brand guidelines, or a 4K timeline — and 720p is where every one of these scores was earned.

**Google is cheaper at the shared resolution.** At 720p, Gemini Omni 1.2 Flash runs about $0.07 a second against Meta's $0.08 — for ten-second clips rather than thirty. The 10,000-clip comparison in VentureBeat's pricing table lands at roughly $7,000 on Google against $8,000 on Meta, before input charges. Muse's real edges are the 30-second single pass and reference audio — not the price.

## What the $2.40 leaves out

Here is the practical consequence the leaderboards cannot show. Meta bills $0.08 a second for **input and output video** — which means every second of footage you feed back to edit or extend is charged at full generation rate. VentureBeat worked the arithmetic on a realistic job: 100 products, ten stills each ($10), five ten-second clips each — 500 clips for $400 — then one revision pass across all of them. The revision adds $800: 5,000 seconds in, 5,000 seconds out, both at eight cents. Total: **$1,210** before anyone art-directs, reviews or finishes anything.

And a second structural note, stated once: Meta sells the ads these models are pointed at. Muse Image 2 feeds Advantage+ creative and Muse Video 2 feeds Ads Creative Studio — the company you pay to place the commercial wants to make the commercial too.

For a buyer:

- **Text-to-video ads or social clips** → the Artificial Analysis and Arena text-to-video boards are the ones that earned the headline; Muse leads both — CI-separated on Artificial Analysis; Arena's capture gives Muse's ±32 but no runner-up interval.
- **Animating existing product photography** → read Artificial Analysis image-to-video, where Muse is third and statistically tied for first; HappyWan and PixVerse cost more per minute anyway ($12 and $8.45 against $4.80).
- **Editing or repurposing footage you already shot** → Higgsfield's criterion table is the closest instrument, and Muse is not the leader there; budget the input-side charge before committing.
- **Anything that must sit next to 4K camera footage** → the 720p ceiling decides this before any Elo does.

The scores are real. The question is which one of them is yours.

## Sources and method

I opened seven primary pages on December 17, 2026. They were Meta's research launch post and developer model page (specs, pricing, partner quotes); the Artificial Analysis text-to-video and image-to-video leaderboards (scores, samples, intervals, price rows); and Higgsfield Arena's overall board and criterion table. I also read the VentureBeat article (headline, Arena table, pricing analysis), after three refused fetches, via a reader fallback. The seventh page was the CineD source audit for the pre-launch code name, the text-to-video sub-board and the traced partner claims. Two sources could not be opened directly: arena.ai's pages refused automated fetches and returned a bot check, and Intelligence.AI's board renders only in a browser. Arena's text-to-video and image-to-video numbers rest on two dated captures (a search-index render and VentureBeat's own table), its video-editing row on VentureBeat's table alone. Intelligence.AI's figures rest on the render alone, with VentureBeat confirming only the top spot — and I will recheck all of them at content freeze. Artificial Analysis's "five of the six" tally comes from the firm's own announcement post, read through a mirror. I verified the two boards directly — text-to-video and image-to-video — and did not count the other four myself. Every board number is a snapshot dated December 16 or 17, 2026, and Elo values will drift. I ran nothing and measured nothing; vendor figures are Meta's, board figures are each board's, and my arithmetic — the price gaps, the interval overlaps, the $1,210 — is recomputed from the recorded inputs.

## What you can inspect

- Meta's developer page: the $0.08-a-second input-and-output rate, the 4–30 second / 720p / six-aspect-ratio spec, and the reference limits (20 stills, 5 videos, 5 audio).
- Artificial Analysis text-to-video: Muse at 1,260 ±13 on 6,090 samples, PixVerse V7 at 1,209 ±13 — and the price column ($4.80 against $8.45 and $12.00 per minute).
- Artificial Analysis image-to-video: the three-way statistical tie at 1,186 / 1,186 / 1,185.
- Higgsfield Arena: "Black Swan" at #2 overall (1,125 against Happy Wan's 1,157), the code name still on display, and the criterion rows where it trails — camera movement, editing and montage.
- Arena: the 1,595 / 1,580 / 1,451 rows behind the headline (two captures for text-to-video and image-to-video, VentureBeat's table for editing); Intelligence.AI: the 1,457 row (render, board updated 10:09 UTC, top spot corroborated by VentureBeat) — all rechecked at freeze.
- What to watch next: any re-rank on the eight live numbers, an official Google response, or a Meta price change.

## Source map

| Claim (as stated in body) | Pinned source | Label | Tier | Freshness |
|---|---|---|---|---|
| Headline claim, Arena table (1,595/1,580/1,451), Google price rows, $1,210 worked example, coat quotation, ads-studio note | [VentureBeat, Carl Franzen](https://venturebeat.com/technology/metas-muse-video-2-overtakes-google-as-the-highest-scoring-ai-video-model-globally-offering-30-second-clips-for-2-40) | press, full text read | T3 | published 2026-12-17; Arena rows dated 2026-12-16 by the author |
| $0.08/sec input and output; 4–30s, 720p, six aspect ratios; 20/5/5 references; partner quotes (Adobe, fal, Higgsfield, Runway) | [Meta developer model page](https://dev.meta.ai/models/muse-video) | vendor documentation | T1 | opened 2026-12-17 |
| Launch showcase, no benchmark table, $0.08/sec restated | [Meta research post](https://research.meta.ai/blog/muse-video2-and-image2) | vendor primary | T1 | dated 2026-12-16, opened 2026-12-17 |
| AA text-to-video 1,260 ±13 / 6,090 / 51-point gap / $4.80 per minute; Gemini Omni Flash 1.2 at 1,148; Veo 3.1 at 962 | [Artificial Analysis T2V leaderboard](https://artificialanalysis.ai/video/leaderboard/text-to-video) | independent board | T2 | pinned 2026-12-17 |
| AA image-to-video third place, 1,185 vs 1,186/1,186, overlapping intervals | [Artificial Analysis I2V leaderboard](https://artificialanalysis.ai/video/leaderboard/image-to-video) | independent board | T2 | pinned 2026-12-17 |
| "five of the six" tally, $4.80/min vs $8.45/min | Artificial Analysis announcement post (@ArtificialAnlys), read via mirror | firm's own post | T2 | posted 2026-12-16; mirror read 2026-12-17 |
| Higgsfield overall board: Black Swan #2 at 1,125 ±15 (12,779 votes), Happy Wan 1,157 ±7; criterion rows (camera 64/77, editing 63/70/68); code name still displayed | [Higgsfield Arena](https://higgsfield.ai/arena) | operator's board (operator sells the model) | T2 | pinned 2026-12-17, page dated "Updated Dec 17, 2026" |
| Higgsfield text-to-video sub-board 1,147 ±26, 70.9%, 3,472 votes | [CineD, Nino Leitner](https://www.cined.com/meta-muse-video-2-multi-shot-ai-video-with-sound-tops-text-to-video-rankings/) | documented secondary check | T2 | checked 2026-12-17 |
| Unverified partner claims ($0.04/sec, 15 free minutes, 100+ cuts) traced to paid content | Same CineD audit | primary-source trace | T2 | 2026-12-17 |
| Intelligence.AI 1,457 vs 1,412 | [Intelligence.AI video leaderboard](https://intelligence.ai/leaderboard/video/video) + VentureBeat | independent board (two captures) | T2 | fetched 2026-12-17 (board updated 10:09 UTC); freeze recheck 2026-12-17 |
| Arena rows and totals (1,045,286 / 2,851,126 votes; ±32, ±18) | [Arena text-to-video](https://arena.ai/leaderboard/video/text-to-video), [image-to-video](https://arena.ai/leaderboard/video/image-to-video) + VentureBeat | independent board (two captures) | T2 | fetched 2026-12-17 (board updated 10:09 UTC); freeze recheck 2026-12-17 |

Companion notebook line: pins, recomputations and dispositions for this article live in the run record (`02-evidence.md`), not in the prose above.

## What changes the judgment

The scores are genuine and the superlative is earned exactly where the headline points: three Arena boards, Intelligence.AI, and Artificial Analysis text-to-video. That last board carries a CI-separated 51-point lead at the lowest per-minute price of its top three. What I would not do is read "highest-scoring" as "best for my job". The same model is second on Higgsfield's overall board and tied-for-third on image-to-video; the boards that rank it lower are measuring the categories where your work might live. Budget-wise the entry price is the small number — $2.40 buys 30 seconds — and the revision pass is where the bill doubles, because your own footage is billed like generation. What would change this assessment is concrete: a re-rank on any of the eight live numbers, an official Google response that closes a 45-to-72-point gap, or a Meta price change at freeze recheck. Until then the default is the one the evidence forces: believe the text-to-video #1, pick your board by task, and price the edit pass before you promise anyone a number.
