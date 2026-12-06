# MRKOON evolution video — product screenshots index

All web captures: Playwright (Chromium), viewport 1440x900, deviceScaleFactor 2 → 2880x1800 PNG (`*-full.png` are full-page captures). Captured 2026-12-03 with `shoot.js` (kept in this folder; JSON plans in the session scratchpad). Repos were checked out into detached `git worktree`s (`wt-<repo>-<year>`), which have been removed; the repos' working trees were never modified.

Staging accounts used (OTP accepted on staging): admin `01019514550` (admin-stg), seller `01888888899` (portal-stg, from mrkoon-seller-automation).

## 2024 — launch / validation

Website: `mrkoon-frontend` commit `bb20b71c` (2024-12-31, branch `test` of the old `masafawebsite` repo; Vite + React, Arabic-first). Run with `vite` against the **production** API `https://api.mrkoonapp.com/apiWebsite` (the 2024 host `api.markoontest.online` is gone). Two shims were needed in Playwright route handlers because the API changed since 2024: localized `{en, ar, ar-EG, ar-SA, fr}` objects flattened to the Arabic string, and `null` `auctions/user/category` stubbed. The internal "test site" gate was bypassed by setting its cookie (`isVerifiedTest=true`). Content (products, slider, partner logos) is live production data as of today, rendered in the 2024 UI.

| File | Shows |
|---|---|
| `2024/website-home.png` | Home page (AR): hero slider, "Scrap / Stagnant" sections, "Trusted by" logos |
| `2024/website-home-en.png` | Same home page in English |
| `2024/website-home-full.png` | Full-page home (AR) |
| `2024/website-scraps.png` | Scrap (الخردة) product listing with category filters |
| `2024/website-auctions.png` | Auctions (المزادات) listing — inspection-stage cards |
| `2024/website-stagnant.png` | Stagnant/surplus (الرواكد) listing (no results on prod) |
| `2024/website-product-detail.png` | Product detail "Metal telecommunications tower sections" (id 1842) |
| `2024/website-product-detail-2.png` | Product detail "Air conditioning spare parts…" (id 1935, compound-product route) |

Admin: `mrkoon-admin` commit `8c96ae50c` (2024-12-30; Vite + MUI "Minimal" template, dark RTL). Run with `vite` against **staging** API `https://api-stg.markoontest.online/apiAdmin`. Login: the 2024 build expected a token in the login response (no OTP step existed), so the login call was fulfilled with a real staging token obtained via `auth/login` + `auth/check_code_to_login`, and the bearer header was injected on every API request. Same localization/null shims as the website.

| File | Shows | Note |
|---|---|---|
| `2024/admin-dashboard-mocked-stats.png` | Admin home: welcome card, achievements carousel, KPI cards (buyers 3,437 / sellers 847 / scrap 452 / stagnant 61), pay-request chart | **KPI numbers are MOCKED**: `statistics/home_v2` no longer exists on the API, so it was fulfilled with `mock-home-v2-2024.json` built from the 2024 figures in `brief/BRIEF.md`. Achievements card and sidebar are real staging data. |
| `2024/admin-products.png` | Products → scrap table (real staging data, 2026 dates) | |
| `2024/admin-clients.png` | Clients table (real staging data) | |
| `2024/admin-auctions-empty.png` | Auctions table shell, "No Data" — 2024 UI could not parse today's auction payload | weak; use only as a UI frame |

## 2025 — auctions + buyers

Website: `mrkoon-frontend` commit `7aeb83ed` (tag 0.27.34, 2025-12-30; Next.js 16). `next dev` with `NEXT_PUBLIC_BASE_URL=https://api.mrkoonapp.com/apiWebsite` (production data). Next.js dev-overlay badge hidden.

| File | Shows |
|---|---|
| `2025/website-home.png` | Home (EN): "SELL SCRAP FASTER WITH MRKOON" hero |
| `2025/website-home-ar.png` | Home (AR) |
| `2025/website-home-full.png` | Full-page home (EN) |
| `2025/website-products.png` | Products listing with price/category/country filters, EG + SA items |
| `2025/website-auctions.png` | Auctions listing |

