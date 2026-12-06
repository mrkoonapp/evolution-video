# MRKOON Evolution 2024 → 2027 — documentary script (revision 4)

Story agent, 2026-12-04. Target length **4:32** (272 s; brief window 4:00–5:00). 16:9, 1920x1080, 30 fps, AAC audio.
Paths are relative to `/Users/husseinsalah/Desktop/work/MRKOON/evolution-video/`.

Conventions
- **Register:** documentary. Captions are short, present tense, max 9 words per line, 1–3 lines per beat. No paragraphs, no bullet boards, no money anywhere (no EGP / SAR / "M" figures / category revenue).
- **Numbers:** only the `label` strings of `data/numbers.json` (`rev4` block / ANALYSIS.md Revision-4 addendum). Prefix `~` (rounded) or `+` (floor). Cars footnote appears once (totals scene).
- **Tagging:** every caption / fact carries `[public]` or `[internal]` in its source cell, following `history/HISTORY.md`.
- **Sound:** only the beats marked **SOUND** play the clip's original audio (cue list → `video/audio-cues.json`). Everything else is silent (headroom for a later music bed). Cold open carries a synthesised noise bed only.
- **Quotes:** Arabic line + English subtitle. Timestamps are `src` seconds in the clip. Lines marked `[QUOTE TBD from <clip>]` wait on `screenshots/transcripts/*.txt` (whisper, approximate — the video agent must verify by listening before cutting).
- **Visual language** (from the new website, `video/assets/web-scroll/`): dark stage with MRKOON green accents, large rounded cards, light-leak / flash-cut on chapter changes, film grain + slight letterbox on all real footage, Ken Burns on every photo, typewriter / reveal captions.

Chapter map (target durations)

| # | Scene | In | Out | Length |
|---|---|---|---|---|
| 0 | Cold open — noise → black → mark → Shark Tank | 0:00 | 0:24 | 24 s |
| 1 | Then / Now — the definition pair | 0:24 | 0:34 | 10 s |
| 2 | 2024 — Launch & validate | 0:34 | 1:20 | 46 s |
| 3 | 2025 — Auctions & buyers | 1:20 | 1:56 | 36 s |
| 4 | 2026 — The app & the sellers | 1:56 | 3:02 | 66 s |
| 5 | Three years in — totals (no money) | 3:02 | 3:20 | 18 s |
| 6 | 2027 — From auction to scrap-management ERP | 3:20 | 4:06 | 46 s |
| 7 | Today — the new website + outro | 4:06 | 4:32 | 26 s |

---

## 0. Cold open (0:00–0:24)

### 0a. The market problem — phrases in noise (0:00–0:14)
Footage: pure dark stage (`#0b0f0e`-type near-black from the website palette), film grain, scan-line static that intensifies; from 0:09 add a very faint, slowly drifting `video/assets/img/cat-lot-scrap-blur.jpg` at ≤ 10 % opacity under the text. Audio: synthesised noise bed (ffmpeg `anoisesrc` brown noise, −30 dB → −12 dB rising over 14 s, with 3–4 short white-noise "ticks" on phrase pops), hard stop at 0:14.0.

Phrases pop in at random positions, each scaling up from 60 % → 115 % and blurring out; later phrases overlap earlier ones. Order, time-in, position (x,y as % of frame) and the source of each claim:

| # | In | Phrase (English, 2–6 words) | Pos | Source |
|---|---|---|---|---|
| 1 | 0:00.6 | Scrap piles up for months | 18, 30 | Youm7 Feb 2024 pitch: stock sitting in warehouses [public]; HISTORY.md rev-4 line 2 |
| 2 | 0:01.6 | Ten million tons, sitting still | 62, 62 | Youm7 Feb 2024 "10 million tons… sit stored in Egypt" [public] |
| 3 | 0:02.6 | Nobody knows the real price | 40, 48 | followict Jun 2024 (40k by phone vs 240k at auction) [public] |
| 4 | 0:03.5 | Same lot. Six times the price. | 70, 22 | followict Jun 2024 [public] |
| 5 | 0:04.4 | "It's not my core business." | 25, 70 | LinkedIn, Shalaby, Nov 2026 [public] |
| 6 | 0:05.2 | "And it's a big hassle." | 58, 38 | LinkedIn, Shalaby, Nov 2026 [public] |
| 7 | 0:06.0 | Who do you trust with the cash? | 45, 80 | HISTORY.md rev-4 line 7 (verified buyers, deposits, pay requests) [public/internal] |
| 8 | 0:06.8 | Deals happen through middlemen | 15, 50 | followict Jun 2024 [public] |
| 9 | 0:07.6 | Everything digitised. Except scrap. | 66, 72 | LinkedIn, Shalaby, Nov 2026 [public] |
| 10 | 0:08.4 | The hidden line in the P&L | 35, 25 | LinkedIn, Shalaby, Nov 2026 [public] |
| 11 | 0:09.2 | Approval has to come from abroad | 72, 50 | LinkedIn, Shalaby, Nov 2026 [public] |
| 12 | 0:10.0 | Paperwork, by hand | 22, 88 | REVISION4.md note 1 ("manual paperwork") [internal] |
| 13 | 0:10.8 | No data. No price. No buyer. | 50, 58 | synthesis of lines 3, 5, 7 above [public] |
| 14 | 0:11.6 | 180 factories. The same story. | 50, 42 | LinkedIn, Shalaby, Nov 2026 (180+ factories visited) [public] |

