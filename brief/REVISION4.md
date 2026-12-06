# Revision 4 brief — "documentary, not presentation" (2026-12-04)

Owner: Ahmed Amir (CTO). All paths under `/Users/husseinsalah/Desktop/work/MRKOON/evolution-video/`.
Everything from revisions 1–3 (`BRIEF.md`, `README.md`, `STEPS.md`, `QA_REPORT.md`, `data/numbers.json`, `history/HISTORY.md`) still applies unless overridden here.

## The user's feedback, translated and interpreted

Arabic notes (verbatim intent):
1. **Add several sentences about the problems in the market** (scrap sits in factories, no transparent price, no trusted buyers, cash/collection risk, manual paperwork, hidden loss in the P&L, no data). Use HISTORY.md quotes + BRIEF problem lines.
2. **An old, early definitional sentence of what MRKOON is, mirrored by the modern one** — e.g. 2024: "An online auction intermediary for scrap and surplus materials" (the Shark Tank pitch) vs 2027: "A full scrap-management ERP".
3. **Add a photo of the team from Shark Tank** (Feb 2024, CBC season 2, founders Mohamed Shalaby and Ahmed Mamdouh). We do not have one locally; see "Shark Tank photo" below.
4. **Remove the body text of things; replace with captions taken from the videos and the team's words, everywhere.** Long paragraphs go; short quoted lines (from transcripts and HISTORY.md quotable lines) stay, as documentary captions / pull-quotes.
5. **Clips from the videos with people talking (with sound).** The master must now carry audio: the chosen clips play with their original speech; everything else is silent (music bed can be muxed later; leave headroom).
6. **Focus on quantity (tons), tags and support; remove the money.** No EGP / SAR figures anywhere. Hero numbers become tons traded, CO₂ / cars, tags, registered buyers/sellers, companies, products/auctions, pay requests handled (support), commits/releases (tech).
7. **The 2026 entry must be nicer, and show the traders moving to the application.** A real transition: 2025 web auctions → 2026 phones in traders' hands (use the 2026 app screens + the live-auction hero + the "MRKOON Plus" field vest photo).
8. **The Saudi and Egypt screens change** — swap/refresh the two country screens (use the new website / portal captures, the Saudi vest photo, the Egypt Infrastructure Expo team photo; do not reuse the revision-3 country cards as-is).
9. **The transformation (2027) needs more work** — longer, more cinematic, the "from auction to ERP" idea must land (modules, dashboard, digitised everything), still with no numbers.
10. **Remove the website beat from 2026 and put it at the very end** (after 2027, as the final "today / go see it" beat before the outro).

English notes:
- "I have added more videos and screenshots … take from it some snaps" → every video in `screenshots/*/videos/` and every new jpeg in `screenshots/2026/` and `screenshots/start.jpeg` must appear (as a playing clip with sound or as a still/snap).
- "a huge change and transition and entry for our start and 2026 and 2027 with the new website design as start" → the cold open, the 2026 entry and the 2027 entry get big designed transitions, and the visual language of the whole piece is taken from the NEW website design (`screenshots/2026/app/website.mov` frames in `video/assets/web-scroll/`): its colours, type feel, card radius, green accents, dark/light rhythm.
- "it is made like a presentation; I need it more attractive, with feelings, emotions, exciting moments and transitions" + "documentary style, not just informative" → real footage first, UI second, numbers third. Handheld clips, people's faces, the office, the stage, the field. Captions in a documentary register (short, present tense, no bullet boards). Slow push-ins (Ken Burns) on photos, film grain, letterbox allowed, light leaks / flash cuts on beats, typewriter / reveal captions, sound from the clips.
- Opening: "many issues pop up on random spaces, enlarging them, and some noise, then MRKOON comes" → cold open = dark stage, market-problem phrases pop in at random positions, each scaling up, overlapping, with visual noise/static/glitch and a rising audio noise bed (synthesised with ffmpeg `anoisesrc`/`aevalsrc`, no copyrighted music), culminating in a hard cut to black → the MRKOON mark → `screenshots/start.jpeg` (A Ventures + MRKOON signing wall photo; the user calls this the "start" image) with the line "We started from Shark Tank" (Feb 2024).
- "we started from mrkoon with sharktank" → the story's first beat after the noise is Shark Tank, Feb 2024.

## Shark Tank photo
Not in the local assets. History agent: find a public press photo (Youm7 28 Feb 2024 article, CBC Shark Tank Egypt season 2 ep. with "Masafa"/"Mrkoon", A Ventures / Ayman Abbas social posts, Mrkoon LinkedIn/Facebook) and download the best 1–2 to `screenshots/press/sharktank-*.jpg` with a `SOURCES.md` (URL, date, who is in frame). If nothing usable is public, say so and the video agent uses a styled "Shark Tank Egypt · Feb 2024" title card over `start.jpeg` with a Ken Burns push.