Admin: `mrkoon-admin` commit `1d61a727b` (tag 0.52.0, 2025-12-30). `vite` against staging API, real login (phone + password + OTP).

| File | Shows | Note |
|---|---|---|
| `2025/admin-dashboard.png` | Admin home with date-range KPI cards | KPI cards show 0 — the Dec-2025 stats endpoint no longer matches staging; use as UI frame only |
| `2025/admin-products.png` | Products → scrap table (category, price type, status, Mrkoon %) | real staging data |
| `2025/admin-auctions.png` | Auctions table: product, status, bid count, highest price, insurance total | real staging data |
| `2025/admin-pay-requests.png` | Pay requests page with totals (1,980 paid / 1,938 unpaid / 28 completed) | real staging data |
| `2025/admin-transportation.png` | Transfers (النقلات) table | real staging data |
| `2025/admin-client-statistics.png` | Client statistics: counts + activity chart + donut | real staging data |

Mobile app (`mrkoon-app`, Expo): **reused assets**, not live captures. These are the official store-listing marketing frames (Jul–Sep 2025) from `/Users/husseinsalah/Desktop/work/MRKOON/screenshots` (Android 1080x1920) and `/Users/husseinsalah/Desktop/work/MRKOON/Mrkoon App iphone` (iOS 1320x2868). They contain phone mockups of real app screens.

| File | Shows |
|---|---|
| `2025/app-store-listing/android-store-1.png` | Home feed: "Your Upcoming Auctions" (live countdown chips), Top Selling |
| `2025/app-store-listing/android-store-2.png` | "The first App for selling scrap in Egypt" — home + product/bidding screen |
| `2025/app-store-listing/android-store-3.png` | **Live auction room**: "Live Now" countdown (days/hours/min/sec), bid ladder (Highest Bidder 18,400 EGP…), +/- bid stepper, suggested increments |
| `2025/app-store-listing/android-store-4.png` | Categories / product list (All / Stagnant / Scrap) |
| `2025/app-store-listing/android-store-5.png` | Statistics: countdown, "Bid Now", My Auctions 45, Pay Requests 280, auction results chart |
| `2025/app-store-listing/android-store-6.png` | Cart / checkout payment summary |
| `2025/app-store-listing/ios-store-1.png` | Home feed ("SELL SCRAP FASTER WITH MRKOON") |
| `2025/app-store-listing/ios-store-2.png` | "Your winning bid is just a click away" — auction history + bid |
| `2025/app-store-listing/ios-store-3.png` | "Bid, sell and win in real time" — My Orders + order details |
| `2025/app-store-listing/ios-store-4.png` | "Turn your scrap into instant cash" — wallet + transactions |
| `2025/app-store-listing/ios-store-5.png` | "Discover deals, auctions and trusted buyers" — insights chart, product page |
| `2025/app-store-listing/ios-store-6.png` | "Join the fastest-growing scrap marketplace" — My Orders |

## 2026 — app + sellers (current)

Website: live production `https://mrkoonapp.com` (deployed `mrkoon-frontend` staging HEAD `d13f282f` / current prod).

| File | Shows |
|---|---|
| `2026/website-home.png` | Home (EN) |
| `2026/website-home-ar.png` | Home (AR) |
| `2026/website-home-full.png` | Full-page home |
| `2026/website-products.png` | Scrap listing with category filters (Scrap / Slow Moving toggle) |

Seller portal: hosted staging `https://portal-stg.markoontest.online` (= `mrkoon-portal` staging HEAD `dac298f4`, 2026-11-30), logged in as the staging seller "Martina Yousry". Onboarding tour overlay hidden.

| File | Shows |
|---|---|
| `2026/portal-dashboard.png` | Seller dashboard: bids/inspections/pending KPIs, yearly sales chart (500.6M EGP), statistics |
| `2026/portal-products.png` | Products grid with status chips, quantities, views; "Create Product" |
| `2026/portal-add-product.png` | Add product form (images drop zone, name, price, type, quantity, unit, warehouse, papers) |
| `2026/portal-auctions.png` | Auctions page (Live / Ended tabs) — empty for this test seller |
| `2026/portal-inspections.png` | Inspections table (buyer, product, inspection/insurance status) |
| `2026/portal-users-permissions.png` | Team: Users & Permissions (roles, statuses, add user) |
| `2026/portal-warehouses.png` | Warehouses cards |
| `2026/portal-transportations.png` | Transactions/transfers: 656.61M EGP total, 2,048 t CO2, weights before/after |
| `2026/portal-activity-log.png` | Team activity log (web / mobile actions) |