0:11.6–0:14.0: phrase 14 holds centre and grows to fill the frame while all others shake and blur; static peaks; cut.

### 0b. Black → mark (0:14–0:17)
0:14.0–0:15.0 hard black, silence. 0:15.0 `video/assets/img/logo-icon-green.png` fades in centre on black with a single light leak sweep; 0:16.2 wordmark `logo-wordmark-green.png` under it. No caption.

### 0c. We started from Shark Tank (0:17–0:24)
Footage: `screenshots/start.jpeg` (A Ventures × MRKOON signing wall, four people) — slow Ken Burns push-in from wide to the two centre faces, grain, letterbox. At 0:21 a small inset card slides in bottom-right with `screenshots/press/sharktank-02.jpg` (both founders on the CBC stage; keep ≤ 40 % frame width, grainy — low-res source) and `screenshots/press/sharktank-01.jpg` (deal handshake; centre crop) flips behind it at 0:22.5.

Captions (typewriter, lower-left):
- `We started from Shark Tank`
- `Feb 2024 · CBC Shark Tank Egypt`
- `Photo: Shark Tank Egypt / CBC` (6-pt credit, bottom-right, over the inset only)

Source: HISTORY.md Feb 2024 Shark Tank Egypt (Youm7) [public]; `screenshots/press/SOURCES.md`; REVISION4.md ("we started from mrkoon with sharktank").
Transition → scene 1: **flash cut** (2-frame white) into the Then/Now card.

---

## 1. Then / Now — the definition pair (0:24–0:34)
Footage: split stage. Left half: `screenshots/press/sharktank-02.jpg` desaturated, grain, Ken Burns; right half: frame `video/assets/web-scroll/f0040.jpg` (new website hero) at 30 % opacity, colour. A thin green line divides them; the line slides right as the second definition types in.

Captions (two mirrored cards, typewriter):
- Left, `2024 · THEN`
  - `An online auction intermediary`
  - `for scrap and surplus materials.`
- Right, `2027 · NOW →` (arrives 0:29)
  - `A full scrap-management ERP`
  - `for every seller and buyer.`
- Footer line (0:32): `This is how the first one became the second.`

Source: 2024 definition — Youm7 Feb 2024 pitch / Forbes ME Oct 2024 wording, HISTORY.md rev-4 "Earliest public definition" [public]; 2027 definition — BRIEF.md story, numbers.json `years.2027.positioning` [internal]. The pair returns in scene 6 (6e) and the outro.
Transition → 2024: the green divider line expands into a full-frame light leak; **year stamp "2024" punches in** over the leak.

---

## 2. 2024 — Launch & validate (0:34–1:20, 46 s)

Chapter line (held 2 s on the year stamp): `2024 · Launch & validate`
Business line: `A website, a first auction, and the market says yes.` (source: HISTORY.md Mar–Jun 2024, numbers.json 2024 [internal/public])
Technology line: `One Laravel API, a web marketplace and an admin dashboard — built from zero.` (source: numbers.json `engineering.per_year.2024.platforms`, HISTORY.md 17 Mar 2024 [internal])

### 2a. The office, the founder, the team (0:36–0:46) — **SOUND**
Footage: `screenshots/2024/videos/important-use-it.mp4` (848x480 landscape, founder speaking to the team under the "Together Everyone Achieves More" wall). Play with original audio, upscaled with grain + letterbox, gentle push-in. The user marked this clip important: give it the longest uninterrupted sound run of the chapter.
Clip window: src 0:00–0:10 (first 10 s; adjust to the sentence boundary from the transcript).
Quote (subtitle, Arabic + English): `[QUOTE TBD from 2024/videos/important-use-it.mp4]` — pick the one sentence about the team / the mission; max 2 subtitle lines.
Captions (lower-left, after the quote ends): `The office, 2024.` / `A team that was chosen, not hired.` (second line only if 2b is used; wording from the stage banner "Chosen not just hired" — REVISION4.md clip description [internal])
Source: REVISION4.md new footage list [internal].
Transition → 2b: whip-pan to the right.

