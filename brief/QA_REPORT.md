# QA report — MRKOON_Evolution_2024-2027.mp4

Reviewed 2026-12-03 by the collector/QA agent. Method: frames extracted with ffmpeg from the rendered master at the end of every number count-up, at every scene beat, plus a 4-second contact sheet of the whole film (56 tiles); each frame viewed at 960 px wide and compared against `data/numbers.json` (`label` fields), the "do not show" list in `data/ANALYSIS.md`, and `video/scenes.js`.

Master checked: `video/MRKOON_Evolution_2024-2027.mp4` — 1920x1080, 30 fps, H.264 yuv420p, silent, 224.4 s (3:44.4). Final re-rendered master after the fixes below: 63,780,861 bytes; frames at 0:42, 1:31 and 2:41 re-extracted from it and confirmed ("+126M EGP", "+154M EGP", caption clear of the admin frame).

## Verdict: FIXED (two defects fixed and re-rendered; one minor note left as-is)

| # | Timestamp | Check | Result | Action |
|---|---|---|---|---|
| 1 | 1:31–1:35 | 2025 wall, "traded in Egypt" | **+130M EGP** shown; `numbers.json` label is **+126M EGP** (scenes.js counted up to `approx` = 130,000,000 instead of the label value) | Fixed: `scenes.js` now counts to `floor(exact / 1e6)` = 126M. Re-rendered. |
| 2 | 2:38–2:43 | 2026 wall, "traded in Egypt" | **+150M EGP** shown; label is **+154M EGP** (same cause) | Fixed the same way (154M). Re-rendered. |
| 3 | 0:39–0:45 | 2024 chapter, admin screenshot | Caption "Listings, auctions and clients managed by hand…" (y 996) overlapped the bottom edge of the admin-dashboard browser frame (ended at y 1020); readable but messy | Fixed: admin frame moved up 40 px (y 460 → 420, label 436 → 396), caption moved to y 1000, now fully clear of the frame. Re-rendered. |
| 4 | 2:09.4–2:10.2 | Transition app-beat → buyer journey | ~0.8 s where only the year chip and corner logo are on screen (app beat fades out at 2:09.4, journey eyebrow fades in from 2:09.8) | Below the 2 s threshold; left as-is (deliberate beat break). Can be tightened by lowering `JS` in scenes.js by 400 ms if wanted. |

### (a) Every number at rest vs `numbers.json` label