Admin: hosted staging `https://admin-stg.markoontest.online` (= `mrkoon-admin` staging HEAD `abcbe85ec`, 2026-12-01), logged in as admin.

| File | Shows |
|---|---|
| `2026/admin-dashboard.png` | Admin home: transfers 344, auctions 683, sellers 716, buyers 702 (VIP), client-join chart, live auctions, transfers totals |
| `2026/admin-clients.png` | Clients table with country flags, status, sales rep |
| `2026/admin-companies.png` | Companies table |
| `2026/admin-transactions.png` | Mrkoon Plus transactions |
| `2026/admin-truck-requests.png` | Truck / transport requests |
| `2026/admin-client-statistics.png` | Client statistics report |

Mobile app 2026: **reused assets** from `/Users/husseinsalah/Desktop/work/MRKOON/mobile home status images` (Apr 2026) — in-app home slider creatives (`app-home-slider-anywhere/hourglass/ksa.png`, incl. the "Egypt → Saudi" expansion slide). No live seller-mode app captures (see gaps).

## Gaps / not obtained
- **Live mobile app screens (2025 live auction room, 2026 seller mode)**: Metro + the prebuilt `MrkoonDEV.app` were installed on the iPhone 15 Pro simulator, but the dev-client deep link needs an on-screen tap ("Open in Mrkoon DEV?") and no Simulator GUI / tap tool is available on this machine. Fallbacks: store-listing frames (2025) and `mrkoon-portal/public/assets/how-to/*.mp4` short clips (buyer-bids, buyer-closing, buyer-notified) which show the app auction flow.
- 2026 admin products / auctions pages redirect back to the dashboard for this staging admin (route guard), so they were not captured.
- 2024 admin auctions table is empty against today's API; 2024/2025 admin home KPIs are mocked/zero respectively (documented above).
- Website product detail on the 2025 build crashes client-side against the current API; 2025 detail was skipped.

## Real mobile app screenshots (added 2026-12-03 by the user, WhatsApp exports) — and video usage

Real device captures, not marketing frames. Aspect ≈ 0.46 (9:19.5); the video's phone frames are sized from that ratio (`phone(src, w)` in `video/scenes.js`). Copies used by the video live in `video/assets/img/`.

### 2025 — `2025/app/*.jpeg` (Android, 738x1600 / 540x1200)
| File | Shows | Video asset | Used in |
|---|---|---|---|
| `WhatsApp Image … 10.36.44 copy.jpeg` | **Live bidding screen**: 45 s countdown, "You Highest Bidder 58,000 EGP", +/- stepper, suggested increments, Bid Now | `app-2025-bidding.jpg` | 2025 chapter, app beat (hero phone) |
| `… 10.43.41.jpeg` | Home (AR): hero slider, "شارك الآن", featured products | `app-2025-home.jpg` | 2025 app beat (left phone) |
| `… 10.43.41 (2).jpeg` | Product detail "PET - Flakes", basic data, quantity, 34,000 EGP, quick order | `app-2025-product.jpg` | 2025 app beat (right phone) |
| `… 10.36.46.jpeg` | "أحدث المنتجات" latest products grid | `app-2025-latest.jpg` | 2025 top-categories beat |
| `… 10.36.45.jpeg` | Notifications: product / auction / bid alerts | `app-2025-notifications.jpg` | 2025 top-categories beat |
| `… 10.36.44.jpeg` | Search + category chips | — | not used |
| `… 10.36.47*.jpeg`, `… 10.36.48.jpeg`, `… 10.43.41 (1).jpeg` | Home variants (team photo slider, pay requests) | — | not used (similar to home) |
| `… 10.44.47.jpeg` | Auction detail (2 containers, ended) | — | not used |
| `menu.jpeg` | Profile / menu | — | not used |

