# HANDOFF — MRKOON Evolution Video (2024 → 2027)

**Read this first, then `brief/README.md` (full revision history and scene map) and `brief/QA_REPORT.md`.**
If you are a Claude Code session opening this repo: the rules in "Rules the client set" below are binding for every edit.

## What this is
A 5:55, 1080p, 16:9 documentary-style video of MRKOON's evolution for admins and investors. The picture is **generated from code**
(`video/index.html` + `video/scenes.js` describe every frame as a function of time), rendered with Playwright into JPEG frames and
encoded with ffmpeg. The soundtrack (interview clips + narrator voice-over + a few synthesised sounds) is mixed from `video/audio-cues.json`.
Current state: **revision 4g** (2026-12-06) — narrator voice-over and transcript added on top of rev 4f.

## What is NOT in the repo (too large for GitHub)
- The rendered videos `video/MRKOON_Evolution_2024-2027.mp4` (273 MB) and `_small.mp4` (126 MB), the silent master and `video/frames/` (2.9 GB).
  Rebuild them with the pipeline below (≈45–60 min on an M-series Mac), or get the current MP4s from Ahmed / the shared drive.
- Four raw source videos over 100 MB: `mrkoon data/mega-project.mp4`, `mrkoon data/operations.mp4`,
  `mrkoon data/co-founder-speach-18-month-after-launch.mp4`, `screenshots/2026/app/website.mov`.
  They are only needed to cut **new** clips; the clips already used are extracted in `video/assets/clips/` and `video/assets/audio/`.

## Setup (macOS, Apple Silicon)
```bash
brew install ffmpeg espeak-ng            # ffmpeg/ffprobe expected at /opt/homebrew/bin
nvm install 22 && nvm use 22             # Node 22 (render.js / mux-cues.js)
cd video && npm install && npx playwright install chromium
python3 -m venv venv && venv/bin/pip install -r requirements-vo.txt   # only for voice-over changes
```
`render.js` and `media-build.sh` hard-code `/opt/homebrew/bin/ffmpeg`; adjust if ffmpeg lives elsewhere.

## Pipeline (all in `video/`)
| Step | Command | Notes |
|---|---|---|
| Check a frame | `node render.js --stills 37.5,120` | writes `stills/*.jpg` at those seconds |
| Refresh cue times | `node render.js --cues` | copies `window.CUES` times into `audio-cues.json` (after moving scenes) |
| Render picture | `node render.js --workers 4` | → `MRKOON_Evolution_2024-2027.mp4` (silent) |
| Voice-over | `venv/bin/python -I vo-build.py` | `voiceover.json` → `assets/audio/vo/*.wav`, updates cues, writes `TRANSCRIPT.md` + `.srt` |
| Mix sound | `bash mux-audio.sh MRKOON_Evolution_2024-2027_silent.mp4 MRKOON_Evolution_2024-2027.mp4` | AAC 192k; never pass the same file as in and out when the input already has sound |
| Small copy | `ffmpeg -i MRKOON_Evolution_2024-2027.mp4 -c:v libx264 -crf 22 -preset medium -c:a copy -movflags +faststart MRKOON_Evolution_2024-2027_small.mp4` | |
| New clip from raw video | add a line to `../screenshots/media-build.sh` CLIPS, then `zsh ../screenshots/media-build.sh clips <slug>` and `audio <slug>` | JPEG sequence + denoised wav |

Audio-only changes (narration wording, levels) do **not** need a re-render: rebuild the voice-over, then mux onto `_silent.mp4`.

## Where things live
- `video/scenes.js` — the whole timeline; one `Scene(name, durationMs, builder, railYear, transition, overlapMs)` per chapter
  (`open`, `thennow`, `y2024`, `y2025`, `y2026`, `totals`, `y2027`, `today`). Helpers: `cap`, `sub`, `stamp`, `pop`, `board`, `clip`, `play`, `portraitBeat`, `photo`, `browser`, `phone`.