### 2b. Chosen, not just hired (0:46–0:50)
Footage: `screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4` (portrait, A Ventures stage event, team walking on stage, "CHOSEN NOT JUST HIRED" screen). Portrait clip centred on a blurred copy of itself; src 0:08–0:12 (walk-on), silent (crowd noise optional at −18 dB if the transcript shows no speech).
Captions: `A Ventures brings the team on stage.` / `"Chosen, not just hired."`
Source: clip description in REVISION4.md; A Ventures = chairman/investor, HISTORY.md (Wamda, entarabi) [public].
Transition → 2c: hard cut on the beat.

### 2c. The first auction (0:50–1:02) — **SOUND**
Footage: `screenshots/2024/videos/first auction 2024.mp4` (107 s portrait; the team around the table running the FIRST auction: laptops, phone, hands up). Show as a large centred portrait with blurred fill; two cuts inside the clip: src 0:38–0:44 (laptops, concentration) → src 1:28–1:34 (hands up, excitement). Play audio on both windows.
Quote: `[QUOTE TBD from 2024/videos/first auction 2024.mp4]` — pick the shout / count-down / "sold" moment if present; otherwise the shortest line that says what they are watching.
Captions: `The first auction.` / `Laptops, one phone, everyone around a table.` (line 2 describes the frame — [internal] footage)
Source: REVISION4.md [internal]; HISTORY.md "first auction date unknown publicly; auction flows Aug–Sep 2024" [internal].
Transition → 2d: freeze last frame, desaturate, **push-in** to the laptop screen; **phone-screen match cut** to the 2024 website screenshot.

### 2d. What was built (1:02–1:08)
Footage: `screenshots/2024/website-home.png` (Arabic-first home, hero slider, "Trusted by" logos) inside a browser frame, slow pan; at 1:05 `screenshots/2024/admin-products.png` slides in behind it.
Captions: `Website · admin · API. Three products, from zero.` / `~2.2K commits. First commit: 17 March 2024.`
Source: numbers.json `engineering.per_year.2024.platforms_live` = 3, `.commits` ~2.2K; HISTORY.md 17 Mar 2024 [internal]. (Note from README: the ~2.2K sum includes the portal scaffold; keep "~2.2K" as labelled.)
Transition → 2e: screens shrink to a card; number wall reveals.

### 2e. Hero — the market said yes (1:08–1:16)
Footage: `screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.56.32.mp4` (team celebrating, arms up) src 0:06–0:12, silent, slowed to 70 %, blurred and dimmed behind a single large number.
Hero number: **~3.4K buyers** (count-up).
One sentence: `~3,400 buyers signed up before a single lot was sold.`
Secondary chips (small, one row): `~850 sellers` · `~450 products` · `~240 auctions run` · `~2.6K payouts handled`
Source: numbers.json rev4 / 2024 `buyers_registered` 3,437, `sellers_registered`, `products_listed`, `auctions_done`, `pay_requests` [internal]; sentence from ANALYSIS.md Revision-4 hero pick. Do not show 2024 "sold = 0".
Transition → 2f: cards fall away; light leak.

### 2f. Forbes (1:16–1:20)
Footage: `screenshots/press/forbes-30u30-01.jpg` (studio portrait, Ahmed Amir & Ahmed Mamdouh), Ken Burns push-in, grain.
Captions: `Forbes Middle East · 30 Under 30, 2024` / `Photo: Forbes Middle East` (credit).
Source: HISTORY.md Oct 2024 Forbes ME [public]; `screenshots/press/SOURCES.md`.
Transition → 2025: **clock wipe** (a sweeping second-hand, hinting at the auction countdown) reveals the "2025" stamp.

---

## 3. 2025 — Auctions & buyers (1:20–1:56, 36 s)

Chapter line: `2025 · Auctions & buyers`
Business line: `The auction starts paying: the first full year of sold lots.` (source: numbers.json 2025 `auctions_sold` ~160; ANALYSIS.md "first real sales year" [internal])
Technology line: `A mobile app in both stores, real-time bidding, payments and push notifications.` (source: HISTORY.md 16 Feb / 11 Sep 2025, build.js §6.4 via HISTORY.md [public/internal])