## New source material (all under `screenshots/`)
Videos (all with audio, Arabic speech unless noted):
- `2024/videos/important-use-it.mp4` — 29 s, 848x480 landscape: founder speaking to the team in the office ("Together Everyone Achieves More" wall). The user marked it important.
- `2024/videos/first auction 2024.mp4` and `2024/videos/WhatsApp Video 2026-09-23 at 18.00.17.mp4` — same 107 s portrait clip: the team around the table running the FIRST auction in 2024 (laptops, phone, hands up, excitement).
- `2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4` — 27 s portrait: A Ventures stage event ("Chosen not just hired"), team walking on stage.
- `2024/videos/WhatsApp Video 2026-09-23 at 17.56.32.mp4` — 18 s portrait: team celebrating in the office (arms up).
- `2025/videos/first inspection.mp4` — 9 s landscape: laptop showing the inspection screen (first inspection).
- `2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4` — 83 s landscape: conference panel "Will you invest?" (GreenShift summit 2026 stage).
- `2026/videos/WhatsApp Video 2026-12-03 at 23.38.25.mp4` — 3 s portrait: team outside the MRKOON office sign (green logo on the wall).
Transcripts: `screenshots/transcripts/*.txt` (Arabic, whisper large-v3, with timestamps) — being generated; the media agent must wait for `ALL DONE` in `/private/tmp/claude-501/-Users-husseinsalah-Desktop-work-MRKOON/2ecf0fee-5041-4be2-aa34-fbc1f282882b/scratchpad/transcribe.log` and treat the text as approximate (verify by listening to the frames/context; prefer short, unambiguous phrases).
Photos:
- `start.jpeg` — A Ventures + MRKOON signing wall, four people, 960x1280. The "start" image.
- `2026/WhatsApp Image 2026-12-03 at 23.25.14.jpeg` — team at the Egypt Infrastructure Expo MRKOON booth (3H59).
- `2026/WhatsApp Image 2026-12-03 at 23.38.04.jpeg` — three team members in the office, smiling (selfie).
- `2026/WhatsApp Image 2026-12-03 at 23.38.25.jpeg` — Saudi night site: MRKOON Plus vest with field workers.
- `2026/WhatsApp Image 2026-12-03 at 23.38.51.jpeg` — Green Shift Programme signing (GIZ / NSWMP), five people.
Everything from revisions 1–3 (`screenshots/INDEX.md`, app screens, admin/portal captures, `video/assets/web-scroll/` new-website frames, `2026/admin-dashboard-home-new.png`) remains available.

## Numbers rule for revision 4
From `data/numbers.json`, SHOW: tons per year and cumulative (+43K t), CO₂ and cars, registered buyers/sellers per year and cumulative, products / auctions / sold, pay requests handled (as "support" — payouts handled), companies selling, tags (ask numbers agent for tag counts per year from the KPI screenshots; if not available, use "tags" qualitatively), commits/releases/products live. DO NOT SHOW: any EGP or SAR amount, category revenue bars, "+340M", "+2.2M SAR". Keep the do-not-show list from `data/ANALYSIS.md`.

## Deliverable
`video/MRKOON_Evolution_2024-2027.mp4` revision 4, 1920x1080 30 fps H.264 + AAC stereo audio (clip speech at the right timestamps, synthesised noise bed in the cold open, otherwise silence with −∞ dB headroom for a later music bed). Target length 4:00–5:00. Same deterministic `seek(t)` pipeline (`video/index.html` + `video/scenes.js` + `video/render.js`); video clips are played as JPEG frame sequences (like `webScroll()`), audio is muxed afterwards by ffmpeg from a cue list `video/audio-cues.json` ({clip, srcStart, dstStart, duration, gainDb}) → `video/mux-audio.sh`.

## Agents (user's rule: one agent per task)
- Media agent — clips, snaps, transcripts, frame sequences, Shark Tank photo request handoff → `screenshots/MEDIA.md`.
- Story agent — documentary script: every caption, quote, lower-third, chapter line, market-problem phrases for the opening → `brief/SCRIPT.md`.
- Numbers agent — revision-4 number set without money, tag counts → `data/numbers.json` + `data/ANALYSIS.md` addendum.
- History agent — Shark Tank photo + any missing public facts/quotes → `screenshots/press/`, `history/HISTORY.md` addendum.
- Video agent — rebuild the piece in the documentary style → render.
- Collector/QA agent — verify, fix, document → `brief/QA_REPORT.md`, `README.md`, `STEPS.md`.
