# MRKOON Evolution 2024 → 2027 — handover (revision 4, documentary cut)

A 4:31 documentary-style piece with sound: the market problem in noise, "we started from Shark Tank", three years of real footage, people and numbers (tons, buyers, sellers, payouts — **no money**), the 2027 ambition, and the new website at the end. 16:9 1920x1080 30 fps H.264 + AAC. Audience: MRKOON admins and investors first, social second. English captions, Arabic speech subtitled in Arabic + English.

Revisions 1–3 (presentation style, number walls, lanes) are documented in the earlier sections of `brief/QA_REPORT.md` and `brief/STEPS.md`; their code is kept as `video/scenes.rev3.js`, `video/index.rev3.html` and `video/MRKOON_Evolution_2024-2027_rev3.mp4`. The brief for this cut is `brief/REVISION4.md`; the script it follows is `brief/SCRIPT.md`.

## The files

| | |
|---|---|
| Master | `/Users/husseinsalah/Desktop/work/MRKOON/evolution-video/video/MRKOON_Evolution_2024-2027.mp4` — 1920x1080, 30 fps, H.264 CRF 18 + AAC 192 kb/s 48 kHz stereo, **271.0 s (4:31.0)**, 266,831,628 bytes (254.5 MiB) |
| Sharing copy | `video/MRKOON_Evolution_2024-2027_small.mp4` — same picture re-encoded at CRF 22, audio copied, 127,651,815 bytes (121.7 MiB) |
| Silent master | `video/MRKOON_Evolution_2024-2027_silent.mp4` — what `render.js` produces; `mux-audio.sh` muxes onto it |
| Proof | `video/preview.mp4` — 960x540 15 fps (`node render.js --preview`; silent) |
| Scrubber | open `video/preview.html` in Chrome (file://); arrows ±0.5 s, shift ±5 s, space plays (no audio) |
| QA | `brief/QA_REPORT.md` → "Revision 4" |

## Scene list (timestamps in the master)

| Time | Scene / beat | On screen | Sound |
|---|---|---|---|
| 0:00–0:14 | 0a The market problem | 14 phrases pop at random positions in static/scan-lines (Scrap piles up for months … 180 factories. The same story.) | synthesised noise bed −30 → −12 dB, 4 ticks, hard stop 0:14.0 |
| 0:14–0:17 | 0b Black → mark | black, MRKOON mark 0:15, wordmark 0:16.2, light leak | silence |
| 0:17–0:24 | 0c We started from Shark Tank | `start-aventures.jpg` Ken Burns, captions, press insets `sharktank-02.jpg` (0:21) and `sharktank-01.jpg` (0:22.5), credit | silence |
| 0:24–0:34 | 1 Then / Now | split stage: Youm7 Shark Tank still (grey) vs new-website hero (30 %); "2024 · THEN — An online auction intermediary for scrap and surplus materials." / "2027 · NOW → — A full scrap-management ERP for every seller and buyer." / "This is how the first one became the second." | silence |
| 0:34–0:36 | 2 stamp | "2024 · Launch & validate" + ONE line (rev 4e: business and technology merged everywhere; no tech-only lines) | silence |
| 0:36–0:48.5 | 2a The office (SOUND) | clip `office-talk-b` (founder under the TEAM wall), subtitles 0:36.4–0:44; captions "The office, 2024." / "A team that was chosen, not hired." | founder speech |
| 0:48.5–0:54.5 | 2b Chosen, not just hired (SOUND) | clip `stage-chosen-b` (A Ventures stage), subtitle 0:49–0:52.8, "Chosen, not just hired." | stage speech −2 dB |
| 0:54.5–1:06.5 | 2c The first auction (SOUND) | clips `first-auction-a` (0:54.5) + `first-auction-b` (1:00.5), subtitle 0:57.4–1:00.4, captions; freeze → desaturate → push into the laptop → flash | team voices |
| 1:06.5–1:11.5 | 2d What was built | 2024 website + admin products in browser frames; "Our first website. Our first auctions." / "Built from zero. Live within months." (rev 4e: commit counts and dates removed) | silence |
| 1:11.5–1:18.5 | 2e Hero — the market said yes | `office-cheer` clip blurred/slowed behind **~3.4K buyers**; sentence; chips ~850 sellers · ~450 products · ~240 auctions run · ~2.6K payouts handled | silence |
| 1:18.5–1:22.5 | 2f Forbes | `forbes-30u30.jpg`, caption + credit | silence |
| 1:21.6–1:23.6 | 3 stamp (clock wipe) | "2025 · Auctions & buyers" + lines | silence |
| 1:23.6–1:28.6 | 3a The investor doubles down | `aventures-signing-02.jpg` → `-01.jpg`; "March 2025. A Ventures raises its stake." / "20x growth since our first investment." — Sherif Ramadan; glitch cut | silence |
| 1:28.6–1:34.6 | 3b The engine room | 2025 admin auctions + pay requests (cropped); "Every bid, every payout — tracked in one place." / "~2.4K payouts handled this year." | silence |
| 1:34.6–1:42.6 | 3c The first inspection (SOUND) | clip `first-inspection` full-bleed, subtitle 1:38.6–1:42.2; screen shrinks into a phone | room + "أول طلب معاينة" −3 dB |
| 1:42.6–2:02.6 | 3d The app arrives (rev 4e, 20 s) | dark scrim + flash + pop stamp "SEPTEMBER 2025 · THE APP / MRKOON, in your pocket. / Launched on the App Store and Google Play."; three 2025 phones rise; four highlights each spotlighting one phone (A smooth experience · Easy access, everywhere · Live bidding · Instant alerts); then both store cards (`app-2025-ios-store-1.jpg`, `app-2025-android-store-5.jpg`) with "DOWNLOAD / On both stores." and chips "App Store · iPhone & iPad" / "Google Play · 5K+ downloads" | silence |
| 2:02.6–2:09.6 | 3e Hero — the tons | **~14K tons**, "~14,000 tons found a buyer in 2025.", scoreboard "SINCE LAUNCH · END OF 2025" (cumulative, same metrics as 2024, NEW tags on auctions sold and cars) | silence |
| 2:08.4–2:24.4 | 4a Entry (rev 4e, 16 s) | black; "2026" stamp FIRST with one merged line (app, sellers, WhatsApp/OCR/AI tags, Saudi); "2026 · the highlights" seven numbered lines cascade; flash → new app phone flies in with green glow ("The app / A new design." …); flash → 2026 website flies in with perspective ("The website, rebuilt with it.") | silence |
| 2:24.4–2:34.4 | 4a-5 The big move | the 2026 phone rises and flies into the twelve-phone grid; "September 2026. / The app becomes the market."; dark scrim + pop stamps "THE BIG MOVE / Every buyer. One app." then "Access everywhere. / With ease — from your mobile." | silence |
| 2:06.4–2:13.4 | 4b Egypt | `expo-booth.jpg` Ken Burns + `office-selfie.jpg` polaroid; "Egypt. 6,500+ companies in the network." / "Egypt Infrastructure Expo, 2026." | silence |
| 2:13.4–2:20.4 | 4c Saudi Arabia | `saudi-vest.jpg` + live-auction home phone; "Saudi Arabia. Live since early 2026." / "1,500+ buyers in one year." / "Four times the size of the Egyptian market." | silence |
| 2:20.4–2:28.4 | 4d Hero — the final 30 seconds | final-30 phone, big 30 → 27 counter, ring pulse, captions | tick 1 Hz −20 dB (2:20.7–2:28.7) |
| 2:28.4–2:38.4 | 4e The sellers get a home | portal dashboard + cascade add product / warehouses / users / products; "February 2026. The Seller Portal." / "The seller’s own desk." then five BIG feature stamps over the screens (01 Products · 02 Warehouses · 03 Team & permissions · 04 Inspections · 05 AI tags every photo, each with one line; `.stamp` style, dark full-frame scrim) — rev 4c per user request | silence |
| 2:38.4–2:50.4 | 4f "Will you invest?" (SOUND) | clip `summit-panel-b` 2:38.4–2:47.4, subtitle 2:39–2:45.7, then `greenshift-signing.jpg`; "GreenShift Summit, Cairo · October 2026." / "12 green scale-ups graduate. MRKOON is one of them." | panel speech |
| 2:50.4–2:53.7 | 4g The sign on the wall (ambient) | clip `office-sign`, "Home." | street ambience −12 dB |
| 2:53.7–3:02.4 | 4h Hero — the tons, doubled companies | **~20K tons**, "~20,000 tons move through the app in 2026 — 35 companies selling, up from 15.", chips ~860 sellers · 2.3x / ~3.8K buyers · +84% / ~700 products · 2x / ~3.7K payouts handled · +57% / 61% of auctions sold, up from 44% / 9 products live; ghosted phone grid | silence |
| 3:01.6–3:10.6 | 5A Three years in | montage (office-talk snap → inspection snap → vest photo, grey 25 %); **+43K tons**, "+43,000 tons of scrap found a new life.", chips +9.3K buyers · +2.1K sellers · +1.5K products listed · +8.7K payouts handled | silence |
| 3:10.6–3:19.6 | 5B Cars | **≈ 5,500 cars**, 100-car array, "The CO₂ of ≈ 5,500 cars taken off the road for a year.", footnote "+25K t CO₂ · 4.6 t CO₂ per car per year (US EPA)", chips +20K commits · +1.1K releases · 3 → 4 → 9 products live; icons drift up into a green leak | silence |
| 3:19–3:22.6 | 6 stamp | green "2027 →" + lines | silence |
| 3:22.6–3:27 | 6a What everyone knows | the auction phone alone, rotating; "Everyone knows MRKOON as an auction." / "That was the first step." | silence |
| 3:27–3:35 | 6b One button | blurred new admin home in 3D, pulsing START; "One button starts it." / "The system finishes every step." | silence |
| 3:35–3:49 | 6c The modules | words only (user rev 4c): 14 numbered word cards orbit the mark on two staggered rings — List product · AI detection · Pricing engine · Live inspections · In-app calls · Live bidding · Automated notifications · Dashboard control · Smart tracking · Trucks & weights · Secure payouts · CO₂ certificates · Helpful reporting · Team & roles; captions "From the first photo to the last payout." → "The full cycle. One platform." | silence |
| 3:49–3:57 | 6d New year, new shape | "New year. New shape." / "A full business." then flash → the new website in FULL COLOUR flies in (perspective, green glow, no grey filter, no scrim over it), scrolling; "It starts with our own website." / "From the warehouse gate to the recycler’s scale. Every ton, digitised." | silence |
| 3:57–4:05 | 6e The mirror returns | Shark Tank still left, divider slides; "2024 · An online auction intermediary for scrap and surplus." / "2027 → · A full scrap-management ERP for every seller and buyer." / "Ambitious. Still vague on purpose. Already being built."; flash to white | silence |
| 4:05–4:21 | 7a Today — the new website | scroll recording f0030 → f0455 at 1.25x in a browser frame, tilts at 4:16.5 while three phones rise; "Today. A new website for companies and traders." / "Egypt · Saudi Arabia · Arabic and English." / "mrkoonapp.com" | silence |
| 4:21–4:31 | 7b Outro | wordmark, "Digitising scrap, end to end.", "mrkoonapp.com · Egypt · Saudi Arabia", credit "Photos: Shark Tank Egypt / CBC · Forbes Middle East · A Ventures"; fade to black 4:29.5 | silence |

Scene starts (ms, from `render.js`): open 0 | thennow 24000 | y2024 34000 | y2025 81600 | y2026 116400 | totals 181600 | y2027 199000 | today 245000. The year rail (2024·2025·2026·2027) runs under every chapter.

## Numbers on screen (all from `data/numbers.json → rev4`; no money)

| Time | On screen | Key / source |
|---|---|---|
| 0:14 | 180 factories (cold-open phrase) | `public.factories_visited` — LinkedIn, Shalaby, Nov 2026 |
| 1:06 | ~2.2K commits · first commit 17 March 2024 | `engineering.per_year.2024.commits`, `per_repo` first commits |
| 1:11 | ~3.4K buyers; ~850 sellers · ~450 products · ~240 auctions run · ~2.6K payouts handled | `rev4.years.2024` (buyers 3,437; sellers 847; products chart read; auctions Ended 242; pay requests 2,628) |
| 1:31 | ~2.4K payouts handled this year | `rev4.years.2025.payouts` (2,362) |
| 1:43 | App Store v1.0 · 11 Sep 2025 · Google Play 5K+ downloads | HISTORY.md (Apple / Google store pages) |
| 1:51 | ~14K tons; ~160 auctions sold · 15 companies selling · ≈ 2,100 cars off the road · ~580 releases | `rev4.years.2025` (14,137 t; sold 158; 15; 9,481 t CO₂ / 4.6; tags 575) |
| 2:08 | 6,500+ companies in the network | `public.egypt_network_companies` — LinkedIn |
| 2:15 | 1,500+ buyers in one year; "Four times the size of the Egyptian market." | `public.saudi_buyers_one_year`; Sharikat Mubasher 2026 |
| 2:21 | 30 → 27 seconds | the real app screen (`app-2026-live-final30`) |
| 2:45 | "more than 6,500 companies" (spoken) | summit transcript; matches the public claim |
| 2:48 | 12 green scale-ups graduate | Wamda 28 Oct 2026 |
| 2:54 | ~20K tons; 35 companies selling, up from 15; ~860 sellers · 2.3x; ~3.8K buyers · +84%; ~700 products · 2x; ~3.7K payouts handled · +57%; 61% of auctions sold, up from 44%; 9 products live | `rev4.years.2026`, `growth.*`, `engineering.per_year.2026.platforms_live` |
| 3:04 | +43K tons; +9.3K buyers · +2.1K sellers · +1.5K products listed · +8.7K payouts handled | `rev4.cumulative` |
| 3:13 | ≈ 5,500 cars; +25K t CO₂ · 4.6 t per car per year (US EPA); +20K commits · +1.1K releases · 3 → 4 → 9 products live | `rev4.cumulative`, `_meta.assumptions.co2_note`, `engineering.cumulative` |

2027 (3:19–4:05) shows no figures. The 2024 tons/CO₂/companies half-rule still underlies +43K t and ≈ 5,500 cars (see caveats). Hero count-ups are driven by `hero(sc, {n, pre, unit})` in `scenes.js`; the chip strings are literals — search `scenes.js` for the old value when a number changes, then `node render.js && bash mux-audio.sh`.

## Quotes on screen and their sources

| Time | Arabic (subtitle) | English (subtitle) | Source |
|---|---|---|---|
| 0:36.4–0:44 | «ده عامل مهم جداً بيأكد على نجاح الشركة… كل حاجة ماشية، وإن شاء الله تبقى أحسن كمان» | "That's what proves the company will make it… everything is moving, and it will only get better." | `screenshots/2024/videos/important-use-it.mp4` src 15.5–28 s; transcript lines 16–23 s (`screenshots/transcripts/2024__videos__important-use-it.txt`) |
| 0:49–0:52.8 | «إن انت كل يوم بتصحى علشان انت بتحب تشتغل في مركون» | "You wake up every day because you love working at MRKOON." | `…/WhatsApp Video 2026-09-23 at 17.23.29.mp4` src 20.5–26.5 s; transcript 21.0–24.5 s |
| 0:57.4–1:00.4 | «خلاص بقى… خلاص… ثواني!» | "That's it… seconds left!" | `…/first auction 2024.mp4` src 38–44 s; transcript 40.9–42.9 s |
| 1:38.6–1:42.2 | «أول طلب معاينة» | "The first inspection request." | `screenshots/2025/videos/first inspection.mp4` src 0–8 s; transcript 4–8 s |
| 2:39–2:45.7 | «النهارده… أكتر من ستة آلاف وخمسمية شركة» | "Today… more than 6,500 companies." | `screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4` src 43–50.5 s; transcript 42–50 s (ASR garbled around it; the figure matches the public claim) |
| 0:04–0:06 | — | "It's not my core business." / "And it's a big hassle." | LinkedIn, Shalaby, SELECT Dammam Nov 2026 (HISTORY.md quotable line 1) |
| 1:25 | — | "20x growth since our first investment." — Sherif Ramadan, A Ventures | Wamda 4 Mar 2025 (line 6) |
| 2:17 | — | "Four times the size of the Egyptian market." | Sharikat Mubasher 2026 (line 11) |
| 3:30 | — | "One button starts it." / "The system finishes every step." | LinkedIn, Shalaby, Nov 2026 (line 3) |
| 0:26 / 3:58 | — | "An online auction intermediary for scrap and surplus materials." | Youm7 28 Feb 2024 / Forbes ME Oct 2024 wording (HISTORY.md "earliest public definition") |

Press photos and their credits: `screenshots/press/SOURCES.md` (Shark Tank stills: Youm7 / CBC YouTube Short; Forbes ME 30U30 portrait; A Ventures signing photos: Wamda / WAYA; GreenShift still: WAYA). Cleared for internal / investor use with on-screen credit, not for paid advertising.

## Assets

| Kind | Where | Built by |
|---|---|---|
| Clip frame sequences (11 windows, 30 fps JPEG q4) | `video/assets/clips/<slug>/f0001.jpg…` — office-talk, office-talk-b, stage-chosen, stage-chosen-b, first-auction-a, first-auction-b, office-cheer, first-inspection, summit-panel, summit-panel-b, office-sign | `screenshots/media-build.sh clips` (windows in `screenshots/MEDIA.md`) |
| Clip audio (48 kHz stereo WAV, loudnorm −16 LUFS / −1.5 dBTP, 0.3 s fades) | `video/assets/audio/<slug>.wav` | `media-build.sh audio` |
| Snaps (stills from the videos) | `video/assets/snaps/<slug>-NN.jpg` | `media-build.sh snaps` |
| Photos | `video/assets/img/start-aventures.jpg, expo-booth.jpg, office-selfie.jpg, saudi-vest.jpg, greenshift-signing.jpg, sharktank-01/02.jpg, forbes-30u30.jpg, aventures-signing-01/02.jpg, greenshift-summit.jpg` | `media-build.sh photos` from `screenshots/start.jpeg`, `screenshots/2026/*.jpeg`, `screenshots/press/` |
| Money-masked screenshots (UNUSED since rev 4b) | `video/assets/img/*-m.jpg` kept on disk only; the user asked for no blurring of product data, so scenes.js references the originals | — |
| New-website scroll | `video/assets/web-scroll/f0001–f0455.jpg` (1200x768, 30 fps from `screenshots/2026/app/website.mov`); unblurred since rev 4b (user rule: no masking); the blurred variants are not kept | media build + QA (`scratchpad/qa-collector/band3.sh`) |
| Clip metadata | `video/clips.js` (`window.CLIPS = {slug: {frames, fps, w, h}}`) | video agent |
| Earlier screenshots | `video/assets/img/2024-*, 2025-*, 2026-*, app-*` | revisions 1–3 (see `screenshots/INDEX.md`) |

Note: `app-2025-home.jpg` and `app-2025-product.jpg` are swapped relative to INDEX.md (the file named "product" is the home screen); the cut uses `app-2025-home-m.jpg` as the masked product page and `app-2025-product-m.jpg` as the masked home.

## Audio pipeline

1. `video/audio-cues.json` — one entry per sound: `{clip, wav, srcStart, duration, dstStart, gainDb}` for real clips; `{synth: "noise"|"ping"|"tick", duration, dstStart, gainDb}` for the synthesised sounds. `dstStart` is **filled from the timeline**: `node render.js --cues` writes it from `window.CUES` in `scenes.js` (each cue = scene start + beat offset), so picture and sound can never drift.
2. `bash mux-audio.sh [in.mp4] [out.mp4]` — `mux-cues.js` turns the cue list into an ffmpeg filter graph (per cue: `aresample`, `volume`, `adelay`; noise bed = brown `anoisesrc` + low drone + white-noise ticks with a −30 → −12 dB ramp and a 0.12 s fade before 14.0 s; ping/tick = `aevalsrc` sines), `amix` of all cues, `alimiter` 0.95, `apad`/`atrim` to the video length; muxed as AAC 192 kb/s, video copied. In-place by default: the silent input is kept as `*_silent.mp4`.
3. Order after any picture change: `node render.js` (writes the silent master) → `bash mux-audio.sh` → optionally the sharing copy: `ffmpeg -i MRKOON_Evolution_2024-2027.mp4 -c:v libx264 -crf 22 -preset medium -pix_fmt yuv420p -c:a copy -movflags +faststart MRKOON_Evolution_2024-2027_small.mp4`.

Current cues (s): noise 0–14 · office-talk-b 36.0 (12.5 s) · stage-chosen-b 48.5 (6 s, −2 dB) · first-auction-a 54.5 (6 s) · first-auction-b 60.5 (6 s, −1 dB) · first-inspection 94.6 (8 s, −3 dB) · ping 126.4 · tick 140.7 (8 s, −20 dB) · summit-panel-b 158.4 (7.5 s) · office-sign 170.4 (3.32 s, −12 dB). Everything else is digital silence (full headroom for a music bed).

**Adding a music bed** (ducked under the speech windows):

```bash
cd video
/opt/homebrew/bin/ffmpeg -y -i MRKOON_Evolution_2024-2027.mp4 -stream_loop -1 -i /path/to/music.mp3 \
  -filter_complex "[1:a]atrim=0:271,afade=t=in:st=14:d=2,afade=t=out:st=269:d=2,volume=-18dB[m];[0:a]asplit[v][sc];[m][sc]sidechaincompress=threshold=0.02:ratio=8:attack=50:release=600[md];[v][md]amix=inputs=2:normalize=0[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest MRKOON_Evolution_2024-2027_music.mp4
```

(`st=269` = duration − 2 s; start the bed at 0:14 so the noise opening stays clean.)

## How to re-cut a clip (new window or new quote)

1. Pick the window in the source video (`screenshots/<year>/videos/…`) — `screenshots/transcripts/<file>.txt` gives segment timestamps; `ffmpeg -i SRC -af silencedetect=n=-28dB:d=0.35 -f null -` lists sentence boundaries.
2. Edit the slug's row in the window table at the bottom of `screenshots/media-build.sh` (`slug|source|srcStart|srcEnd|p|l`), then `screenshots/media-build.sh clips <slug>` and `screenshots/media-build.sh audio <slug>` → new `video/assets/clips/<slug>/` and `video/assets/audio/<slug>.wav`. Update `video/clips.js` (frame count = seconds × 30) and the `duration`/`srcStart` of the slug in `video/audio-cues.json`.
3. In `scenes.js` the beat is `portraitBeat(sc, '<slug>', start, end, {...})` (portrait, blurred backdrop) or `clip('<slug>', {fit:'cover', fw, fh})` + `play(...)` (landscape); keep `end − start ≤ clip length`. The sound start is the `dst` of that slug in `window.CUES` (bottom of `scenes.js`).
4. `node render.js --cues` (refreshes `dstStart`) → `node render.js` → `bash mux-audio.sh`.

## How to change a subtitle or caption

- Subtitles: `sub(sc, 'Arabic', 'English', startMs, endMs)` — local scene time; e.g. 2024 office subtitles are at `A0 + 400 … A0 + 3600` and `A0 + 3600 … A0 + 8000` in `Scene('y2024', …)`. Keep ≤ 2 lines; Arabic is set in Tajawal (loaded in `index.html`), English in Inter; the box is bottom-centred and sits above the rail.
- Captions: `cap(sc, 'text', startMs, endMs, {x, y, w, cls: 'big'|'sm'|'ey'|'q'|'xs', align, per})` — typewriter speed `per` ms/char (default 26). Cold-open phrases are the `PH` array in `Scene('open')`; chapter lines are the `stamp(..., {line, biz, tech})` options.
- After editing: `node render.js` then `bash mux-audio.sh`. To preview one frame: `node render.js --stills 57.4,160` (writes `video/stills/`).

## How to re-render

```bash
cd /Users/husseinsalah/Desktop/work/MRKOON/evolution-video/video
/Users/husseinsalah/.nvm/versions/node/v22.21.1/bin/node render.js --preview   # 960x540 15 fps proof, ~2 min
/Users/husseinsalah/.nvm/versions/node/v22.21.1/bin/node render.js             # 1920x1080 30 fps silent master, ~7 min (8,130 frames)
bash mux-audio.sh                                                               # soundtrack from audio-cues.json → AAC, in place
```

Needs Node 22, Playwright/Chromium (resolved from `mrkoon-seller-automation/node_modules`), ffmpeg 7+ at `/opt/homebrew/bin/ffmpeg`, Inter + Tajawal from Google Fonts on first run. `render.js` writes ~1.3 GB of JPEG frames into `video/frames/`; delete after encoding (`rm -rf video/frames video/stills`).

## Known caveats

- **Money is masked, not absent from the sources.** The screenshots and the website recording contain amounts; the cut shows only masked copies (`*-m.jpg`, blurred `web-scroll` frames). Any new screenshot or recording must be checked (`grep` the captions; look at the frames) before use. `2026-portal-products.jpg` still shows bare image badges "1,000 / 980 / 5,880" (no unit).
- **2024 half-rule** (tons 7.1K, CO₂ 4.7K t, ~8 companies = half of 2025) is still inside +43K t and ≈ 5,500 cars.
- **Transcripts are ASR (whisper large-v3-turbo via mlx-whisper), approximate**; the five subtitled lines were verified by context, the rest of the "first auction" transcript is noise. The summit line's Arabic was cleaned by hand.
- **Press images** are cleared for internal/investor use with credit (SOURCES.md), not for paid ads. The Shark Tank still is 550x289 (grainy by design).
- `important-use-it.mp4` is stored landscape with a −90° rotation flag; it is handled as portrait (MEDIA.md).
- The website recording shows the mouse pointer; the "4 steps" demo phones and the dashboard mock are a product demo, not live data.
- Public vs system numbers (6,500+ companies / 1,500+ Saudi buyers vs ~9.3K buyers / ~2.1K sellers registered) are shown with their own wording and never added together.
- 9:16 would need a re-layout (text left / devices right, grid of phones, split Then/Now), not a crop.


## Revision 4e (2026-12-06) — timeline after the changes

Scenes now run: open 0:00–0:24 · then/now 0:24–0:34 · 2024 0:34–1:22.5 · 2025 1:21.6–2:09.6 · 2026 2:08.4–3:30.4 · totals 3:29.6–3:47.6 · 2027 3:47–4:33 · today 4:33–4:59. Total **4:59**. Every 2026 beat after 4a is shifted by +16 s (`SH` in `scenes.js`), and the 2025 beats after 3d by +12 s; audio cue starts were refreshed with `node render.js --cues`.

Changes in this revision (all from the user's notes of 2026-12-06):
- No tech-only information anywhere: commit counts, first-commit date, releases, "API" and the separate BUSINESS / TECHNOLOGY lines are gone. Each year stamp has one merged line; 2026's names WhatsApp, OCR and AI tags as business levers.
- 2025: the app launch is a 20 s dramatic beat with four highlights and a "both stores" close (App Store · Google Play 5K+). The App Store download count is not public; add it to the chip if known.
- 2026: the year is announced before any 2026 visual; seven highlights; the new app design and the 2026 website each get a flash-and-fly-in entry like the 2027 website beat.
- One cumulative scoreboard (`board()` helper, "SINCE LAUNCH · END OF <year>") replaces the per-year chips at the 2024, 2025 and 2026 heroes: same metrics in the same order every year, values only grow, new metrics carry a NEW tag. Values: 2024 ~3.4K buyers · ~850 sellers · ~450 products · ~240 auctions run · ~2.6K payouts · ~7.1K tons · ~8 companies; 2025 ~5.5K · ~1.2K · ~800 · ~600 · ~5.0K · ~21K t · 15 companies + NEW ~160 auctions sold, ≈ 3,100 cars; 2026 ~9.3K · ~2.1K · ~1.5K · ~820 · ~8.7K · ~43K t (Egypt + Saudi) · 35 companies · ~290 sold · ≈ 5,500 cars + NEW 2 countries. Sources: `data/numbers.json` per-year `exact` values summed (tons 7,069 + 14,137 + 19,818 + Saudi 2,480; CO₂ 4,740 + 9,481 + 9,197 + 2,081 = 25.5K t ÷ 4.6).
- Totals: the CO₂ sentence shortened so it no longer wraps into the footnote; the "commits / releases" chips replaced by "Website → app → seller portal · Egypt → Saudi Arabia · 35 companies selling".


## Revision 4f (2026-12-06) — new material from `mrkoon data/`, team photos, clean audio, fewer glitches

Timeline: open 0:00–0:27.5 · then/now 0:27.5–0:37.5 · 2024 0:37.5–1:26 · 2025 1:25–2:40 · 2026 2:38.5–4:18.5 · totals 4:17.7–4:35.7 · 2027 4:35–5:29 · today 5:29–5:55. Total **5:55**.

New clips (`screenshots/media-build.sh`, source folder `mrkoon data/`; catalogue + transcripts in `screenshots/newmedia/MEDIA2.md`):
| Slug | Source window | Where | Sound |
|---|---|---|---|
| shark-handshake | shaking-seen-shark-tank.mp4 6.0–13.0 | 0c after `start-aventures.jpg` (0:20.5–0:27.5): "Five sharks. One handshake. A deal." | studio applause −7 dB |
| cofounder-turning | co-founder speech 96.0–104.2 | 3a2 (1:32–1:40) "Half an hour was a turning point for a whole business that rose from zero in eighteen months." | clean lapel mic |
| cofounder-6000 | co-founder speech 114.0–122.9 | 3a2 (1:40–1:49) "more than six thousand scrap traders… factories that buy and factories that sell" | clean |
| launch-countdown / launch-cheer | launch-website-2025.MOV 9.0–12.0 / 15.5–22.0 | 3b2 (1:55–2:04.7) "Three… two… one!", site loads, team cheers | office crowd −3 dB |
| mega-capacity | mega-project.mp4 29.0–37.9 | 4c2 (3:27.5–3:36.4) Ahmed on site in Yanbu + `gal-ksa.jpg` card | outdoor, denoised |
| what-is-mrkoon | important-what-is-mkroon.mp4 14.4–22.5 | 6a2 (4:43–4:51) the spoken definition on stage in Saudi Arabia | room echo, denoised |
| ops-walk / ops-load | operations.mp4 8–12 / 36–42 | totals, dimmed grey under "+43K tons" | muted (music only) |

Photos (`video/assets/img/`): `gal-forbes-2024.jpg` card in 2f; `gal-sherif-ramadan.jpg` card in 3a; the people wall 4b2 (3:11.5–3:20.5) with seven gallery cards (Ayman Abbas, Hany Aman, Sherif Ramadan, Scatec, GreenShift, KSA, Forbes) then `team-faces-2.jpg` full-bleed "The team."; `gal-ksa.jpg` in 4c2. `team-faces-1.jpg` and `material-sold.jpg` are converted but unused.

Audio: every voice clip (old and new) now goes through `highpass=f=90, afftdn=nf=-28:nr=14:tn=1, loudnorm` (noise floor −3 to −13 dB lower on the old WhatsApp clips; originals in `video/assets/audio-raw/`). Music-only clips are muted.

Glitches: cold-open static/scan/tear halved and the text jitter reduced; the hard glitch cut at the investor beat and the one-frame grey flash in 2026 removed; the two low-res Shark Tank press stills dropped from the open (the real footage replaces them). The sharing copy is now written with `-movflags +faststart` (the master already had it). If playback still stutters, play the `_small.mp4`: same picture at half the bitrate.

Note: the handshake footage carries the broadcaster's burned-in caption bar with the on-air offer (5 M EGP for 50 %). It is public TV footage, not our caption; crop it (`fh` larger, `top` offset) if it must go.

## Revision 4g — narrator voice-over + transcript (2026-12-06)

- **Voice-over**: 49 narrator lines, synthesised offline with Kokoro (mlx-audio, voice `af_heart`) from `video/voiceover.json`
  (`t` = start, `end` = latest allowed end; `say` = pronunciation override, e.g. `[Markoon](/mɑɹkˈun/)`).
  `video/vo-build.py` synthesises each line, trims silence, speeds a line up (max 1.2x) only if it does not fit its window
  (all 49 fit at 1.0x), normalises to −16 LUFS like the interview clips, writes `video/assets/audio/vo/NN-id.wav`,
  replaces the `vo-*` entries in `audio-cues.json`, and writes `TRANSCRIPT.md` + `MRKOON_Evolution_2024-2027.srt`.
  Run: `<scratchpad>/vo/venv/bin/python -I vo-build.py` then `bash mux-audio.sh MRKOON_Evolution_2024-2027_silent.mp4 MRKOON_Evolution_2024-2027.mp4`.
- Narration never overlaps on-camera speech (checked against `video/oncamera.json`); background cues under narration were ducked
  (first-auction-b −6 dB, launch-cheer −7, first-inspection −4, cold-open noise −5, office-sign −14).
- **Transcript**: `video/TRANSCRIPT.md` (timecoded table: narrator + on-camera speech with Arabic original), `video/MRKOON_Evolution_2024-2027.srt`,
  and the same SRT embedded as a soft (switch-on) English subtitle track in both MP4s.
- Picture unchanged from rev 4f (no re-render; audio remuxed onto `_silent.mp4`). Previous master kept as `MRKOON_Evolution_2024-2027.rev4f-noVO.mp4`.
- Voice alternatives available in Kokoro: `am_michael`, `bm_george` (male), `bf_emma`, `af_bella` (female) — change `voice` in voiceover.json and rebuild.

## Revision 5 — Arabic edition, rebuilt in Remotion (2026-12-30)

Decisions (Ahmed): whole film in Egyptian colloquial Arabic, Arabic only (English stays in git history and `video/*.rev4g-en.*`), Western digits, female narrator.
- HTML edition localised first (`video/scenes.js` + `index.html`, RTL via right-anchored positioning, Tajawal, no letter-spacing) — kept as a fallback.
- Then rebuilt as a Remotion project (`remotion/`) using the Remotion agent skills; see HANDOFF.md. Output `remotion/out/MRKOON_Evolution_AR.mp4`.
- Narration script for the client's own recording (AI Studio): `brief/VOICEOVER_AR_SCRIPT.md`. Placeholder narration = edge-tts `ar-EG-SalmaNeural`.