### 3a. The investor doubles down (1:22–1:27)
Footage: `screenshots/press/aventures-signing-02.png` (handshake, A Ventures folder) → cross-dissolve to `screenshots/press/aventures-signing-01.jpg` (signing table), both Ken Burns, grain.
Captions: `March 2025. A Ventures raises its stake.` / `"20x growth since our first investment."` / `— Sherif Ramadan, A Ventures`
Source: HISTORY.md 4–5 Mar 2025 Wamda / WAYA, quotable line 6 [public]; photos per SOURCES.md.
Transition → 3b: push-in on the folder; **glitch** cut to the admin screen.

### 3b. The engine room (1:27–1:33)
Footage: `screenshots/2025/admin-auctions.png` (auctions table: bids, highest price column cropped out — crop the right-hand price columns so no EGP figure is readable) in a browser frame; at 1:30 `screenshots/2025/admin-pay-requests.png` slides in (crop the totals strip; show the request list only).
Captions: `Every bid, every payout — tracked in one place.` / `~2.4K payouts handled this year.`
Source: numbers.json 2025 `pay_requests` ~2.4K [internal]; screenshots/INDEX.md 2025 admin. (QA: no EGP totals visible in the crop.)
Transition → 3c: hard cut.

### 3c. The first inspection (1:33–1:40) — **SOUND**
Footage: `screenshots/2025/videos/first inspection.mp4` (8.5 s landscape, laptop showing the inspection screen). Play full, src 0:00–0:08, with audio.
Quote: `[QUOTE TBD from 2025/videos/first inspection.mp4]` — if the clip has no clear sentence, keep ambient sound only and no subtitle.
Captions: `The first inspection.` / `A buyer checks the lot before the auction opens.`
Source: REVISION4.md footage list [internal]; inspection stage = HISTORY.md / numbers.json `auctions_in_inspection` concept [internal].
Transition → 3d: the laptop screen **slides down and becomes a phone** (screen-to-phone morph): the 2025 app arrives.

### 3d. The app arrives (1:40–1:48)
Footage: three real Android captures as phones on the dark stage — centre `video/assets/img/app-2025-bidding.jpg` (live bidding, 45 s countdown; mask the "58,000 EGP" bid ladder with a soft blur so no money reads), left `app-2025-home.jpg`, right `app-2025-product.jpg` (blur the price line). Phones rise from the bottom one by one.
Captions: `September 2025. MRKOON is in the stores.` / `Bidding moves into the pocket.`
Lower-third (small): `App Store v1.0 · 11 Sep 2025 · Google Play 5K+ downloads`
Source: HISTORY.md 10–11 Sep 2025 App Store; Google Play 5K+ [public]; INDEX.md real 2025 captures [internal].
Transition → 3e: phones dim; number wall.

### 3e. Hero — the tons (1:48–1:56)
Footage: `video/assets/img/cat-copper-blur.jpg` at 20 % under the number; faint animated tick-marks.
Hero number: **~14K tons** (count-up).
One sentence: `~14,000 tons found a buyer in 2025.`
Secondary chips: `~160 auctions sold` · `15 companies selling` · `≈ 2,100 cars off the road` · `~580 releases`
Source: numbers.json rev4 2025 `tons_egypt` 14,137 t; `auctions_sold`; `companies_egypt`; `co2_cars_equiv`; `engineering.per_year.2025.release_tags` [internal]; ANALYSIS.md Revision-4 hero pick.
Transition → 2026: **the phone slides in** — a single black phone rises from the bottom edge, fills the frame, and its screen becomes the 2026 entry.

---

## 4. 2026 — The app & the sellers (1:56–3:02, 66 s)

Chapter line: `2026 · The app & the sellers`
Business line: `Everything moves into the app; the sellers get a home of their own; Saudi Arabia goes live.` (source: BRIEF.md 2026; HISTORY.md early 2026 Saudi live, 8 Feb 2026 portal [public/internal])
Technology line: `Nine products on one API: app, portal, WhatsApp platform, audit, OCR, PDF.` (source: numbers.json `engineering.per_year.2026.platforms_live` = 9 [internal])

### 4a. Entry — from the web to the phone (1:56–2:06)
The emotional entry. Footage, in sequence:
- 1:56–1:59: the 2025 website `screenshots/2025/website-products.png` fills the frame, then **slides down behind a phone outline**; the 2024 laptop frame from 2c (freeze) flashes for 4 frames in the gap (memory flash).
- 1:59–2:03: inside the phone, `video/assets/img/app-2026-home.jpg` (Arabic home, "انقل خردتك مع مركون" truck banner). Camera pulls back: it is one of many — a **grid of twelve phones** fills the stage, each with a 2026 capture (`app-2026-home-live.jpg`, `app-2026-listing.jpg`, `app-2026-product.jpg`, `app-2026-live-12h.jpg`, the four `app-2026-journey-*.jpg`, repeated), screens flickering on one after another like lights across a city.
- 2:03–2:06: push into one phone showing `app-2026-journey-3-outbid.jpg` (outbid alert) — a hand-held wobble added.

