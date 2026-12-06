# MRKOON — public story timeline (2022 → Dec 2026)

Compiled 2026-12-03 for the evolution video. Every fact is tagged **[public]** (found online, URL given) or **[internal]** (local docs / git history, path given). Nothing is invented; unknowns are flagged. Name spellings in press vary (Mrkoon / Markoon / مركون; Shalaby / Shalabi).

## Name, founders, identity
- **Name:** MRKOON (Arabic مركون = "parked / set aside", i.e. idle stock). Started life as **"Masafa" (مسافة)**, a construction-sector company; renamed to Mrkoon when the scope moved to scrap and surplus. [public] followict interview 11 Jun 2024 — https://followict.news/محمد-شلبي-مركون-تحل-مشاكل-سوق-الخردة/ ; Android package id is still `com.masafa.mrk.app` [public] https://play.google.com/store/apps/details?id=com.masafa.mrk.app
- **Founders (3):** Eng. Mohamed Shalaby — CEO / co-founder; Ahmed Mamdouh — COO / co-founder; Ahmed Amir — CTO / co-founder. [public] Wamda 4 Mar 2025 https://www.wamda.com/2025/03/ventures-raises-stake-mrkoon-boost-expansion-plans ; Forbes ME https://www.forbesmiddleeast.com/lists/30-under-30-2024/ahmed-mamdouh-ahmed-amir/
- **Chairman / lead investor:** Ayman Abbas (A Ventures). [public] entarabi 5 Mar 2025 https://entarabi.com/en/2025/03/a-ventures-announces-its-investment-in-mrkoon-to-promote-sustainability/
- **Legal entity on App Store:** "MRKOON FOR SCRAP AND SURPLUS". [public] https://apps.apple.com/sa/app/mrkoon/id6751772934
- **HQ:** Cairo, Egypt; operating in Egypt and Saudi Arabia. [public] Dealroom https://app.dealroom.co/companies/mrkoon ; Facebook page "Mrkoon | Cairo" https://www.facebook.com/Mrkoonapp/
- **Founding year — conflicting public sources:** 2022 (Wamda, Dealroom, Arab Founders), 2023 (Youm7, "Masafa founded 2023"), Jan 2024 (Forbes ME "cofounded in January 2024"), 2024 (Tracxn). Best reading: idea/company 2022–2023 as Masafa, Mrkoon brand + platform launch early 2024. Codebase supports this: first commits 17 Mar 2024 [internal].
- **Engineering team today (7):** Ahmed Amir (Head of Engineering), Abdelrahman Saleh, Tarneem Hatem, Ahmed Othman, Hussein Salah, Martina (QA), Ahmed Mostafa (QA). [internal] business-plan-source/build.js §13 "The team"

## Timeline

### 2022–2023 — the idea
- 2022–2023: Idea developed as "Masafa" (construction), expanding to the scrap/surplus problem in factories and contractors' warehouses. [public] followict (11 Jun 2024)
- Before Shark Tank: no outside investment. [public] followict
- Background of the CEO (print shop → work abroad → brick factory → construction → Mrkoon). [public] Podcast360 ep. 26 Jul 2025 https://podcasts.apple.com/eg/podcast/id1763774204?i=1000719190896