### 2026 — `2026/app/*.jpeg` (iPhone, 680x1508 / 680x1482 / 476–480x1018)
| File | Shows | Video asset | Used in |
|---|---|---|---|
| `… 12.32.26.jpeg` | **LIVE auction, final 30 seconds** (00:00:27, anti-sniping notice, bid ladder 200,000 E£, +500, Add Bid) | `app-2026-live-final30.jpg` | **2026 hero beat** (7 s, large phone, pulsing countdown accent that counts 30 → 27 and holds to match the screen) |
| `… 12.28.27.jpeg` | Home (AR): "انقل خردتك مع مركون" truck banner, categories, products | `app-2026-home.jpg` | 2026 Saudi beat (main phone) |
| `… 12.49.10.jpeg` | Home with "يحدث الآن" live auction card | `app-2026-home-live.jpg` | 2026 Saudi beat (second phone) |
| `… 12.31.55.jpeg` | Live auction, 12h 56m 32s, bid ladder | `app-2026-live-12h.jpg` | 2026 "app-first" beat |
| `… 12.28.45.jpeg` | Product detail "خط إنتاج PVC" with WhatsApp support card | `app-2026-product.jpg` | 2026 "app-first" beat |
| `… 12.29.11.jpeg` | Scrap listing (خردة / رواكد toggle) | `app-2026-listing.jpg` | 2026 "app-first" beat |
| `… 12.45.52.jpeg` | Product with upcoming auction ("قريبا", enter trial auction) | `app-2026-journey-1-soon.jpg` | 2026 "buyer journey" 4-up |
| `… 12.46.25.jpeg` | Same product, auction live, floating 00:00:13:48 timer | `app-2026-journey-2-live.jpg` | 2026 "buyer journey" 4-up |
| `… 12.47.41.jpeg` | Outbid alert banner ("هناك مزايدات بالفعل… اضف مزايدتك") | `app-2026-journey-3-outbid.jpg` | 2026 "buyer journey" 4-up |
| `… 12.47.41 (1).jpeg` | Arabic bid ladder, 00:12:30, "أضف مزايدة" | `app-2026-journey-4-bid.jpg` | 2026 "buyer journey" 4-up |
| `app-home-slider-ksa.png` | Egypt → Saudi creative (360x800) | `app-2026-ksa.png` | kept in assets, no longer on screen (replaced by real captures) |

### Web screenshots used by the video
2024: `website-home.png`, `admin-products.png`. 2025: `admin-auctions.png`, `admin-pay-requests.png`. 2026: `portal-dashboard.png`, `portal-add-product.png`, `portal-users-permissions.png`, `portal-warehouses.png`, `portal-transportations.png`, `admin-dashboard.png`. Not used: `2024/admin-dashboard-mocked-stats.png` (mocked KPIs), `2024/admin-auctions-empty.png`, `2025/admin-dashboard.png` (zero KPIs), `2026/website-home.png` (hero video not captured — blank), store-listing marketing frames (superseded by the real captures above).

### Added 2026-12-03 (afternoon) — "Where the product stands today" beat
| File | Shows | Video asset | Used in |
|---|---|---|---|
| `2026/app/website.mov` | 15.1 s scroll-through of the NEW Arabic website (hero "حلول الشركات / حلول التجار", client logos, "تابع رحلة كل طن خردة", 4-step auction section, sustainability stats, "اعرف أكتر عن مركون" news) — 3016x1928, 60 fps, HEVC | `video/assets/web-scroll/f0001–f0455.jpg` (30 fps, 1200 px wide, extracted with ffmpeg) | 2026 chapter, "Where the product stands today" (a): played deterministically inside a browser frame at 1.25x from frame 30 (~9 s on screen) |
| `2026/admin-dashboard-home-new.png` | New admin dashboard home (converted from the user's HEIC): KPI tiles, client-join chart, live auctions, transfers totals, inspection products | `video/assets/img/2026-admin-home-new.jpg` | 2026 chapter, "today" (b): browser frame with slow ken-burns pan, beside a 3-phone row (final-30-seconds live auction, home, product) |
No new admin recording (.mov/.mp4) was present under `screenshots/2026/` at render time.