Captions (typewriter, staggered):
- `The traders move from the web to the phone.`
- `Every bid. Every alert. Every payout. In the app.`
Source: BRIEF.md 2026 "moved all actions into the app" [internal]; INDEX.md 2026 real captures [internal].
Transition → 4b: hard cut on a notification "ping" (synth tick).

### 4b. Egypt (2:06–2:13)
Footage: `screenshots/2026/WhatsApp Image 2026-12-03 at 23.25.14.jpeg` (team at the Egypt Infrastructure Expo booth 3H59, ~20 people under the MRKOON sign) — Ken Burns from the sign down to the faces, grain, letterbox. At 2:10 `screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.04.jpeg` (three in the office, selfie) pops in as a polaroid, tilted.
Captions: `Egypt. 6,500+ companies in the network.` / `Egypt Infrastructure Expo, 2026.`
Source: numbers.json `public.egypt_network_companies` (LinkedIn, Nov 2026) [public]; photo descriptions REVISION4.md [internal].
Transition → 4c: polaroid flips; **light leak** warm → cool (night).

### 4c. Saudi Arabia (2:13–2:20)
Footage: `screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.25.jpeg` (night site, MRKOON Plus vest held up by a founder with field workers) — push-in on the vest logo, grain. Beside it, from 2:17, a phone with `app-2026-home-live.jpg` ("يحدث الآن" live card) slides in.
Captions: `Saudi Arabia. Live since early 2026.` / `1,500+ buyers in one year.` / `"Four times the size of the Egyptian market."`
Source: HISTORY.md early 2026 Saudi live; quotable line 11 (Sharikat Mubasher) [public]; numbers.json `public.saudi_buyers_one_year` [public]; MRKOON Plus = HISTORY.md Jul 2025 [internal].
Transition → 4d: **flash cut** to black + countdown tick; the live auction hero.

### 4d. Hero — the final 30 seconds (2:20–2:28)
Footage: `video/assets/img/app-2026-live-final30.jpg` (real screen: 00:00:27, anti-sniping notice) as one large phone; the countdown accent pulses 30 → 27 and holds; a vignette tightens with each tick. Mask the "200,000 E£" ladder and "+500" step with a soft blur (money rule); keep the timer and the Add Bid button sharp. Synth tick every second at −20 dB (no music).
Captions (one per 2 s, typewriter):
- `A live auction. The final thirty seconds.`
- `Every bid in the last minute adds time.`
- `Nobody can snipe it.`
Source: literal content of the real app capture (`screenshots/2026/app/WhatsApp Image 2026-12-03 at 12.32.26.jpeg`, anti-sniping notice) [internal]; README revision-3 hero description.
Transition → 4e: the phone tilts back and **lands as a laptop** on a desk: the Seller Portal.

### 4e. The sellers get a home (2:28–2:38)
Footage: `screenshots/2026/portal-dashboard.png` in a browser frame (crop the yearly-sales chart on the right; show KPIs for bids / inspections / pending only), then a cascade of `portal-add-product.png` → `portal-warehouses.png` → `portal-users-permissions.png` → `portal-inspections.png`, each sliding 0.6 s.
Captions: `February 2026. The Seller Portal.` / `Products, warehouses, team, inspections — the seller's own desk.` / `AI tags every photo. AI writes the description.`
Source: HISTORY.md 8 Feb 2026 portal (EN, ar-EG, ar-SA); Apr 2026 AI photo tagging / descriptions [internal]; INDEX.md 2026 portal captures (staging seller) [internal]. "Tags" is used qualitatively per ANALYSIS.md rev-4.
Transition → 4f: cascade collapses into a conference-stage aspect; hard cut.

### 4f. "Will you invest?" (2:38–2:50) — **SOUND**
Footage: `screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4` (83 s landscape, GreenShift Summit 2026 panel "Will you invest?"). One window of ~9 s with audio, src `[TBD from transcript — the strongest short answer by the MRKOON founder]`, fallback src 0:30–0:39; grain, letterbox, slight push-in on the speaking panelist.
Quote: `[QUOTE TBD from 2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4]`.
Captions (after the quote): `GreenShift Summit, Cairo · October 2026.` / `12 green scale-ups graduate. MRKOON is one of them.`
At 2:47 `screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.51.jpeg` (Green Shift Programme signing, GIZ / NSWMP, five people) cuts in as a still, Ken Burns, 3 s.
Source: HISTORY.md 27 Oct 2026 Wamda / Sharikat Mubasher [public]; photo description REVISION4.md [internal].
Transition → 4g: hard cut, hand-held.