### 2024 — launch and validation (Egypt)
- **Feb 2024 — Shark Tank Egypt (CBC, season 2).** Mohamed Shalaby and Ahmed Mamdouh pitch "Masafa": online auction intermediary for scrap and surplus building materials. Operating 2 months, **25 factories, 100 traders**, **1,590+ warehouses visited**, EGP 37M of stock ready to list. On-air offer: EGP 5M for 50% + 10% of profits, accepted. [public] Youm7, 28 Feb 2024 https://www.youm7.com/story/2024/2/28/…/6495137
- Post-show the deal was re-negotiated to **EGP 2M for 20%** with Ayman Abbas; 6 funding offers followed. [public] followict (Jun 2024). EnterpriseAM: "Last summer [2024], A Ventures Chairman Ayman Abbas acquired a 20% stake in Mrkoon in a EGP 2 mn transaction." [public] https://enterpriseam.com/egypt/2025/03/06/a-usd-50-mn-home-appliances-complex-incoming/
- **17 Mar 2024 — platform build starts:** first commits of mrkoon-backend (Laravel), mrkoon-admin (React/Vite) and mrkoon-frontend (Next.js website). [internal] git log of the three repos
- **9 May 2024 — first production build** of the website (`build-production`). [internal] mrkoon-frontend git log
- **11 Jun 2024 — first press interview (followict):** "EGP 15M sales in the last 3 months", ~15 companies served, **3,000 buyers**; one lot that used to sell for ~EGP 40k sold for ~EGP 240k via auction; Egypt scrap market ~EGP 250bn/yr, ~10M tons/yr; opening a **$500k for 10%** round; "the closest market to start with is Saudi Arabia". [public] followict
- Aug–Sep 2024: auction accept/close flows in the backend. [internal] mrkoon-backend git log (2024-08-26)
- **Oct 2024 (Forbes ME "30 Under 30 2024", Commerce & Finance #4 — Ahmed Mamdouh & Ahmed Amir, both 29):** GMV **$965,000** as of Oct 2024; ~30 tons of recycled iron returned to production in 3 months; ~600,000 MJ saved; **15+ clients incl. Mansour Group, Pachin, ELARABY Group, Hassan Allam Holding, M squared**; **3,500+ professional scrap traders**; funded by Ayman Abbas's A Ventures. [public] https://www.forbesmiddleeast.com/lists/30-under-30-2024/ahmed-mamdouh-ahmed-amir/
- 2024 internal KPIs: 3,437 buyers and 847 sellers registered, ~450 products, ~250 auctions (pre-sale phase). [internal] evolution-video/brief/BRIEF.md

### 2025 — auctions, buyers, funding, Saudi preparation
- **16 Feb 2025 — mobile app build starts** (mrkoon-app, React Native/Expo). [internal] git log
- **4–5 Mar 2025 — A Ventures bridge round;** stake raised **20% → 28%** after the pre-seed. Reported traction: **10,000+ metric tonnes traded**, thousands of transactions, **500+ verified sellers, 6,000+ scrap traders**, **95%+ transaction success**, **15% MoM revenue growth**, ~20% procurement/disposal savings for clients, **"20x growth since our first investment"** (Sherif Ramadan, A Ventures CEO). Plan: enter GCC, Saudi Arabia and UAE first; GCC scrap/surplus market >$150bn. [public] Wamda; WAYA https://waya.media/a-ventures-doubles-down-on-commitment-to-mrkoon/ ; Arab Founders https://arabfounders.net/en/mrkoon-expansion-a-ventures-investment-gcc/ ; Tribe Techie https://www.tribetechie.com/blog/a-ventures-announces-second-investment-in-mrkoon
- **~Mar 2025 — Asharq Now TV clip** ("مركون.. منصة رقمية تربط بين بائعي ومشتري الخردة"): **6,000 buyers, 85 companies**, Saudi expansion planned "after Ramadan". [public] https://now.asharq.com/clips/1761205/ (clip page no longer loads; facts from search snippet). EnterpriseAM: 100+ contracted sellers, ~6k buyers, **13 scrap categories**, lots sold within 5–7 days of listing. [public] https://enterpriseam.com/egypt/issues/fifth-review-of-our-imf-program-commences-this-week/
- **29 Jun – 3 Jul 2025 — Saudi Arabia groundwork in code:** `feat/saudi-arabia-1` merged; SAR pricing added. [internal] mrkoon-admin git log
- **Jul 2025:** app release pipeline (dev/staging/production) set up 15 Jul; **Mrkoon Plus** (managed recycling with CO2 tracking) in backend 20 Jul; payment links and logistics modules. [internal] mrkoon-app / mrkoon-backend git log; build.js §6
- **26 Jul 2025 — Podcast360** episode with Mohamed Shalaby: "مركون مبقاش مركون… ده محرك سوق". [public] Apple Podcasts link above
- 2025: Thabat Construction (Saudi) partnership begins — Mrkoon manages and auctions surplus industrial assets (Jeddah / Asfan, 8,500+ items listed in one offering). Eastern Company engagement in Egypt also dated 2025 in LinkedIn snippets. [public] LinkedIn snippets via search (posts by Ahmed Mamdouh / company page; not directly fetchable) https://www.linkedin.com/in/ahmed-mamdouh99/
- **10–11 Sep 2025 — mobile app launch:** iOS App Store v1.0 released 11 Sep 2025 (Shopping, iPhone+iPad, seller "MRKOON FOR SCRAP AND SURPLUS"). [public] https://apps.apple.com/sa/app/mrkoon/id6751772934 ; app release 1.1.0 commit 10 Sep 2025 [internal]. Google Play: `com.masafa.mrk.app`, **5K+ downloads**, updated 24 Nov 2026 [public].
- Sep 2025: live bidding room, wallet and Fawry payments, push notifications in the app. [internal] build.js §6.4; backend wallet commits 15 Sep 2025
- Oct 2025: Saudi cities and Saudi-Arabic (ar-SA) translations in backend. [internal] mrkoon-backend git log (13 & 23 Oct 2025)
- 2 Nov 2025: app v2.1.0. [internal] mrkoon-app git log
- 2025 internal KPIs: first real sales year — ~150 auctions sold; Egypt sales EGP 126M, 14,137 t, 9,481 t CO2, 15 companies. [internal] BRIEF.md

### 2026 — Saudi launch, app-first, sellers
- **Early 2026 — officially live in Saudi Arabia** ("expanded into Saudi Arabia at the beginning of this year"); partnered with government associations; several major clients onboarded; Saudi market "~4x Egypt, ~40M tons of scrap/yr". [public] Sharikat Mubasher interview, GreenShift Summit 2026 https://en.sharikatmubasher.com/media-hub/experts-thoughts/1948
- 14 Jan 2026: app version prepared for store; OTA production releases through Jan. [internal] mrkoon-app git log
- **8 Feb 2026 — Seller Portal born** (mrkoon-portal first commit); live Feb 2026 in English, Egyptian Arabic and Saudi Arabic. [internal] git log; build.js §6.3
- 17 Feb 2026: MyFatoorah (KSA payment gateway) integrated. [internal] mrkoon-backend git log
- Apr 2026: AI photo tagging and AI product descriptions; seller mode in the app. [internal] build.js §6.4
- **Jun 2026 — Saudi Water Authority / Yanbu Phase Two:** public landing page presenting the SWA sale of the Yanbu desalination & power plant (official tender on Etimad): **110,000+ tons**, 8,500+ stored items. [public] https://mrkoonapp.com/egypt-en/saudi-water-authority ; page commits 16–21 Jun 2026 [internal] mrkoon-frontend git log
- Jul 2026: Audit dashboard live; **META** (own WhatsApp Business platform) becomes sole WhatsApp sender for Egypt and KSA (Jul–Aug). [internal] build.js §6.2, §6.6; MRKOON-META/README.md
- **27 Oct 2026 — GreenShift Summit, Cairo:** Mrkoon among **12 green scaleups graduating** the GreenShift accelerator (Nahdet El Mahrousa + GIZ, EU/German co-funded; EGP 57.5M total support). Shalaby: **"more than 6,500 scrap buyers… one of the largest networks in the market"**; fundraising planned by year-end. [public] Wamda 28 Oct 2026 https://www.wamda.com/2026/10/nahdet-el-mahrousa-giz-support-12-green-scaleups-egp-57-5-million ; Sharikat Mubasher (above)
- **Nov 2026 — SELECT exhibition, Dammam (Asharqia Chamber):** Eng. Mohamed Shalaby's LinkedIn post: 3 years, **180+ factories and large companies visited**; MRKOON now an **End-to-End Scrap Management Platform**; network of **6,500+ specialised companies in Egypt and 1,500+ buyers in Saudi Arabia in one year**. [public — company LinkedIn, not independently indexed; text via BRIEF.md] https://www.linkedin.com/company/mrkoon2030/posts/?feedView=all
- Nov 2026: app v3.4 live (iOS + Android), v3.6.0 with in-app calls releasing; business plan v2.0 dated Nov 2026 targets Saudi "Scrap Metal City" with Marafid, kick-off Dec 2026. [internal] build.js §6.4, §11
- 2026 internal KPIs: 3,778 buyers / 858 sellers registered; Egypt sales EGP 154.5M, 19,818 t, 35 companies; Saudi 2.18M SAR, 2,480 t, 3 companies; cumulative ~9,300 buyers / ~2,100 sellers registered. [internal] BRIEF.md

## Public numbers — quick reference (date → figure → source)
| When | Figure | Source |
|---|---|---|
| Feb 2024 | 25 factories, 100 traders, 1,590+ warehouses visited | Youm7 [public] |
| Jun 2024 | 3,000 buyers; EGP 15M sales / 3 months; ~15 companies | followict [public] |
| Oct 2024 | GMV $965k; 3,500+ traders; 15+ clients | Forbes ME [public] |
| Mar 2025 | 10,000+ t traded; 500+ sellers; 6,000+ traders; 95%+ success; 20x growth | Wamda / WAYA [public] |
| Mar 2025 | 6,000 buyers; 85 companies; 13 categories | Asharq Now / EnterpriseAM [public] |
| Sep 2025 | App Store v1.0; Play 5K+ downloads (by Nov 2026) | Apple / Google [public] |
| Oct 2026 | 6,500+ scrap buyers | Sharikat Mubasher [public] |
| Nov 2026 | 180+ factories visited; 6,500+ companies EG; 1,500+ buyers KSA in 1 year | LinkedIn post [public via brief] |

## Awards, programmes, press
- Shark Tank Egypt season 2 (CBC), Feb 2024 — deal on air. [public] Youm7
- Forbes Middle East 30 Under 30 (2024 list) — Ahmed Mamdouh & Ahmed Amir. [public]
- GreenShift accelerator graduate (Nahdet El Mahrousa / GIZ), Oct 2026. [public] Wamda, WAYA
- Investors listed by aggregators (unverified): A Ventures Group, Green Shift accelerator (Crunchbase); AUC Venture Lab, Startup Factory (PitchBook). [public] search snippets only; Crunchbase/PitchBook pages blocked
- Press: Wamda, EnterpriseAM, Youm7, followict, Asharq Now, WAYA, Arab Founders, Tribe Techie, Techpression, entarabi, Sharikat Mubasher, Podcast360.

## Unknown / not found publicly
- Exact Mrkoon brand-launch date and the exact date of the first auction (only internal git dates: Mar–Aug 2024).
- Pre-seed and bridge round amounts (undisclosed); whether the $500k round of 2024 closed.
- Independent coverage of the SELECT exhibition in Dammam / Asharqia Chamber (only the LinkedIn post).
- Google Play first-release date (page is JS-rendered; "Updated on Nov 24, 2026" only).
- Names of the Saudi "government associations" partnered in 2026.
- Website About/figures text: mrkoonapp.com is client-rendered, no static text retrievable.

## Quotable lines for on-screen text (with source)
1. **"It's not my core business. And it's a big hassle."** — what 180+ factories told us. (LinkedIn, Shalaby, SELECT Dammam, Nov 2026)
2. **"Scrap is the hidden line in the P&L."** (LinkedIn, Shalaby, Nov 2026)
3. **"One button starts it — and MRKOON finishes every step."** (LinkedIn, Shalaby, Nov 2026 — End-to-End Scrap Management Platform)
4. **"6,500+ companies in Egypt. 1,500+ buyers in Saudi Arabia — in one year."** (LinkedIn, Nov 2026)
5. **"More than 6,500 scrap buyers — one of the largest networks in the market."** (Sharikat Mubasher, GreenShift Summit, Oct 2026)
6. **"20x growth since our first investment."** — Sherif Ramadan, A Ventures (Wamda, Mar 2025)
7. **"10,000+ tonnes of scrap traded. 95%+ transaction success."** (Wamda / WAYA, Mar 2025)
8. **"نحن نوصل البائع بالمشتري في خردة المصانع وشركات المقاولات، من خلال مزادات."** — محمد شلبي (followict، يونيو 2024)
9. **"خردة كانت تُباع بـ 40 ألف جنيه… بيعت بـ 240 ألف عبر المزاد."** (followict، يونيو 2024)
10. **"مركون مبقاش مركون… ده محرك سوق."** (Podcast360، يوليو 2025)
11. **"The market is huge — around four times the size of the Egyptian market."** — Shalaby on Saudi Arabia (Sharikat Mubasher, 2026)
12. **"From Shark Tank to Saudi Arabia."** (editorial line; facts: Youm7 Feb 2024 + Sharikat Mubasher 2026)

## Revision 4 — market problems and definitions (added 2026-12-04)
Short, sourced lines for captions. Problem lines (as said by the founders / press):
1. "10 million tons of scrap and building materials sit stored in Egypt" — the pitch's opening fact. [public] Youm7 28 Feb 2024 https://www.youm7.com/story/2024/2/28/…/6495137
2. Scrap and surplus pile up in company and contractor warehouses with no one whose job it is to sell them — "It's not my core business. And it's a big hassle." [public] Youm7 (Feb 2024) + LinkedIn, Shalaby, Nov 2026 https://www.linkedin.com/company/mrkoon2030/posts/?feedView=all
3. No transparent price: the same lot sold for ~EGP 40k by phone and ~EGP 240k in an open auction. [public] followict 11 Jun 2024 https://followict.news/محمد-شلبي-مركون-تحل-مشاكل-سوق-الخردة/
4. The market is closed and informal: deals through middlemen, resistance from warehouse managers, traders who do not use technology. [public] followict (Jun 2024)
5. Factories digitised everything except scrap: they do not know how much they have, what it is worth, or where it goes — "scrap is the hidden line in the P&L". [public] LinkedIn, Shalaby, Nov 2026
6. Regional groups cannot even decide on scrap locally — approval has to come from abroad. [public] LinkedIn, Shalaby, Nov 2026
7. Sellers need buyers they can trust and payment before goods move; MRKOON's answer is verified buyers, insurance deposits and tracked pay requests. [public] App Store listing ("verified buyers") https://apps.apple.com/sa/app/mrkoon/id6751772934 ; [internal] build.js §2.4
8. Scrap is a traditional sector: "the main challenge is changing behaviour, not raising money". [public] Sharikat Mubasher, GreenShift Summit 2026 https://en.sharikatmubasher.com/media-hub/experts-thoughts/1948
9. Factories we met: 180+ in three years, all with the same story. [public] LinkedIn, Shalaby, Nov 2026

Earliest public definition (Feb 2024, Shark Tank pitch as "Masafa"):
- EN: "An intermediary that lists the scrap and surplus building materials sitting in companies' and contractors' warehouses for auction on an online platform and sells them to traders." [public] Youm7 28 Feb 2024
- AR (Jun 2024 wording): «نحن نوصل البائع بالمشتري في خردة المصانع وشركات المقاولات، من خلال مزادات» [public] followict
- Forbes (Oct 2024): "An online platform that sells scrap and surplus inventory from construction companies and factories through online auctions." [public] https://www.forbesmiddleeast.com/lists/30-under-30-2024/ahmed-mamdouh-ahmed-amir/

Latest public definition (2026):
- "A scrap management platform for factories, construction companies and commercial businesses — from listing and selling to tracking and full traceability reports." [public] Sharikat Mubasher, Oct 2026
- "An End-to-End Scrap Management Platform: one button starts it, and it finishes every step." [public] LinkedIn, Shalaby, SELECT Dammam, Nov 2026
- Store wording (Sep 2025 → today): "A digital platform in the region connecting scrap traders with companies that have surplus materials." [public] App Store

Mirror pair for the video: 2024 "an online auction intermediary for scrap and surplus" → 2026 "an end-to-end scrap management platform" → 2027 (internal vision) "a fully digitised scrap-management ERP for sellers and buyers" [internal] BRIEF.md.

Press images collected for revision 4: see screenshots/press/SOURCES.md (Shark Tank Egypt clip stills, Forbes 30 Under 30 portrait, GreenShift Summit 2026 panel, A Ventures signing).