| Timestamp | On screen | numbers.json label | Match |
|---|---|---|---|
| 0:14 | 180+ factories and large companies visited in three years | `public.factories_visited` "180+ factories visited in 3 years" | yes |
| 0:49 | ~3.4K buyers · ~850 sellers · ~450 products · ~240 auctions run | 2024 buyers/sellers/products/auctions_done | yes |
| 0:59 | ~63M EGP · ~7.1K t · 3 products live · ~2.2K commits | 2024 sales (half rule) / tons / platforms_live / commits | yes |
| 1:31 | ~360 auctions run · ~160 auctions sold (44%) · **+126M EGP** · ~14K t (≈ 2,100 cars) | 2025 auctions_done / auctions_sold / sales / tons / co2_cars_equiv | yes (after fix #1) |
| 1:38 | Cartoon ~93M · Metal ~16M · Plastic ~9.9M EGP | 2025 top_categories | yes |
| 1:53 | +2.2M SAR traded · ~120 Saudi listings · 1,500+ Saudi buyers in one year | cumulative.saudi_all_years, 2026 products_saudi, public.saudi_buyers_one_year | yes |
| 1:58 | Highest bid 200,000 EGP · +500 step (chip) | matches the screenshot `app-2026-live-final30.jpg` (not a KPI) | yes |
| 2:37 | ~3.8K buyers (+84%) · ~860 sellers (2.3x) · ~700 products (2x) · 35 selling companies (2.3x) | 2026 + growth labels | yes |
| 2:41 | **+154M EGP** (+22%) · ~20K t (+40%) · 61% sold (from 44%) · ~11K commits · 9 products live | 2026 + growth + engineering | yes (after fix #2) |
| 2:42 | "More than 6,500 scrap buyers" (GreenShift quote) | HISTORY.md public quote | yes |
| 2:51–2:57 | +340M EGP (+2.2M SAR) · +43K t (~41K / ~2.5K) · ≈ 5.5K cars (+25K t CO₂, 4.6 t/car) · +9.3K buyers (+2.1K sellers) · 6.5K+ companies (1,500+ Saudi buyers) · +20K commits · 1.1K releases · 3→4→9 | cumulative.* + public.* | yes |

### (b) "Do not show" list — none present
2024 auctions sold = 0: absent. 2024 top categories: absent. Made transactions: absent. 2025 vs 2024 registration drop: absent (2025 wall shows auction/sales metrics only). 2026 auctions sold 133 vs 158: absent (61 % vs 44 % used instead). +100 % 2024→2025 artefact: absent. 2024 release tags = 0: absent. Exact EGP decimals / currency conversion: absent (EGP and SAR always shown separately).

### (c) Overflow, clipping, empty frames, broken images, phone aspect
- No clipped or overflowing text found in any frame (checked all headings, chips, milestone cards, six-card cumulative grid, 2027 module labels incl. "Warehouses & weights" and "Logistics & trucks" which wrap to two lines correctly).
- Empty-looking stretches: only #4 above (0.8 s). The 2027 orbit (3:05–3:30) shows the hub plus all 10 modules from ~3:14 onward (modules appear one per 0.9 s from 3:06); verified at 3:09, 3:16, 3:24, 3:28.
- Broken images: none; all 32 screenshots/phones render. The 2024 website frame shows today's production listings in the 2024 UI (known caveat, see README).
- Phone frames: aspect 0.46 (9:19.5) in every beat; screenshots fill the frame with `object-fit: cover`, top-anchored; no letterboxing or stretching observed.
- Fonts: Inter loaded (no fallback glyphs seen); Arabic UI text inside screenshots is image content and renders as captured.

### (d) 2026 hero beat — "the final 30 seconds"
Present at 1:56.2–2:03.4 (7.2 s): large phone with the real "00:00:27 / anti-sniping notice / 200,000 E£ ladder" screen, headline "Live auction — the final 30 seconds.", big 00:00:30 → 27 countdown with red pulsing seconds and pulse ring around the phone, explanatory line and bid chip. Prominent and the longest single beat in the 2026 chapter.

### (e) 2027 contains no concrete numbers
Confirmed. 2:59–3:35 shows only the year, positioning lines, the 10-module orbit and three statements. The "3x / 2x" multiples from numbers.json are not on screen.

## Credentials / tokens scan
`grep -rniE "token|Bearer|password|eyJ"` over every text file in `evolution-video/` (md, js, json, html, log, txt): the only hits are two descriptive sentences in `screenshots/INDEX.md` ("the 2024 build expected a token in the login response…", "real login (phone + password + OTP)"). No token values, bearer strings, JWTs or passwords exist anywhere. `screenshots/shoot.js` and `mock-home-v2-2024.json` are clean. Nothing was redacted. Note: `INDEX.md` lists the two staging phone numbers used to log in (admin / seller test accounts); these are staging test identities, not secrets, and were left in place.

## Cleanup
- `video/frames/` (full-res frame dump, ~6,700 JPEGs) did not exist at QA time (already removed by the video agent); the re-render recreated it and it was removed again after the final encode. `evolution-video/` is now 159 MB in total.
- `video/stills/` (QA verification stills) removed.
- `video/preview.mp4` (960x540, 15 fps, 11 MB) kept.

---

# Revision 2 — re-QA of the revised master (2026-12-03, afternoon)

The video was rebuilt after user feedback (visual walls with charts / gauges / icon rows, year progress rail, "What changed" sentence cards, a 2024/2025/2026 comparison beat, cumulative climax with EGP-per-year chart and car array, nine lower-thirds bottom-anchored above the rail). Same QA method as above: 48 targeted frames at the rest-point of every count-up and every beat, plus a 4-second contact sheet (64 tiles), compared against `data/numbers.json` labels, the do-not-show list and `video/scenes.js` (timeline: open 0–12 | problem 11.2–30.2 | y2024 29.4–69.4 | y2025 68.6–112.6 | y2026 111.8–175.8 | compare 175.0–189.0 | total 188.2–212.2 | y2027 211.4–243.4 | outro 242.6–252.6).

Master checked: 1920x1080, 30 fps, H.264, silent, **252.6 s (4:12.6)**, 74,537,703 bytes before the fixes below; **final re-rendered master after the fixes: 74,546,959 bytes**, frames at 3:05, 3:19.5 and 1:41 re-extracted from it and confirmed.

## Verdict: FIXED (two layout defects fixed and re-rendered; numbers all correct; two sub-second beat breaks noted)

| # | Timestamp | Check | Result | Action |
|---|---|---|---|---|
| R2-1 | 3:03–3:09 | Compare scene footer | "Same mission, three generations…" sentence (y 992) rendered on top of the year rail (y 1018–1054): the rail's 2024/2025/2026 labels cut through the text | **Fixed**: columns shortened 760 → 700 px (they end at y 920) and the footer moved to y 944; verified clear of the rail in a still at 3:05. Re-rendered. |
| R2-2 | 3:17–3:22 | Cumulative small cards | Two rows of cards placed on a 178 px pitch while the cards are ~184 px tall; the lower row overlapped the bottom border of the upper row ("+43K t" / "+9.3K" cards) | **Fixed**: row pitch 178 → 196 px (lower row now ends at y 990, still above the rail). Verified at 3:19.5. Re-rendered. |
| R2-3 | 2:41.8–2:42.3 | Beat break admin → 2026 wall A | ~0.5 s with only chip/rail while the admin frame fades out and the ~860 hero counts in | Below threshold, left as-is |
| R2-4 | 3:21.6–3:22.6 | Beat break climax phase 1 → cars | ~1 s with only the "What MRKOON has moved so far" header on screen (phase-1 elements out at 3:21.8, cars eyebrow in from 3:22.1) | Below the 2 s threshold, left as-is (it reads as a deliberate breath before the CO₂ beat) |

### (a) Every number at rest vs `numbers.json` label — revision 2

| Timestamp | On screen | numbers.json | Match |
|---|---|---|---|
| 0:14 | 180+ factories … visited in three years | `public.factories_visited` | yes |
| 0:49 | lower-third "~3.4K buyers and ~850 sellers had registered" | 2024 buyers/sellers | yes |
| 0:54 | hero ~3.4K buyers; cards ~850 sellers · ~450 products · ~240 auctions run; icon rows ~3.4K / ~850 / ~450 / ~240 (34 / 9 / 9 / 5 icons at 100 / 100 / 50 / 50 each) | 2024 buyers / sellers / products / auctions_done | yes (count-up still at ~848/~448/~236 at 0:54.0, settled by 0:55) |
| 1:02 | hero ~63M EGP (sub "2024 · first year of sales"); cards ~7.1K t · 3 products live · ~2.2K commits; chart bar ~63M with 2025/2026 ghosted "—" | 2024 sales (half rule) / tons / platforms_live / commits | yes |
| 1:39 | hero +126M EGP (sub "15 selling companies"); cards ~360 auctions run · ~160 sold "44% of auctions run" · ~14K t "≈ 2,100 cars"; chart ~63M → +126M | 2025 sales / companies / auctions_done / auctions_sold / rate / tons / cars | yes (~159 at 1:38.5, ~160 at 1:41) |
| 1:45 | Cartoon ~93M · Metal ~16M · Plastic ~9.9M EGP; 44% ring; "In 2026 that climbs to 61%" | 2025 top_categories; growth.auction_success_rate | yes |
| 2:06 | +2.2M SAR · ~120 Saudi listings · 1,500+ Saudi buyers | saudi_all_years, 2026 products_saudi, public | yes |
| 2:12–2:17 | 00:00:30 → 27 countdown; Highest bid 200,000 EGP · +500 step | screenshot content | yes |
| 2:40 | 9 products live; lower-third "more than 6,500 scrap buyers" | engineering 2026 platforms_live; public quote | yes |
| 2:45 | hero ~860 sellers "2.3x vs 2025"; cards ~3.8K buyers "+84%" · ~700 products "2x · Egypt + Saudi" · 35 selling companies "2.3x"; icon panel ~370 (37 dimmed) → ~860 (86) | 2026 sellers / buyers / products / companies + growth labels; 2025 sellers | yes |
| 2:51 | hero +154M EGP "+22% vs 2025 · 35 selling companies"; cards ~20K t "+40%" · 61% "up from 44%" · ~11K commits "9 products live"; chart ~63M / +126M / +154M; 61% ring over a 44% ring | 2026 sales / tons / rate / commits + growth | yes |
| 3:05 | compare columns: ~63M · ~7.1K t · ~8 / +126M · ~14K t · 15 / +154M · ~20K t · 35 | years.*.sales_egypt_egp / tons_egypt / companies_egypt | yes (2024 companies 7.5 → "~8" as in the label) |
| 3:19 | +340M EGP (+ 2.2M SAR); +43K t (~41K · ~2.5K); +9.3K buyers (+2.1K sellers); 6.5K+ companies (1,500+ Saudi buyers); +20K commits · 1.1K releases · 3 → 4 → 9 | cumulative.*, public.*, engineering.cumulative | yes (+328M at 3:17.8 mid-count, +340M from 3:18.5) |
| 3:26 | ≈ 5.5K cars off the road · +25K t CO₂ · "Each car ≈ 55 cars · 4.6 t CO₂ per passenger car per year (US EPA)"; 100 car icons | cumulative.co2.cars_equiv (5,543), total_t (25,498) | yes (5,500 / 100 = 55) |

### (b) Do-not-show list — none present
2024 sold = 0 / 2024 top categories / made transactions / 2024→2025 +100 % / 2024 release tags / currency conversion / exact decimals: all absent. The 2025 vs 2024 registration drop is not stated anywhere; the only 2025 registration figure on screen is "~370 sellers 2025" as the dimmed baseline of the 2025 → 2026 panel at 2:45 (it is the `years.2025.sellers_registered` label). The 2026 sold count (133) is not shown; 61 % is used. Noted in README caveats.

### (c) Overflow, clipping, empty frames, images, phone aspect
- Lower-thirds (9): all bottom-anchored at y ≤ 980, clear of the rail (1018–1054); longest one ("What used to be a phone call…", 1:21) wraps to two lines inside its box without clipping. Checked at 0:46, 0:50, 1:21, 1:25, 2:31, 2:36, 2:40, 3:50, 3:55.
- "What changed" sentence cards (0:34, 1:13, 1:56): three sentences each, no overflow; 2026's second sentence wraps to two lines within the 1600 px column.
- Walls: hero numbers up to 220 px ("+154M EGP" is the widest, ends at x ≈ 965, clear of the panel at x 1060); card subs wrap to two lines where needed ("2x vs 2025 · Egypt + Saudi"); panels 764x770 fit above the rail. Bar-chart value labels never collide with the panel title.
- Compare scene: thumbnails 2024 / 2026 fill their frames; the 2025 phone thumbnail is a cropped 62 %-width portrait (deliberate, top of the live-bidding screen). Footer fixed (R2-1).
- Climax: fixed (R2-2); the chart's 2026 column marker dot sits below the axis label without overlap.
- 2027: no numbers; orbit shows all 10 modules from 3:47; the two lower-thirds (max-width 640) sit over the lower-left quadrant and overlap only the dashed orbit ring, not any module card, at 3:48 and 3:53 (checked frames at 230 s and 235 s). Statements 3:57–4:03 render fully.
- Images: all 33 assets plus 7 blurred backgrounds load (`__ready` preloads them); no broken images. Phone frames keep the 0.46 aspect everywhere, including the four 280 px journey phones.
- Rail: lights the active chapter, fills within it; "all" state in compare/total; hidden in open, problem and outro.
- Empty stretches ≥ 2 s: none. Sub-second breaks at R2-3 and R2-4 only.

### (d) 2026 hero beat
Present at 2:10.2–2:17.4 (7.2 s), unchanged from revision 1: large phone with the real 00:00:27 screen, "Live auction — the final 30 seconds.", 00:00:30 → 27 pulsing countdown, pulse ring, anti-sniping line, bid chip.

### (e) 2027 contains no concrete numbers
Confirmed at 3:32–4:03 (frames at 217, 223, 230, 235, 240.5 s): year, two sentences, module orbit, two lower-thirds ("Not a forecast with a number on it — a direction"), three statements. The "3x / 2x" multiples from numbers.json remain unused.

## Credentials / cleanup (revision 2)
Grep for `token|Bearer|password|eyJ` re-run over `evolution-video/`: unchanged — only the two descriptive sentences in `screenshots/INDEX.md`; nothing redacted. `video/frames/` (recreated by the revision-2 render, ~7,600 JPEGs) and `video/stills/` removed after the final encode; `preview.mp4` (13 MB, revision 2) kept.

---

# Revision 3 — re-QA of the third master (2026-12-03, evening)

Changes under test: a "Where the product stands today" beat in the 2026 chapter (the new website scroll recording played as a 455-frame sequence inside a browser frame, the new admin home screenshot with three phones, a "Today: one website, one app…" lower-third); two-lane Business / Technology "What changed" cards for 2024, 2025, 2026 and 2027; Business / Technology rows in the comparison beat; one technology lower-third per chapter. Same QA method: 44 targeted frames at every count-up rest point and beat, five samples across the website beat with hashes, a 30-frame duplicate check inside the website beat, a 4-second contact sheet (70 tiles), credential re-scan. Timeline: open 0–12 | problem 11.2–30.2 | y2024 29.4–70.4 | y2025 69.6–114.6 | y2026 113.8–193.8 | compare 193.0–207.0 | total 206.2–230.2 | y2027 229.4–267.4 | outro 266.6–276.6.

Master checked: 1920x1080, 30 fps, H.264, silent, **276.6 s (4:36.6)**, 85,981,802 bytes before the fixes below; **final re-rendered master after the fixes: 85,955,282 bytes**, frames at 2:23.5, 2:49 and 3:23 re-extracted from it and confirmed.

## Verdict: FIXED (two layout defects fixed and re-rendered; all numbers correct; one wording nit left for the owner)

| # | Timestamp | Check | Result | Action |
|---|---|---|---|---|
| R3-1 | 3:20–3:27 | Compare beat, new Technology rows | The second tech row ("products live 3 / 4 / 9", top 686 inside a 700 px column) rendered below the column box and on top of the footer sentence "Same mission, three generations…" | **Fixed**: tech rows re-pitched (622 / 672), column height 700 → 730 (box ends y 950), footer moved to y 962 (still above the rail at 1018). Verified in a still at 3:23. Re-rendered. |
| R3-2 | 2:23.2–2:23.8 | App-first beat, new tech lower-third | The paragraph "In 2024 we did these steps for our clients…" had been cut to a 0.6 s flash (2:23.2–2:23.8) to make room for the lower-third, and its fade-out overlapped the lower-third's fade-in, so the two texts rendered on top of each other at y 850–950 | **Fixed**: paragraph retired (its message is restated by the compare headline at 3:13); the lower-third "Portal, OCR, WhatsApp, PDF, audit, calls — 9 products on one API." now runs 2:22.8–2:25.6 (2.8 s). Verified in a still at 2:23.5. Re-rendered. |
| R3-3 | 0:36–0:41 | 2024 Technology lane wording | "~2.2K commits across three repos" — the 2,239 figure in `numbers.json` sums four repos (backend 1,112 + admin 351 + frontend 354 + the portal scaffold 422); the three product repos alone are ~1.8K | Not changed (copy decision for the owner): either read "~2.2K commits in the first year" or "~1.8K commits across three repos". Noted in README caveats. |
| R3-4 | 2:45–2:54 | Website recording | The source recording includes the mouse pointer (small arrow visible near the bottom-centre of the page while scrolling) | Cosmetic, inherent to the .mov; left as-is. |
| R3-5 | 2:25.6–2:26.4, 2:54.0–2:54.6, 3:40.0–3:41.0 | Beat breaks | Sub-second breaks between app-first → journey, website → admin-today, climax phase 1 → cars (header only) | Below the 2 s threshold, left as-is. |

### (a) Every number at rest vs `numbers.json` label — revision 3 (new items in bold)

| Timestamp | On screen | numbers.json | Match |
|---|---|---|---|
| 0:14 | 180+ factories … visited in three years | `public.factories_visited` | yes |
| **0:38** | Business lane: ~3.4K buyers, ~850 sellers, ~63M EGP in year one; Technology lane: ~2.2K commits, first commit March 2024 | 2024 buyers / sellers / sales (half rule); `engineering.per_year.2024.commits`, `per_repo.*.first_commit` 2024-03-17 | yes (see R3-3 on "three repos") |
| **0:44** | lower-third "One Laravel API, a web marketplace and an admin dashboard — ~2.2K commits" | `engineering.per_year.2024` | yes |
| 0:50 | lower-third "~3.4K buyers and ~850 sellers had registered" | 2024 buyers / sellers | yes |
| 0:55 | hero ~3.4K; cards ~850 · ~450 · ~240; icon rows 34 / 9 / 9 / 5 | 2024 | yes |
| 1:03 | hero ~63M EGP; cards ~7.1K t · 3 products live · ~2.2K commits; chart 2024 bar | 2024 sales / tons / platforms_live / commits | yes |
| **1:19** | Business lane: +126M EGP, 15 selling companies, ~160 auctions sold, stake 20% → 28%; Technology lane: app in both stores Sep 2025, ~580 releases, ~6.7K commits | 2025 sales / companies / auctions_sold; `engineering.per_year.2025.release_tags` (575) / `.commits` (6,730); HISTORY (A Ventures, App Store) | yes |
| 1:41 | hero +126M EGP (15 selling companies); cards ~360 · ~160 (44%) · ~14K t (≈ 2,100 cars); chart 2024 → 2025 | 2025 | yes |
| 1:47 | Cartoon ~93M · Metal ~16M · Plastic ~9.9M EGP; 44% ring; "climbs to 61%" | 2025 top_categories; growth.auction_success_rate | yes |
| **2:03** | Business lane: 35 selling companies · +154M EGP · ~20K tons; Technology lane: 9 live products, ~11K commits, ~540 releases | 2026 companies / sales / tons; `engineering.per_year.2026.platforms_live` (9) / `.commits` (11,012) / `.release_tags` (537) | yes |
| 2:08 | +2.2M SAR · ~120 Saudi listings · 1,500+ Saudi buyers | saudi_all_years; 2026 products_saudi; public | yes |
| 2:14–2:20 | 00:00:30 → 27; Highest bid 200,000 EGP · +500 step | screenshot content | yes |
| **2:24** | lower-third "Portal, OCR, WhatsApp, PDF, audit, calls — 9 products on one API." | `engineering.per_year.2026.platforms_live` | yes |
| 2:43 | 9 products live chip; GreenShift lower-third "more than 6,500 scrap buyers" | engineering 2026; public quote | yes |
| **2:49** | chip "Egypt · Saudi Arabia · 3 languages" | HISTORY: portal/website in EN, ar-EG, ar-SA | yes (no KPI) |
| **2:57** | lower-third "Today: one website, one app, one portal, one dashboard — all live in Egypt and Saudi Arabia." | editorial, no figure | — |
| 3:04 | hero ~860 (2.3x); cards ~3.8K (+84%) · ~700 (2x) · 35 (2.3x); icon panel ~370 → ~860 | 2026 + growth | yes |
| 3:10 | hero +154M EGP (+22%, 35 companies); cards ~20K t (+40%) · 61% (from 44%) · ~11K commits (9 products live); chart 2024 → 2026; 61% ring | 2026 + growth | yes |
| **3:23** | compare columns — Business: ~63M / ~8, +126M / 15, +154M / 35; Technology: ~2.2K / 3, ~6.7K / 4, ~11K / 9 (commits / products live) | years.*.sales_egypt_egp / companies_egypt; `engineering.per_year.*.commits` / `.platforms_live` | yes (after R3-1) |
| 3:37 | +340M EGP (+ 2.2M SAR); +43K t; +9.3K buyers (+2.1K sellers); 6.5K+ companies (1,500+ Saudi); +20K commits · 1.1K releases · 3 → 4 → 9 | cumulative.*, public.*, engineering.cumulative | yes |
| 3:45 | ≈ 5.5K cars · +25K t CO₂ · "Each car ≈ 55 cars · 4.6 t CO₂ …" ; 100 car icons | cumulative.co2 | yes |

### (b) Do-not-show list — none present
Unchanged from revision 2. The new Technology lanes say "Release tagging begins" for 2025 and never state "0 releases" for 2024. No registration drop, no made-transactions, no exact decimals, no currency conversion.

### (c) Overflow, clipping, empty frames, images, phone aspect, rail
- Two-lane cards (0:34, 1:14, 1:58, 3:56): both lanes (830 px, y 270–770) fit all text; the longest line (2026 Technology, six products) wraps to two lines inside the lane; 2027 lanes carry no numbers.
- Lower-thirds (now 12): all bottom-anchored at y ≤ 980, clear of the rail (y 1018–1054); checked at 0:44, 0:47, 0:51, 1:23, 1:28, 2:24 (after R3-2), 2:33, 2:38, 2:43, 2:57, 4:14, 4:19. None collides with a lane, card, chip or module (the 2027 ones overlap only the dashed orbit ring).
- Website beat 2:45–2:54: frames sampled at 2:45.5, 2:47, 2:49, 2:51, 2:53.5 are all distinct (MD5s differ), fully decoded (no half-loaded or black frames), scroll advances monotonically at 1.25x; a 30-frame window at 2:48 contains no duplicated frames; source sequence f0001–f0455 is uniform 1200x768 and the browser frame shows it edge to edge. Pointer visible (R3-4).
- Admin-today beat 2:54–3:01: new admin home renders with a slow pan; three phones keep the 0.46 aspect; eyebrow "One API, every surface" and the lower-third do not collide.
- Compare beat: fixed (R3-1); Business / Technology section labels and the teal arrows render; thumbnails fill.
- No empty stretch ≥ 2 s (contact sheet 0:00–4:37); sub-second breaks listed in R3-5.
- All assets load (33 images + 7 blurred backgrounds + 455 web frames + `2026-admin-home-new.jpg`); the `__frameReady` decode hook keeps the web frames synchronous for the renderer.

### (d) 2026 hero beat — present at 2:13.2–2:20.4 (7.2 s), unchanged.

### (e) 2027 contains no concrete numbers
Confirmed at 3:50–4:27 (frames at 233, 241, 250, 255, 259, 264.5 s): year, two sentences, Business / Technology lanes (no figures; "CO₂" is a formula, not a number), module orbit, two lower-thirds, three statements.

## Credentials / cleanup (revision 3)
Grep for `token|Bearer|password|eyJ` over `evolution-video/` (md, js, json, html, log, txt): only the two descriptive sentences in `screenshots/INDEX.md` and this report's own section headings; nothing redacted. `video/frames/` and `video/stills/` removed after the final encode; `preview.mp4` kept. The 19 MB `video/assets/web-scroll/` frame sequence and the 56 MB source `screenshots/2026/app/website.mov` are kept (needed for re-renders / re-extraction).

---

# Revision 4 — documentary cut with audio (2026-12-04)

Scope: the rebuilt piece per `brief/REVISION4.md` / `brief/SCRIPT.md` (cold-open noise, clips with original speech, Arabic+English subtitles, no money, website at the end). Method: 2-second contact sheet of the whole film (136 tiles), 80 beat-start stills at 960 px from the scene/beat times in SCRIPT.md, a tile of all 14 money-masked `-m.jpg` assets and of every unmasked screenshot the cut uses, ffmpeg `astats` / `silencedetect` on the AAC track, transcript cross-check of every subtitle window, and `grep -nEi 'EGP|SAR|جنيه|ريال|[0-9]+(\.[0-9]+)?M\b|trade value' video/scenes.js video/index.html` (no hits).

Master checked: 1920x1080, 30 fps, H.264 + AAC 48 kHz stereo, **271.0 s (4:31.0)**, 268,089,906 bytes (video agent's render); **final master after the fixes: 266831628 bytes, sharing copy 127651815 bytes**. Timeline: open 0–24 | then/now 24–34 | 2024 34–82.5 | 2025 81.6–117.6 | 2026 116.4–182.4 | totals 181.6–199.6 | 2027 199–245 | today 245–271.

## Verdict: FIXED (two money leaks inside screenshots masked, re-rendered and re-muxed; everything else passes; two notes for the video agent)

| # | Timestamp | Check | Result | Action |
|---|---|---|---|---|
| R4-1 | 1:43–1:51 (2025 "the app arrives", left phone) | Money inside a screenshot | The asset named `app-2025-product.jpg` is in fact the 2025 home screen and shows a promo banner "عرض الألف بدأ … مبروك 1000 جنيه" — "1000 جنيه" was readable on the 300 px phone | **Fixed**: `assets/img/app-2025-product-m.jpg` created (promo box blurred), `scenes.js` 3d left phone points to it. Re-rendered. |
| R4-2 | 3:49–3:57 (2027 "journey" pane, frames f0180–f0260) and 4:07–4:10 (final website scroll) | Money inside the website recording | The new website's dashboard mock carries "8,016,500 جنيه مصري / 2,135,000 جنيه مصري" and tile prices "98,000 ج.م / 20,000 ج.م" (f0080–f0196); the "4 steps" demo phones carry a "200 ج.م" deposit bar (f0178–f0262) and an "أعلى مزايدة 20,000,000 ج.م" chip (f0212–f0295); readable in the final scroll (colour) and faintly in the greyscale pane | **Fixed**: three moving band blurs applied to the frame sequence (`scratchpad/qa-collector/band3.sh`; originals kept in `video/assets/web-scroll-orig/`): (i) the dashboard-mock rows, f0080–f0196, 900 px wide, centre 2·(215 − 4.7·(f − 120)) + 87 ± 178 px; (ii) the "200 ج.م" deposit bar on the first "4 steps" phone, f0178–f0262, x 150–480, centre 540 − 7.78·(f − 190) ± 110 px; (iii) the "أعلى مزايدة 20,000,000 ج.م" chip on the third phone, f0212–f0295, x 200–500, centre 297 − 10.6·(f − 265) ± 75 px. Verified at 1:1 on f0085/0095/0120/0150/0165/0180/0185/0190/0205/0215/0225/0245/0258/0270/0288. Re-rendered. |
| R4-3 | 2:34–2:38 (seller-portal cascade, 4th window "products & inspections") | Ambiguous number badges | `2026-portal-products.jpg` shows image badges "1,000 / 980 / 5,880" with no unit or currency (the cards' weights are shown separately as "413 Ton") | Left as-is (not identifiable as money); flagged for the video agent — blur the badges if the owner wants zero bare numbers in screenshots. |
| R4-4 | 3:26.0–3:27.1 | Near-white frame | The 6a→6b green light-leak + 60 ms flash washes the frame to near-white for ~1 s before "One button starts it" | Designed transition (SCRIPT 6b "light leak"); not changed. |
| R4-5 | 4:04.5–4:05.5 | White frame | Flash-to-white between the 2027 mirror and the website (SCRIPT: "flash cut to white; the white becomes the website") | Designed; not changed. |

### (1) Visual checks

- **No money**: after R4-1/R4-2, no EGP/SAR/M figure or currency word anywhere: captions/chips carry only tons, CO₂/cars, buyers, sellers, products, auctions, payouts, companies, commits, releases. All 14 `-m.jpg` masks hold at display size (bidding ladders, "200,000 E£" rows, portal sales chart, transportation totals, admin KPI tiles and "٣,٢٨ مليار" transfers strip, product price lines, outbid banner, 2026 product button). Unmasked screenshots re-checked and clean: 2024 website home, 2024 admin products ("نوع السعر" labels only), 2025 website products (country/unit/qty only), 2025 pay-requests (counts only, table cropped above the amount rows by the −230/−300 px pan), portal warehouses / users / add-product, admin truck requests, 2026 app home, journey-1/2.
- **Text**: no overflow or overlap in any caption, chip row or subtitle; longest lines ("~20,000 tons move through the app in 2026 — 35 companies selling, up from 15.", the 2026 technology line, "Products, warehouses, team, inspections — the seller's own desk.") wrap inside their boxes; typewriter cursors never collide with the rail. Credits ("Photo: Shark Tank Egypt / CBC", "Photo: Forbes Middle East", end card) render at 6-pt-equivalent as scripted.
- **Empty / half-decoded frames**: none. Every clip frame is fully decoded (`__frameReady` awaits `img.decode()`); checked first frames of each clip at 0:36.0, 0:48.5, 0:54.5, 1:00.5, 1:34.6, 2:38.4, 2:50.4 and the web-scroll at 3:49/4:06. Transitional near-empty moments ≤ 0.6 s (phone flying into the grid at 2:00.4–2:01.0; cold-open black 0:14–0:15 is scripted).
- **Portrait clips**: all seven portrait beats use `fit:'contain'` with a blurred self-backdrop (office-talk-b 510x900, stage-chosen-b 502x900, first-auction a/b 502x900, office-cheer 506x900 as blurred background only, office-sign 506x900); aspect preserved everywhere (checked 0:40, 0:50, 0:56, 1:02, 2:51). Landscape clips (first-inspection 1600x906, summit-panel-b 1600x892) are cover-fitted with ≤ 1.1 push — no stretch.
- **Subtitles**: Arabic (Tajawal bold, shadowed) over English, bottom-centred, readable at 960 px and in the contact sheets; five subtitle windows cross-checked against `screenshots/transcripts/*.txt`: office-talk-b src 15.9–19.1 / 19.1–23.5 s ↔ transcript lines 16–19 / 19–23 s; stage-chosen-b src 21.0–24.8 ↔ 21.0–24.5; first-auction-a src 40.9–43.9 ↔ 40.9–42.9; first-inspection src 4.0–7.6 ↔ 4.0–8.0; summit-panel-b src 43.6–50.3 ↔ 42–50 ("النهارده … ستة آلاف وخمسمية شركة"). All within 0.5 s of the spoken line.
- **Cold open**: 14 phrases legible as they pop (52–68 px, then overlapping by design from 0:08); "180 factories. The same story." fills the frame at 0:11.6–0:14.0; black 0:14–0:15; mark 0:15; wordmark 0:16.2; Shark Tank beat 0:17–0:24 with the two press stills inset.
- **Website beat**: only in the final scene (4:05–4:21, f0030→f0455 at 1.25x) plus the scripted 2027 "journey" pane (3:49–3:57, f0180–f0260 at 50 %, greyscale). Not in 2026.
- **2027**: 3:19–4:05 — stamp, phone, START button over the blurred admin home, 10 module cards (screenshots cropped, masked copies where needed), journey pane, mirror. No numbers (the 10 module cards show no figures; the greyscale pane is now blurred where the mock had amounts).
- **Numbers at rest vs `numbers.json → rev4`**: 0:14 180+ factories (`public`); 1:11 ~3.4K buyers + chips ~850 sellers · ~450 products · ~240 auctions run · ~2.6K payouts handled (`rev4.years.2024`); 1:43 lower-third "App Store v1.0 · 11 Sep 2025 · Google Play 5K+" (HISTORY); 1:51 ~14K tons + ~160 auctions sold · 15 companies selling · ≈ 2,100 cars off the road · ~580 releases (`rev4.years.2025`); 2:08 "6,500+ companies" (`public`); 2:15 "1,500+ buyers in one year" (`public`); 2:21 countdown 30 → 27 (screenshot); 2:54 ~20K tons + "35 companies selling, up from 15" + chips ~860 sellers · 2.3x / ~3.8K buyers · +84% / ~700 products · 2x / ~3.7K payouts handled · +57% / 61% of auctions sold, up from 44% / 9 products live (`rev4.years.2026`, `growth`); 3:04 +43K tons + +9.3K buyers · +2.1K sellers · +1.5K products listed · +8.7K payouts handled (`rev4.cumulative`); 3:13 ≈ 5,500 cars + "+25K t CO₂ · 4.6 t CO₂ per car per year (US EPA)" + +20K commits · +1.1K releases · 3 → 4 → 9 products live; 1:06 "~2.2K commits. First commit: 17 March 2024" (`engineering`); 1:31 "~2.4K payouts handled this year" (`rev4.years.2025.payouts`). All match the labels. Do-not-show list: no 2024 sold = 0, no 2025 registration drop, no 2024 releases, no made-transactions, no decimals, no money.

### (2) Audio checks (AAC track of the muxed master)

- **Onsets vs cue list** (`silencedetect n=−60 dB`): noise bed 0.000–14.003 s; office-talk-b 36.006 (cue 36.0); stage-chosen-b / first-auction a+b run continuously 36.0–66.50 (cues 48.5 / 54.5 / 60.5, ends 66.5 = 60.5 + 6.0); first-inspection 94.654 (cue 94.6, 0.3 s fade-in → 1.6 frames); ping 126.403–126.905 (cue 126.4); ticks at 140.705, 141.705 … 147.705 (cue 140.7, 1 Hz, 8 ticks); summit-panel-b 158.405–165.890 (cue 158.4); office-sign 170.453–173.623 (cue 170.4, −12 dB); silence 173.6 → 271.0. Every clip's audio starts within 2 frames of the frame where its pictures start (both are derived from the same `window.CUES` constants: y2024+2000 → 36.0, y2024+14500 → 48.5, y2024+20500 → 54.5, y2024+26500 → 60.5, y2025+13000 → 94.6, y2026+42000 → 158.4, y2026+54000 → 170.4, y2026+24300 → 140.7, y2026+10000 → 126.4).
- **Levels / clipping**: overall peak −1.24 dBFS, RMS −27.4 dB, flat factor 0, peak count 2 → no clipping (limiter at 0.95 in the mix). Clips were loudnorm'd to −16 LUFS / −1.5 TP by the media build.
- **Silence elsewhere**: everything outside the cue windows is digital silence (−inf dB), leaving full headroom for a music bed.
- **Noise bed**: rises −30 → −12 dB over 0–14 s with four ticks, RMS −25 dB at 13.5 s, −31.8 dB at 13.9 s, **−68.9 dB at 14.00 s and −inf from 14.1 s** — hard stop at the black cut as scripted (afade 0.12 s before 14.0).
- Subtitles are timed to the speech (see above); the two "no subtitle" windows (first-auction-b shouts 1:00.5–1:06.5, office-sign ambience 2:50.4–2:53.7) carry sound only.

### (3) REVISION4.md feedback checklist

| # | Item | Status | Where |
|---|---|---|---|
| 1 | Sentences about the market problems | DONE | 0:00–0:14 — 14 phrases (scrap piles up, ten million tons, nobody knows the price, six times the price, "not my core business", "big hassle", cash trust, middlemen, digitised except scrap, hidden P&L line, approval from abroad, paperwork, no data/price/buyer, 180 factories) |
| 2 | Old definition mirrored by the modern one | DONE | 0:24–0:34 Then/Now cards ("An online auction intermediary for scrap and surplus materials." ↔ "A full scrap-management ERP for every seller and buyer.") and the mirror returns 4:17–4:25 |
| 3 | Shark Tank team photo | DONE | 0:21–0:24 inset (Youm7 still of both founders, then the CBC deal-handshake thumbnail), credited; the Youm7 still also anchors Then/Now and the 2027 mirror |
| 4 | Body text → captions from the videos / team's words | DONE | all beats use 1–3-line captions, typewriter; five spoken quotes subtitled; press quotes as pull-quotes (1:24 "20x growth…", 2:17 "Four times the size…", 3:30 "One button starts it."). The year stamps keep a one-line business + technology line for 2 s each (0:34, 1:21, 1:58, 3:19) — one-liners, not paragraphs |
| 5 | Clips with people talking, with sound | DONE | 0:36–0:48 founder (office), 0:48–0:54 stage speech, 0:54–1:06 first auction (two windows), 1:34–1:42 first inspection, 2:38–2:46 GreenShift panel ("more than 6,500 companies"), 2:50–2:53 office sign (ambient); everything else silent |
| 6 | Quantity / tags / support, no money | DONE after R4-1/R4-2 | hero numbers are buyers (2024), tons (2025, 2026, totals), cars; "payouts handled" chips per year and cumulative; tags qualitative ("AI tags every photo…", 2:36); money masked in every screenshot incl. the website recording |
| 7 | Nicer 2026 entry, traders moving to the app | DONE | 1:56–2:06 — 2025 web page slides down behind a rising phone, freeze-flash of the 2024 laptop, 2026 stamp, grid of twelve phone screens lighting up, hand-held push into the outbid alert, captions "The traders move from the web to the phone." |
| 8 | Egypt and Saudi screens changed | DONE | 2:06–2:13 Egypt Infrastructure Expo team photo + office-selfie polaroid; 2:13–2:20 Saudi night-site MRKOON Plus vest photo + live-auction home phone. No revision-3 country cards reused |
| 9 | 2027 transformation more work, no numbers | DONE | 3:19–4:05 (46 s): green stamp, the auction phone alone, START button over the dashboard, ten module cards orbiting and linking, website "journey of every ton" pane, the definition mirror; zero figures |
| 10 | Website beat removed from 2026, placed at the end | DONE | 4:05–4:21 (final scene before the outro); 2026 has no website beat |
| EN-a | Every new video and photo used | DONE | videos: important-use-it (0:36 + snap in totals), first auction (0:54, 1:00, freeze flash 1:57, snap), stage 17.23.29 (0:48), office 17.56.32 (1:08 background), first inspection (1:34 + snap), summit 13.04.08 (2:38), office sign 23.38.25 (2:50); photos: start.jpeg (0:17), expo booth (2:06), office selfie (2:10), Saudi vest (2:13 + totals montage), GreenShift signing (2:47); press: sharktank-01/02, forbes, aventures-01/02 |
| EN-b | Big transitions for start / 2026 / 2027, website visual language | DONE | noise → black → mark → Shark Tank; 2025→2026 phone-rise over the 2025 wall; 2026→2027 car icons dissolve + long green leak; website palette (dark stage, green accents, rounded cards, light leaks, grain, letterbox) throughout |
| EN-c | Documentary feel: footage first, emotions, transitions, sound | DONE | 7 real-footage beats with sound, 6 photos with Ken Burns, grain + letterbox on all footage, whip-pan, clock wipe (2025 entry), glitch cut (1:26), flash cuts, typewriter captions |
| EN-d | Opening: issues popping in random spaces, enlarging, noise, then MRKOON | DONE | 0:00–0:17 as scripted (random positions, scale 0.6 → 1.15, blur-out, static/scan-lines/tears, rising synthesised noise bed with ticks, hard cut to black, mark + wordmark) |
| EN-e | "We started from Shark Tank" | DONE | 0:17–0:24 over start.jpeg with the press insets |

### (4) Fixes applied / open items
- Fixed surgically (this agent): R4-1 (`app-2025-product-m.jpg` + one line in `scenes.js`), R4-2 (band-blurred web-scroll frames f0080–f0196, originals in `assets/web-scroll-orig/`). Pipeline re-run: `node render.js` → `bash mux-audio.sh` → CRF 22 copy `MRKOON_Evolution_2024-2027_small.mp4`.
- For the video agent / owner: R4-3 portal-products badges (ambiguous, optional blur); the `app-2025-home.jpg` / `app-2025-product.jpg` filenames are swapped relative to `screenshots/INDEX.md` (the video uses them correctly: `app-2025-home-m.jpg` is the masked product page, `app-2025-product-m.jpg` the masked home) — rename if the assets are reused elsewhere; the `first auction 2024` transcript is mostly noise (bidding numbers), so the one subtitle there ("خلاص بقى… ثواني!") is the only clean line, as QUOTES.md says.

## Credentials / cleanup (revision 4)
Grep for `token|Bearer|password|eyJ` over `evolution-video/` (md, js, json, html, log, txt, sh): only the two descriptive sentences in `screenshots/INDEX.md`; nothing redacted. `video/frames/` and `video/stills/` removed after the final encode; `preview.mp4` kept. Kept on purpose: `*_silent.mp4` (the silent master `mux-audio.sh` muxes from), `*_rev3.mp4` (previous revision), `scenes.rev3.js` / `index.rev3.html` (backups), `assets/web-scroll-orig/` (unmasked frames).

## Revision 4b (2026-12-04, user feedback after viewing)
- **Bug**: a QA comment on `scenes.js` line 303 swallowed the `sc.item(phL, …)` timing call, so the left 2025 phone was visible for the whole 2025 chapter (user: "the mobile is lagging and appears on all frames"). Fixed; the phone now rises at D0+600 and leaves with the others.
- **Rule from the user**: do NOT blur or mask data in screenshots ("all is available and I don't mind to see it"). All `*-m.jpg` references switched back to the originals, and the unblurred website frames restored from `assets/web-scroll-orig/`. The `-m.jpg` files and `web-scroll-orig/` are kept on disk but unused. The no-money rule now applies to our own captions and number walls only, not to the product UI in the footage.
- Re-rendered and re-muxed with the same pipeline (`node render.js` → `sh mux-audio.sh` → CRF 22 copy).

## Revision 4c (2026-12-05)
- User: "highlight the seller features more with big fonts over the screen" at the Seller Portal beat (2:28–2:38). Replaced the two small lines with five full-width feature stamps (150 px titles, numbered 01/05, one short line each) that pop in with each cascade window over a darkened frame. Stills verified; full re-render + mux.
- Rev 4c, same day, second round: (a) 2027 modules beat (3:35–3:49) — user asked for words, not screenshots: 14 numbered word cards (incl. the requested Pricing engine and Automated notifications for all stakeholders) on two staggered rings; (b) 2027 website beat (3:49–3:57) — user asked why it was greyed under a layer: the grayscale filter and scrim were removed, the website now enters in full colour with a flash and glow after "New year. New shape. / A full business.", captioned "It starts with our own website."
- Rev 4d (2026-12-05): user asked to highlight the move into the app and direct every buyer to the mobile app. 2026 entry (1:56–2:06) now carries two big stamps over the phone grid: "THE BIG MOVE / Every buyer. One app." and "Access everywhere. / With ease — from your mobile." Stills verified; full re-render + mux.


## Rev 4e (2026-12-06)

User notes after viewing rev 4d: no tech info (commits, first commit); do not separate business from technology; the app entry should take more time with an attractive entry and highlights; highlight downloads on both stores; the per-year numbers must be the same metrics, cumulative and increasing, with new metrics highlighted; 2026 must announce the year before showing anything, list the highlights, and show the new app design and the website enhancements with a dramatic entry; the 2026 line should credit WhatsApp/OCR as business.

Applied in `scenes.js` / `index.html` (backups `scenes.rev4d.js`, `index.rev4d.html`): see README "Revision 4e". Stills checked at 75.5, 103, 107, 111.5, 116, 120.5, 124.3, 126.4, 130.6, 135, 138.5, 142.5, 145.5, 203.5, 218.6 s before the full render. Full render + mux + small copy run as one background job (`video/render4e.log`).


## Rev 4f (2026-12-06)

User notes: more team photos (gallary-images), use the new videos with clean sound (old voice clips were noisy), remove playback glitches, confirm all earlier notes are done. Applied per README "Revision 4f". Backups: `scenes.rev4e.js` (before glitch softening), `scenes.rev4f-pre.js` (before the new clips). Stills checked at 23.5, 84.5, 89.5, 95, 104, 116.5, 121, 193.5, 199.5, 211, 259, 264, 285, 289 s.

Earlier-notes checklist (all present in `scenes.js`): market problems in the cold open ✔ · early definition mirrored by the modern one (then/now + spoken definition) ✔ · Shark Tank team photo and footage ✔ · captions from the team's words with subtitles ✔ · people speaking with sound (9 voice clips) ✔ · no money in our captions and number walls ✔ · 2026 entry: year first, highlights, new app, new website, big move ✔ · Egypt/Saudi screens replaced (expo, people wall, Yanbu) ✔ · 2027 transformation (one button, words-only modules incl. pricing engine + automated notifications, full-colour website entry) ✔ · website at the very end ✔ · documentary style ✔ · no phone lag in 2025 ✔ · no blurring/masking ✔ · seller features in big fonts ✔ · big-move stamps ✔ · no tech info, business and tech merged ✔ · longer app entry with both stores ✔ · cumulative scoreboard with NEW tags ✔ · WhatsApp/OCR credited as business ✔.
Open: App Store install count (not public); the 2024 "~7.1K tons" dashboard figure; music bed.

## Rev 4g — voice-over + transcript (2026-12-06)
- 49 narrator lines, all at natural pace (1.0x) inside their windows; 0 collisions with on-camera speech; 0 narrator self-overlaps.
- Loudness: narrator windows measured against interview windows (see session log); both near −16 to −18 LUFS integrated, peaks under −1.5 dBTP via the mix limiter.
- Files: master 286.7 MB and small 131.9 MB, both 355.2 s, H.264 + AAC + mov_text subtitle, faststart.
- Not verified by ear (no playback in this environment): pronunciation of "MRKOON" uses a phonetic override; please listen to the first 40 s preview (`video/preview-vo-open.mp4`).