### 4g. The sign on the wall (2:50–2:53) — **SOUND** (ambient)
Footage: `screenshots/2026/videos/WhatsApp Video 2026-12-03 at 23.38.25.mp4` (3 s portrait, team outside the MRKOON office sign) — full clip, ambient audio at −12 dB, portrait with blurred fill.
Caption: `Home.` (single word, centre-bottom)
Source: REVISION4.md footage list [internal].
Transition → 4h: the green sign glow blooms into the number wall.

### 4h. Hero — the tons, doubled companies (2:53–3:02)
Footage: `video/assets/img/cat-stainless-blur.jpg` at 20 %; the twelve-phone grid from 4a ghosted at 8 % behind.
Hero number: **~20K tons** (count-up).
One sentence: `~20,000 tons move through the app in 2026 — 35 companies selling, up from 15.`
Secondary chips: `~860 sellers · 2.3x` · `~3.8K buyers · +84%` · `~700 products · 2x` · `~3.7K payouts handled · +57%` · `61% of auctions sold, up from 44%` · `9 products live`
Source: numbers.json rev4 2026 `tons_egypt` 19,818 t; `companies_egypt` 35 vs 15; `growth.sellers_registered`, `growth.buyers_registered`, `growth.products_listed`, `growth.pay_requests`, `growth.auction_success_rate`; `engineering.per_year.2026.platforms_live` [internal]; ANALYSIS.md Revision-4 hero pick.
Transition → 5: the chips fly inward and stack; **year rail 2024·2025·2026 lights up** together.

---

## 5. Three years in — totals (3:02–3:20, 18 s)
No money. Footage: slow montage under the numbers at 25 % — `important-use-it.mp4` freeze (2024) → `first inspection.mp4` freeze (2025) → vest photo (2026), crossfading every 5 s, desaturated.

Beat A (3:02–3:11)
Hero number: **+43K tons** (count-up).
One sentence: `+43,000 tons of scrap found a new life.`
Chips: `+9.3K buyers` · `+2.1K sellers` · `+1.5K products listed` · `+8.7K payouts handled`
Source: numbers.json `cumulative.tons.total`, `buyers_registered`, `sellers_registered`, `products_listed`, `pay_requests` [internal].

Beat B (3:11–3:20)
Hero number: **≈ 5,500 cars** with a 100-car icon array (each icon ≈ 55 cars).
One sentence: `The CO₂ of ≈ 5,500 cars taken off the road for a year.`
Footnote (small, once): `+25K t CO₂ · 4.6 t CO₂ per car per year (US EPA)`
Engineering chip row: `+20K commits` · `+1.1K releases` · `3 → 4 → 9 products live`
Source: numbers.json `cumulative.co2.total_t`, `cars_equiv`, `engineering.cumulative` [internal]; `_meta.assumptions.co2_note`.
Transition → 2027: the car icons dissolve into particles that drift upward; a long **light leak** turns the stage from dark to a deep green; "2027 →" stamp.

---

## 6. 2027 — From auction to scrap-management ERP (3:20–4:06, 46 s)
Marked visually as ambition ("2027 →", never a forecast). **No numbers anywhere in this scene.** Longer, cinematic, slow.

Chapter line: `2027 → · From an auction to a scrap-management ERP`
Business line: `Not just where scrap is sold — where every seller runs the whole scrap flow.` (source: BRIEF.md 2027 story [internal])
Technology line: `One platform, every module connected: warehouses, weights, trucks, invoices, CO₂, analytics — AI in every step.` (source: README rev-3 2027 lanes / BRIEF.md [internal])

### 6a. What everyone knows (3:20–3:28)
Footage: the 2026 final-30 phone (`app-2026-live-final30.jpg`, blurred ladder) alone on the dark stage, small, slowly rotating; the auction timer ticks faintly.
Captions: `Everyone knows MRKOON as an auction.` / `That was the first step.`
Source: BRIEF.md 2027 ("everyone knows MRKOON as an auction system → …") [internal].
Transition → 6b: the phone screen cracks open like a door — light leak — into a wide dashboard.