- `video/index.html` — CSS and the DOM shell. `video/voiceover.json` — narrator script (`t` start, `end` latest end, `say` pronunciation override).
- `video/oncamera.json` — when people speak on camera (narration must never overlap these). `video/audio-cues.json` — the mix.
- `data/numbers.json` — every figure used on screen with its source. `brief/` — story, revision log, QA. `history/` — product timeline research.
- `screenshots/newmedia/MEDIA2.md` — catalogue of the raw material in `mrkoon data/`, with Whisper transcripts in `screenshots/transcripts/`.
- Backups of earlier revisions: `video/scenes.rev*.js`, `video/index.rev*.html`, `video/audio-cues.rev4f.json`.

## Rules the client set (Ahmed Amir, CTO) — keep applying
1. No money figures in our captions or number walls.
2. Do not blur or mask product screenshots.
3. No tech-only information (commit counts, API, releases). Business and tech are told in **one** line ("we added OCR, so deals close faster").
4. Same cumulative metrics every year, always increasing; new metrics get a NEW tag but the old ones stay visible.
5. Documentary style: real people speaking on camera, with Arabic + English subtitles; narrator fills the gaps, never talks over them.
6. The year stamp appears **before** any visual of that year. The website is the very end of the film.
7. One agent per task (media / story / numbers / history / video / QA) when delegating.
8. Never modify the MRKOON product repos' working trees (use `git worktree` when you need their history or screenshots).

## Open items
- App Store install count is not public (only Google Play "5K+" is shown).
- 2024 shows "~7.1K tons" listed while no auction had closed yet — confirm wording with Ahmed.
- No music bed yet. The Shark Tank footage carries the broadcaster's caption bar (offer amount); it could be cropped.
- The narrator voice (Kokoro `af_heart`) has not been reviewed by ear by the client yet; male options: `am_michael`, `bm_george`.

## Working from two machines
Do not render on two machines into the same folder or push rendered MP4s. Commit source changes (scenes.js, voiceover.json, cues, assets) and let each machine render locally.

## Remotion edition (Arabic) — added 2026-12-30

The film was rebuilt in **Remotion** (React + TypeScript) in `remotion/`, following the official Remotion agent skills
(https://github.com/remotion-dev/skills): TransitionSeries chapters (clock-wipe / fades), `@remotion/effects` light leaks,
`@remotion/media` footage with trimmed H.264 clips, `@remotion/google-fonts` Tajawal, word-level Arabic text animation (letters stay joined),
RTL layout (everything positioned from the right edge). Same beats and timings as the HTML edition; captions and narration in Egyptian Arabic.

- `remotion/src/Film.tsx` — chapter order, transitions, overlays, narrator + sound placement. `src/scenes/*.tsx` — one file per chapter.
  `src/ui.tsx` — captions, stamps, boards, phones/browsers, clips, light leaks. `src/lib.ts` — ms→frames and easing helpers.
- Assets: `remotion/public/{clips,img,web-scroll,sfx,vo}`. Clips are cut from the raw footage by `remotion/scripts/build-clips.sh`.
- **Narration**: put the recorded lines in `remotion/public/vo/` (names `NN-<id>.wav`, see `brief/VOICEOVER_AR_SCRIPT.md`), run `node scripts/vo-sync.mjs`,
  then render. `src/vo.json` is generated. The current files are a machine placeholder (Microsoft Salma via edge-tts).
- Preview: `cd remotion && npm run dev` (Remotion Studio). Render: `npx remotion render MrkoonEvolution out/MRKOON_Evolution_AR.mp4` (≈ 30–60 min).
- Per-frame computed animations (the cold open, the phone grid, the module ring) are programmatic and not editable in Studio; captions, timings and media are.
- **Licence**: Remotion is free for companies of up to 3 people; MRKOON needs a Company Licence for commercial use — https://www.remotion.dev/docs/license.
