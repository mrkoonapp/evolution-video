# MRKOON evolution video — numbers analysis (2026-12-03)

Source of truth for rendering: `numbers.json` (same folder). Every on-screen figure uses the `label` field there.

## 1. Screenshot verification

All six screenshots were viewed. The BRIEF transcription is correct for every exact value (buyers/sellers registered, auctions table, pay requests, top categories, Egypt 2025/2026 and Saudi sales cards). Two refinements:

- **Auctions done** is taken from the exact Auctions table (Ended + Sold, which is the dashboard's own definition) instead of pixel-reading the chart: 2024 = 242, 2025 = 358, 2026 = 219. The brief's "~250 / ~350 / ~230" were chart reads; the exact values round to ~240 / ~360 / ~220.
- **Products 2026**: the pink bar reads ~570–600 and the green ~110–130. Used ~580 Egypt + ~120 Saudi = ~700 total (brief said ~600 + ~130; same at 2 s.f.).
- Portal repo: BRIEF says "since 2026-02", but git shows a scaffold in Aug–Sep 2024 (422 commits) and the real seller-portal build from Feb 2026. Treated as a 2026 product; commits counted as-is.

## 2. Per-year summary (approx, 2 s.f.)

| Metric | 2024 | 2025 | 2026 | YoY 25→26 |
|---|---|---|---|---|
| Buyers registered | ~3.4K | ~2.1K | ~3.8K | +84% |
| Sellers registered | ~850 | ~370 | ~860 | 2.3x |
| New active sellers | 94 | 60 | ~170 | 2.8x |
| Products listed (EG+SA) | ~450 | ~350 | ~700 | 2x |
| Auctions run (ended+sold) | ~240 | ~360 | ~220 | -39% (do not show) |
| Auctions sold | 0 | ~160 | ~130 | -16% (do not show) |
| Auction success rate | — | 44% | 61% | +17 pts |
| Pay requests | ~2.6K | ~2.4K | ~3.7K | +57% |
| Egypt trade value | ~63M EGP* | +126M EGP | +154M EGP | +22% |
| Egypt tons | ~7.1K* | ~14K | ~20K | +40% |
| Egypt CO2 saved | ~4.7K t* | ~9.5K t | ~9.2K t | -3% (show cars instead) |
| Cars-off-road equiv. | ≈1,000 | ≈2,100 | ≈2,000 | — |
| Selling companies (EG) | ~8* | 15 | 35 | 2.3x |
| Commits (5 repos) | ~2.2K | ~6.7K | ~11K | +64% (3x in 2025) |
| Release tags | — | ~580 | ~540 | flat |
| Products/platforms live | 3 | 4 | 9 | — |

\* 2024 Egypt sales/tons/CO2/companies = half of 2025 by user rule; the resulting 2024→2025 "+100%" is an artefact, never present it as measured.

2025 vs 2024 registrations fell (-40% buyers, -56% sellers): 2024 was the launch wave. Frame 2025 as the "quality" year (first revenue, 160 sold auctions, 126M EGP) rather than a growth year.

## 3. Cumulative (2024 – 3 Dec 2026)

- Buyers registered **+9.3K** (9,272); sellers **+2.1K** (2,079). Total active today: ~2.1K buyers / ~320 sellers.
- Products listed **+1.5K**; auctions created **+1.1K** (1,128); auctions run ~820; sold ~290.
- Pay requests **+8.7K**.
- Trade value: **+340M EGP** (Egypt, 343.77M incl. the 2024 half-rule) **· +2.2M SAR** (Saudi, all years). Two currencies, never converted.
- Tons moved: Egypt ~41K + Saudi ~2.5K = **+43K tons**.
- CO2 saved: Egypt ~23K t + Saudi ~2.1K t = **+25K t ≈ 5,500 cars off the road for a year** (4.6 t CO2/car/yr, US EPA typical passenger vehicle — state this on screen as a footnote).
- Engineering: **+20K commits**, **+1.1K releases** (tagging began Feb 2025), 3 → 4 → 9 products live.

## 4. Hero numbers per year (3–4 each)

- **2024 — launch & validate**: ~3.4K buyers · ~850 sellers · ~240 auctions run · ~2.6K pay requests. Secondary: 3 products shipped from zero (website, admin, backend), ~2.2K commits.
- **2025 — auctions & buyers**: +126M EGP traded · ~14K tons · ~160 auctions sold (44% success) · ≈ 2,100 cars off the road. Secondary: mobile app launched, ~580 releases, cartoon 93M EGP top category.
- **2026 — app-first, sellers & portal**: +154M EGP traded · ~20K tons · 35 selling companies (2.3x) · ~860 sellers (2.3x, active sellers 2.8x). Secondary: 61% auction success, ~3.8K buyers (+84%), 9 products live (portal, META WhatsApp, audit, OCR, PDF), ~11K commits, Saudi now ~120 products and 2.2M SAR.
- **Totals card**: +340M EGP · +2.2M SAR · +43K tons · ≈ 5,500 cars · +9.3K buyers · +2.1K sellers.
- **Public proof points** (LinkedIn): 180+ factories visited in 3 years · 6,500+ specialised companies in Egypt · 1,500+ buyers in Saudi in one year.

## 5. What NOT to show

- 2024 auctions sold = 0 and 2024 "Top categories: no data".
- "Made transactions" (0 / 19+16 / 74+38) — tiny next to registrations.
- The 2025 registration drop and the 2026 drop in auctions run/sold; use success rate 44% → 61% and trade value +22% instead.
- 2024→2025 +100% on Egypt sales/tons/CO2 (half-rule artefact). 2024 release tags = 0 (tagging started 2025).
- Exact decimals, and any EGP↔SAR conversion.

## 6. 2027 ambition framing (vague multiples, base = 2026)

Keep as directional multiples and a positioning line, no figures: **3x sellers** · **2x buyers** · **2x trade value / 2x tons** · **100% of the scrap flow digitized**. Story: "Everyone knows MRKOON as an auction system → it becomes the fully digitized scrap-management ERP for every seller and buyer: dashboard control over everything, one button starts it and the system finishes every step." Mark the scene visually as ambition (e.g. "2027 →"), never as a forecast.

## Addendum — Revision 4 (2026-12-04): no money on screen

Rule: no EGP, no SAR, no category revenue, no "+340M", no "+2.2M SAR". The video runs on quantity (tons), tags, support and people. Block lives in `numbers.json → rev4`.

### Rev4 display block

| | 2024 | 2025 | 2026 | Cumulative |
|---|---|---|---|---|
| Tons traded | ~7.1K tons* | ~14K tons | ~20K tons | +43K tons (~41K EG · ~2.5K SA) |
| CO₂ avoided | ~4.7K t* | ~9.5K t | ~9.2K t | +25K t |
| Cars equivalent | ≈ 1,000 | ≈ 2,100 | ≈ 2,000 | ≈ 5,500 cars off the road for a year |
| Buyers registered | ~3.4K | ~2.1K | ~3.8K | +9.3K (~2.1K active today) |
| Sellers registered | ~850 | ~370 | ~860 | +2.1K (~320 active today) |
| Products listed | ~450 | ~350 | ~700 | +1.5K |
| Auctions run | ~240 | ~360 | ~220 | +800 run · +1.1K created |
| Auctions sold / success | — | ~160 · ~44% | ~130 · ~61% | ~290 · 44% → 61% |
| Selling companies | ~8* | 15 | 35 | 35 Egypt · 3 Saudi |
| Payouts handled (support) | ~2.6K | ~2.4K | ~3.7K | +8.7K |
| Tags | qualitative | qualitative | qualitative | qualitative |
| Commits | ~2.2K | ~6.7K | ~11K | +20K |
| Releases | — | ~580 | ~540 | +1.1K |
| Products live | 3 | 4 | 9 | 3 → 4 → 9 |

\* half-rule (half of 2025). Cars = t CO₂ / 4.6 (EPA typical passenger vehicle per year) — footnote once on screen.

Tags: the three KPI screenshots contain no tag count (only a truncated "Tag..." sidebar item), so tags are used qualitatively ("every lot tagged by material and grade"). 2024 release tags = 0 remains on the do-not-show list.

### Hero number per chapter

- **2024 — ~3.4K buyers.** "In 2024, ~3,400 buyers signed up before a single lot was sold — the market said yes first."
- **2025 — ~14K tons.** "~14,000 tons found a buyer in 2025."
- **2026 — ~20K tons.** "~20,000 tons moved through the app in 2026 — 35 companies selling, up from 15."
- **Climax — +43K tons.** "+43,000 tons of scrap found a new life — the CO₂ of ≈ 5,500 cars taken off the road for a year."

Runner-ups if a chapter needs a second beat: 2024 ~850 sellers; 2025 ~160 auctions sold; 2026 ~860 sellers (2.3x) and 9 products live; climax +9.3K buyers · +2.1K sellers.

### Money figures that must disappear (grep list for QA)

`~63M EGP`, `+126M EGP`, `126.18M`, `+154M EGP`, `154.5M`, `+340M EGP`, `343.77M`, `+2.2M SAR`, `2.18M SAR`, `2.2M`, `Cartoon ~93M`, `Metal ~16M`, `Plastic ~9.9M`, `Cartoon ~60M`, `Metal ~59M`, `Wood ~14M`, `93,046,566`, `16,328,280`, `9,899,392`, `59,843,835`, `59,164,376`, `14,040,845`, `trade value` (incl. `+22% trade value`, `2x trade value`), and the bare tokens `EGP`, `SAR`, `جنيه`, `ريال`. The 2027 ambition "2x trade value" is replaced by "2x tons recycled".

Suggested QA command: `grep -nEi 'EGP|SAR|جنيه|ريال|[0-9]+(\.[0-9]+)?M\b|trade value' video/*` must return nothing.