### 6b. One button (3:28–3:36)
Footage: `screenshots/2026/admin-dashboard-home-new.png` (new admin home) in a wide browser frame, pushed back in 3D, slow dolly forward; KPI tiles blurred (no numbers readable); a single green button pulses in the centre.
Captions: `One button starts it.` / `The system finishes every step.`
Source: HISTORY.md quotable line 3 (LinkedIn, Shalaby, Nov 2026) [public].
Transition → 6c: the button bursts into module cards.

### 6c. The modules (3:36–3:50)
Footage: ten rounded cards orbit the centre (website card radius, green outlines), each with a portal / admin capture cropped inside: Listing (`portal-add-product.png`), Inspection (`portal-inspections.png`), Auction (`app-2026-live-12h.jpg`), Warehouses (`portal-warehouses.png`), Weights (`portal-transportations.png`, totals cropped), Trucks (`admin-truck-requests.png`), Payouts (`2025/admin-pay-requests.png`, totals cropped), Team (`portal-users-permissions.png`), CO₂ (`portal-transportations.png` CO₂ tile only), Reports (`portal-activity-log.png`). Cards light up one by one and link with thin green lines.
Captions (one per 3 s):
- `Listing. Inspection. Auction.`
- `Warehouses. Weights. Trucks. Payouts.`
- `Team. CO₂. Reports.`
- `Every module, one platform.`
Source: modules = existing portal/admin features (INDEX.md 2026) [internal] + README rev-3 2027 lane wording [internal]. No figures on any card.
Transition → 6d: cards flatten into a single pane; dolly out.

### 6d. Digitised, end to end (3:50–3:58)
Footage: `video/assets/web-scroll/f0180.jpg`–`f0260.jpg` (the "follow the journey of every ton" section of the new website) played at 50 %, inside the pane, desaturated except green.
Captions: `From the warehouse gate to the recycler's scale.` / `Every ton, digitised, end to end.`
Source: website section "تابع رحلة كل طن خردة" (INDEX.md website.mov description) [internal]; BRIEF.md "digitizing everything" [internal].
Transition → 6e: the pane dims; the definition pair returns.

### 6e. The mirror returns (3:58–4:06)
Footage: dark stage; left card from scene 1 reappears (grainy Shark Tank still), the green divider slides fully right and the right card takes the whole frame.
Captions:
- `2024 · An online auction intermediary for scrap and surplus.`
- `2027 → · A full scrap-management ERP for every seller and buyer.`
- `Ambitious. Still vague on purpose. Already being built.`
Source: scene 1 sources; BRIEF.md "ambitious but vague" [internal]; HISTORY.md Nov 2026 "End-to-End Scrap Management Platform" [public].
Transition → 7: **flash cut** to white; the white becomes the new website's light section.

---

## 7. Today — the new website + outro (4:06–4:32, 26 s)

### 7a. Go and see it (4:06–4:22)
Footage: `video/assets/web-scroll/f0030.jpg` → `f0455.jpg` (the new website scroll, 455 frames) played deterministically inside a browser frame at 1.25x (≈ 11 s), then the frame tilts and three phones (`app-2026-live-final30.jpg` blurred ladder, `app-2026-home.jpg`, `app-2026-product.jpg`) rise beside it for the last 4 s.
Captions (typewriter, staggered):
- `Today. A new website for companies and traders.`
- `Egypt · Saudi Arabia · Arabic and English.`
- `mrkoonapp.com`
Source: INDEX.md website.mov description (company / trader solutions, journey of every ton, 4-step auction, sustainability, news) [internal]; HISTORY.md languages EN / ar-EG / ar-SA [internal].
Transition → 7b: the browser and phones recede into the dark; the mark lands.

### 7b. Outro (4:22–4:32)
Footage: dark stage, `logo-wordmark-green.png`, faint grain, one last slow light leak. 4:30 fade to black.
Captions:
- `MRKOON`
- `Digitising scrap, end to end.`
- `mrkoonapp.com · Egypt · Saudi Arabia`
- Credit line (small, 4 s): `Photos: Shark Tank Egypt / CBC · Forbes Middle East · A Ventures`
Source: HISTORY.md Nov 2026 positioning [public]; SOURCES.md credit requirement.

---

## Audio cue list (draft for `video/audio-cues.json`)

