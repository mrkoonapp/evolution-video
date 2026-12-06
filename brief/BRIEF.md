# MRKOON Evolution Video — shared brief (2026-12-03)

Owner: Ahmed Amir (a.amir@mrkoonapp.com). Project root: /Users/husseinsalah/Desktop/work/MRKOON/evolution-video/
Folders: data/ (raw KPI screenshots + numbers.json), screenshots/ (product screenshots per year), history/ (LinkedIn/company story), video/ (scenes + render), brief/ (this file + collected notes).

## Story (user's words, condensed)
- Pre-2024 / 2024: launch and validate MRKOON as a company; prove we can operate it. Numbers from the system.
- 2025: evolved the system a lot, enhanced it, focused on the AUCTION and the BUYERS.
- 2026: kept focusing on buyers and the mobile APPLICATION; moved all actions into the app; started focusing on SELLERS and their dashboard (seller portal).
- 2027: not just an online auction — a full ERP system for scrap management. Focus on buyers and mainly sellers; dashboard control over everything; digitizing everything; growing. Keep it AMBITIOUS BUT VAGUE: "everyone knows MRKOON as an auction system → it becomes a fully digitized scrap-management ERP that helps all sellers and buyers".

## Format
- Presentation video, 16:9, 1920x1080, MP4 (H.264). Audience 1: MRKOON admins + investors. Audience 2: social media / interested clients. English primary (Arabic names/terms fine).
- Use APPROXIMATE numbers (user asked explicitly): round to 2 significant figures, prefix with "~" or "+".

## Raw numbers read from admin KPI dashboard screenshots (data/*.png)
Per-year filter in admin dashboard ("Registered" = registered in that period; "Total Active" is cumulative = 2,100 buyers / 321 sellers):
| Year | Buyers registered | Sellers registered | Products listed (EG+SA) | Auctions done | Auctions succeeded / sold | Top categories (EGP) |
| 2024 | 3,437 | 847 | ~450 | ~250 (total 257) | 0 (pre-sale phase) | no data |
| 2025 | 2,057 | 374 | ~350 | ~350 (total 400) | ~150 (sold 158) | cartoon 93.0M, metal 16.3M, plastic 9.9M |
| 2026 | 3,778 | 858 | ~600 EG + ~130 SA | ~230 (total 471) | ~130 (sold 133), inspection 77 | cartoon 59.8M, metal 59.2M, wood 14.0M |
Cumulative registered: buyers ≈ 9,300; sellers ≈ 2,100. Pay requests: 2,628 (2024), 2,362 (2025), 3,718 (2026).

Sales / transfers ("النقلات" page, data/sales-*.png):
| Scope | Total sales | CO2 (t) | Quantity (tons) | Companies |
| Egypt 2024 (= half of 2025, per user) | ~63M EGP | ~4,700 | ~7,000 | ~8 |
| Egypt 2025 | 126.18M EGP | 9,480.62 | 14,137.17 | 15 |
| Egypt 2026 | 154.5M EGP | 9,196.59 | 19,818.26 | 35 |
| Saudi, all years | 2.18M SAR | 2,080.77 | 2,479.7 | 3 |

## Company story seed (LinkedIn post, Arabic, SELECT exhibition Dammam, co-founder Eng. Mohamed Shalaby)
Over the last 3 years sat with 180+ factories and large companies; recurring line "It's not my core business. And it's a big hassle." Factories digitized everything except scrap: no idea how much scrap they have, what it sells for, where it goes — scrap is the hidden line in the P&L. Regional groups need approval from abroad for scrap decisions. MRKOON was built for this and became an End-to-End Scrap Management Platform: one button starts it and it finishes every step. Network: 6,500+ specialised companies in Egypt and 1,500+ buyers in Saudi Arabia in one year.
Company LinkedIn: https://www.linkedin.com/company/mrkoon2030/posts/?feedView=all

## Code repos (local, full history) — for screenshots
mrkoon-frontend (website, Next.js, since 2024-03), mrkoon-admin (dashboard, Vite/React, since 2024-03), mrkoon-backend (Laravel, since 2024-03), mrkoon-app (React Native/Expo, since 2025-02), mrkoon-portal (seller portal, Vite/React, since 2026-02). All under /Users/husseinsalah/Desktop/work/MRKOON/. Do NOT modify these repos' working trees; use `git worktree add` into evolution-video/screenshots/wt-* or scratch dirs.
Existing assets: business-plan-source/shots (app screenshots), business-plan-source/img (diagrams), screenshots/ (store screenshots), App icon 512.png, Cover.png, products/ (category images).