| dstStart | clip | srcStart | duration | gainDb | note |
|---|---|---|---|---|---|
| 0:00.0 | synth noise bed (ffmpeg `anoisesrc`) | — | 14.0 | −30 → −12 | cold open only |
| 0:36.0 | `screenshots/2024/videos/important-use-it.mp4` | 0.0 | 10.0 | 0 | 2a — adjust to sentence boundary |
| 0:50.0 | `screenshots/2024/videos/first auction 2024.mp4` | 38.0 | 6.0 | 0 | 2c window 1 |
| 0:56.0 | `screenshots/2024/videos/first auction 2024.mp4` | 88.0 | 6.0 | 0 | 2c window 2 |
| 1:33.0 | `screenshots/2025/videos/first inspection.mp4` | 0.0 | 8.0 | −3 | 3c |
| 2:38.0 | `screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4` | TBD (fallback 30.0) | 9.0 | 0 | 4f |
| 2:50.0 | `screenshots/2026/videos/WhatsApp Video 2026-12-03 at 23.38.25.mp4` | 0.0 | 3.3 | −12 | 4g ambient |
| 2:20–2:28 | synth tick (1 Hz) | — | 8.0 | −20 | 4d countdown |

Clips not given a sound window but still on screen as snaps: `WhatsApp Video 2026-09-23 at 17.23.29.mp4` (2b), `WhatsApp Video 2026-09-23 at 17.56.32.mp4` (2e background), `WhatsApp Video 2026-09-23 at 18.00.17.mp4` (identical to `first auction 2024.mp4`; use either file). Every new photo under `screenshots/2026/` and `screenshots/start.jpeg` appears (0c, 4b, 4c, 4f).

## Team quotes — transcript picks

`[PENDING — fill from screenshots/transcripts/*.txt when the log reads ALL DONE]`

Status 2026-12-04 01:50: the transcripts had not arrived after a 20-minute wait (`transcribe.log` was still stuck on the whisper model download, `screenshots/transcripts/` empty), so the four `[QUOTE TBD …]` cells below and in beats 2a, 2c, 3c, 4f are placeholders. Picking rule for whoever fills them: one sentence, ≤ 2 subtitle lines, unambiguous, ideally the moment that matches the caption (2a: the team / the mission; 2c: the "sold" / count-down shout; 3c: ambient only if nothing clear; 4f: the founder's shortest answer to "Will you invest?"). The `src` seconds then replace the fallback windows in the audio cue list.

| Clip | src | Arabic (approx., whisper) | English subtitle | Used in |
|---|---|---|---|---|
| 2024/videos/important-use-it.mp4 | TBD | TBD | TBD | 2a |
| 2024/videos/first auction 2024.mp4 | TBD | TBD | TBD | 2c |
| 2025/videos/first inspection.mp4 | TBD | TBD | TBD | 3c |
| 2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4 | TBD | TBD | TBD | 4f |

Press / written quotes used as captions (no sound): scene 0 phrases 5–6 (LinkedIn), 3a "20x growth" (Wamda), 4c "four times the size" (Sharikat Mubasher), 6b "One button starts it" (LinkedIn) — all [public], HISTORY.md quotable lines 1, 3, 6, 11.

## Narration track (optional voice-over, one line per chapter; 12 lines)

1. (Cold open) Ten million tons of scrap sit still in Egypt, and nobody knows what they are worth.
2. (Shark Tank) In February 2024, two founders walked onto Shark Tank Egypt with an idea called Masafa.
3. (Then / Now) It started as an online auction for scrap and surplus; it is becoming the system that runs scrap end to end.
4. (2024) In 2024 we built the website, the dashboard and the API from zero, and ran the first auction around one table.
5. (2024 hero) Three thousand four hundred buyers signed up before a single lot was sold; the market said yes first.
6. (2025) In 2025 the auction started paying, the investor doubled down, and MRKOON arrived in the app stores.
7. (2025 hero) Fourteen thousand tons found a buyer that year.
8. (2026 entry) In 2026 the traders moved from the web to the phone, in Egypt and, for the first time, in Saudi Arabia.
9. (2026 sellers) The sellers got a portal of their own, and twenty thousand tons moved through the app.
10. (Totals) Three years in: forty-three thousand tons given a new life, the CO₂ of five and a half thousand cars.
11. (2027) Everyone knows MRKOON as an auction; from here it becomes a full scrap-management ERP, one button to start, every step finished.
12. (Today) The new website is live today, in Egypt and Saudi Arabia: mrkoonapp.com.

Sources for the VO: lines 1, 2 Youm7 [public]; 3 HISTORY.md rev-4 definitions + BRIEF.md; 4 HISTORY.md 17 Mar 2024 + footage; 5, 7, 9, 10 numbers.json rev4; 6 HISTORY.md Mar / Sep 2025; 8 HISTORY.md early 2026; 11 BRIEF.md + LinkedIn line 3; 12 INDEX.md website.mov.
