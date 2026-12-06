# MEDIA.md — revision 4 media assets (media agent, 2026-12-04)

All paths relative to `/Users/husseinsalah/Desktop/work/MRKOON/evolution-video/`. Build script (re-runs any step in one command): `screenshots/media-build.sh [photos|clips|audio|snaps]` — the equivalent raw ffmpeg commands are at the bottom. Transcripts (`screenshots/transcripts/`) were still empty when this was built (whisper model download timing out); windows marked "script" follow SCRIPT.md, "chosen" were picked from the audio/visual profile and must be re-checked once a transcript exists.

Important source facts
- `2024/videos/important-use-it.mp4` is stored 848x480 but carries `rotation=-90`: it **displays as portrait 480x848**. REVISION4.md calls it landscape; it is not. Frames/snaps were extracted portrait (ffmpeg autorotate), so treat it like the other portrait clips (blurred-fill or centred portrait), not as full-bleed 16:9.
- `2024/videos/first auction 2024.mp4` == `WhatsApp Video 2026-09-23 at 18.00.17.mp4` (same 106.99 s, 464x832, 60 fps). Only the first was used.
- Photos: none carry an EXIF orientation tag, so the downscale is a plain resize (max 1920 on the long side; nothing except the Forbes image was larger than that).

## Clips (`video/assets/clips/<slug>/f%04d.jpg`, 30 fps, JPEG q=4)

| slug | source | srcStart | srcEnd | duration | fps | orientation | frames | size | who / what is in frame | speech | SCRIPT beat | window |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| office-talk | screenshots/2024/videos/important-use-it.mp4 | 0.0 | 10.0 | 10.0 | 30 | portrait (rotated) | 300 | 510x900 | Founder standing under the "Together Everyone Achieves More" wall, gesturing to the team (seated, out of frame right); hand raised at ~6 s | y — continuous, no pause >0.35 s in 0–10 s (first dip 4–8 s) | 2a SOUND | script |
| first-auction-a | screenshots/2024/videos/first auction 2024.mp4 | 38.0 | 44.0 | 6.0 | 30 | portrait | 180 | 502x900 | Team around the conference table, two laptops + phone, heads down watching the auction (concentration) | y — speech; a sentence starts at 36.8 (silence 36.06–36.79) and runs through the window | 2c SOUND (1) | script |
| first-auction-b | screenshots/2024/videos/first auction 2024.mp4 | 88.0 | 94.0 | 6.0 | 30 | portrait | 180 | 502x900 | Table from the other end, team leaning in, one member in the green shirt coming to the laptop; loud from 90 s | y — loud overlapping voices 90–94 s (RMS −16 to −19 dB) | 2c SOUND (2) | script |
| stage-chosen | screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4 | 8.0 | 12.0 | 4.0 | 30 | portrait | 121 | 502x900 | A Ventures outdoor stage, "CHOSEN NOT JUST HIRED" screen, team walking onto the stage, audience backs in foreground | n — PA / crowd noise, no intelligible line | 2b silent (optional −18 dB) | script |
| office-cheer | screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.56.32.mp4 | 6.0 | 12.0 | 6.0 | 30 | portrait | 181 | 506x900 | Office with MRKOON logo wall, 6–8 people standing, hugging and clapping, arms up | n — cheering / whistles only (very loud, −12 to −15 dB); SCRIPT plays it silent | 2e background, slowed 70 % | script |
| first-inspection | screenshots/2025/videos/first inspection.mp4 | 0.0 | 8.0 | 8.0 | 30 | landscape | 240 | 1600x906 | MacBook screen showing the inspection page (dark map/photo tiles), hand-held, window light reflection | partial — room ambience; one voice burst at 5–7 s (−14 dB), unverified words | 3c SOUND | script |
| summit-panel | screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4 | 29.0 | 38.0 | 9.0 | 30 | landscape | 270 | 1600x892 | GreenShift Summit 2026 panel "WILL YOU INVEST?" (NSWMP / EU / GIZ / Nahdet El Mahrousa backdrop), 5 panelists seated, audience heads in foreground. Panelist card on screen lists Mohamed Shalaby, Founder & CEO, Mrkoon — rightmost seat. At 32 s the mic is held by the 4th-seat panelist (black t-shirt), so this window may be another speaker | y — speech resumes 29.07 after a 1 s pause; pauses at 34.4–35.0 and 36.2–36.8 (sentence boundaries) | 4f SOUND | chosen (SCRIPT fallback 30–39; shifted 1 s earlier to start on a sentence) |
| office-sign | screenshots/2026/videos/WhatsApp Video 2026-12-03 at 23.38.25.mp4 | 0.0 | 3.32 | 3.32 | 30 | portrait | 100 | 506x900 | Two team members in black standing outside the office under the green MRKOON sign, palm leaves in foreground, camera walks in | n — street ambience | 4g SOUND (ambient −12 dB) | script (full clip) |
| office-talk-b | screenshots/2024/videos/important-use-it.mp4 | 15.5 | 28.0 | 12.5 | 30 | portrait (rotated) | 376 | 510x900 | Founder under the TEAM wall, arms spread then crossed, settles as he finishes | y — transcript quote (QUOTES.md): "everything is moving, and it will only get better" | 2a SOUND | transcript pick (coordinator) |
| stage-chosen-b | screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4 | 20.5 | 26.5 | 6.0 | 30 | portrait | 181 | 502x900 | Full team lined up on the A Ventures stage in front of "CHOSEN NOT JUST HIRED", speaker with mic | y — real speech: "you wake up every day because you love working at MRKOON" (gain 0) | 2b SOUND | transcript pick (coordinator) |
| summit-panel-b | screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4 | 43.0 | 50.5 | 7.5 | 30 | landscape | 225 | 1600x892 | GreenShift panel close-up, "WILL YOU INVEST?" screen | y — "more than 6,500 companies" line; pauses at 44.6–45.1, 47.5–48.3, 50.0–50.7 | 4f SOUND | transcript pick (coordinator) |

Frame counts: stage-chosen, office-cheer, office-talk-b (f0376) and stage-chosen-b (f0181) have one extra frame (fps rounding at the window end; drop f0121 / f0181 if an exact count matters).

Other candidate windows (if the transcript points elsewhere)
- important-use-it: loudest, most animated stretches 0–4 s and 9–10 s, 16–18 s; speech runs the whole 29 s, fading from 21 s.
- first auction: the loudest "shout" moments are 25–27 s (−13 dB, red-shirt member leaning over the laptops), 41–46 s, 52 s, 82–85 s (green-shirt member at the laptop) and 97 s. Silences (sentence starts) at 36.8, 47.6, 49.1, 58.1, 61.4, 79.2.
- summit: speech segments (silence-bounded) 29.1–34.4, 35.0–36.2, 36.8–42.3, 42.9–44.6, 45.1–47.5, 48.3–50.0, 50.7–58.5, 58.8–61.8, 62.5–72.9, 73.5–76.9, 77.2–79.8; 0–28 s is a wide shot from the back of the hall with low level (−31 to −36 dB), close-up from 7 s on.

## Audio (`video/assets/audio/<slug>.wav`, 48 kHz stereo PCM16, loudnorm I=−16 TP=−1.5 LRA=11, 0.3 s fade in/out)

| wav | duration | content | use |
|---|---|---|---|
| office-talk.wav | 10.00 | founder speaking | play |
| first-auction-a.wav | 5.99 | team talking over laptops | play |
| first-auction-b.wav | 6.00 | overlapping excited voices | play |
| stage-chosen.wav | 3.99 | PA music / crowd | noise — mute or −18 dB bed |
| office-cheer.wav | 6.00 | cheering, whistles | noise — mute (SCRIPT: silent) |
| first-inspection.wav | 8.00 | room ambience + short voice burst | play at −3 dB, no subtitle unless transcript is clear |
| summit-panel.wav | 8.98 | panel speech, hall reverb | play |
| office-sign.wav | 3.32 | street ambience | play at −12 dB |
| office-talk-b.wav | 12.50 | founder quote (transcript) | play |
| stage-chosen-b.wav | 6.00 | stage speech (transcript) | play, gain 0 |
| summit-panel-b.wav | 7.50 | panel line "6,500 companies" | play |

Cue skeleton: `video/audio-cues.json` (dstStart left null for the video agent).

## Snaps (`video/assets/snaps/<slug>-NN.jpg`, landscape 1920 wide / portrait 1080 tall, JPEG q=2)

| file(s) | source | src seconds | what |
|---|---|---|---|
| office-talk-01..06 | important-use-it.mp4 | 2, 6, 9, 13, 20, 26 | founder under the TEAM wall: 01 both hands open, 02 hand raised, 03 pointing, 04 hand on chest, 05 arms spread, 06 arms crossed / listening |
| first-auction-01..08 | first auction 2024.mp4 | 2, 6, 14, 26, 40, 60, 84, 104 | 01 team entering the room, 02 hand raised at the table, 03 hand up over the laptops, 04 red-shirt member leaning over (shout), 05 heads down concentrating, 06 laptop close-up with the auction list, 07 green-shirt member at the laptop, 08 two in caps at the table end |
| stage-chosen-01..06 | WhatsApp Video 2026-09-23 at 17.23.29.mp4 | 2, 8, 10, 14, 20, 22 | 01 host at the screen, 02–03 team walking on, 04 line-up on stage, 05–06 full team line in front of "CHOSEN NOT JUST HIRED" |
| office-cheer-01..06 | WhatsApp Video 2026-09-23 at 17.56.32.mp4 | 1, 2, 3, 6, 10, 12 | 01 group hug, 02–03 arms up (best), 04 clapping, 05–06 MRKOON logo wall behind the group |
| first-inspection-01..05 | first inspection.mp4 | 0.5, 2, 4, 6, 8 | laptop with the inspection screen, slight camera move |
| summit-panel-01..07 | WhatsApp Video 2026-10-27 at 13.04.08.mp4 | 2, 10, 20, 32, 44, 60, 74 | 01 wide hall shot from the back, 02–07 panel close-ups with the "WILL YOU INVEST?" screen |
| office-sign-01..05 | WhatsApp Video 2026-12-03 at 23.38.25.mp4 | 0.2, 0.9, 1.6, 2.4, 3.1 | team under the green MRKOON sign; 04–05 closest |

## Photos (`video/assets/img/`, max 1920 long side, JPEG q=90-equivalent, EXIF rotation applied — none needed)

| file | source | size | content | SCRIPT beat |
|---|---|---|---|---|
| start-aventures.jpg | screenshots/start.jpeg | 960x1280 (portrait) | A Ventures x MRKOON signing wall, four people | 0c / 2 |
| expo-booth.jpg | screenshots/2026/WhatsApp Image 2026-12-03 at 23.25.14.jpeg | 1280x960 | Team at the Egypt Infrastructure Expo MRKOON booth (3H59) | 4b |
| office-selfie.jpg | screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.04.jpeg | 1280x960 | Three team members in the office, selfie | 4c |
| saudi-vest.jpg | screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.25.jpeg | 1200x1600 (portrait) | Saudi night site, MRKOON Plus vest with field workers | 4c / totals montage |
| greenshift-signing.jpg | screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.51.jpeg | 1600x1200 | Green Shift Programme signing (GIZ / NSWMP), five people | 4f |
| sharktank-01.jpg | screenshots/press/sharktank-01.jpg | 1280x720 | Shark Tank Egypt deal handshake (vertical Short with blurred sides) | 0 |
| sharktank-02.jpg | screenshots/press/sharktank-02.jpg | 550x290 (low-res) | Both founders on the CBC Shark Tank stage | 0 |
| forbes-30u30.jpg | screenshots/press/forbes-30u30-01.jpg | 1920x1920 | Forbes ME 30 Under 30 studio portrait | 2 / 3 |
| aventures-signing-01.jpg | screenshots/press/aventures-signing-01.jpg | 1195x724 | A Ventures / MRKOON signing table | 3 |
| aventures-signing-02.jpg | screenshots/press/aventures-signing-02.png | 1280x720 | Same signing, handshake | 3 |
| greenshift-summit.jpg | screenshots/press/greenshift-summit-01.png | 1280x720 | GreenShift Summit panel (no MRKOON face identifiable) | 4f |

Existing files in `video/assets/img/` were not touched (the script skips any name that already exists). Credits per `screenshots/press/SOURCES.md`.

## Exact commands

Variables: `FF=/opt/homebrew/bin/ffmpeg`, run from the project root. `SCALE` = `scale=1600:-2` (landscape) or `scale=-2:900` (portrait); `SNAP` = `scale=1920:-2` / `scale=-2:1080`.

Photo (per file, q:v 2 ≈ JPEG 90; ffmpeg 9 applies EXIF orientation on decode):
```
$FF -y -i "<src>" -vf "scale='if(gt(iw,ih),min(1920,iw),-2)':'if(gt(iw,ih),-2,min(1920,ih))'" -q:v 2 -pix_fmt yuvj420p video/assets/img/<slug>.jpg
```
Clip frames (START / DUR from the clip table):
```
$FF -y -ss START -t DUR -i "<src>" -an -vf "fps=30,$SCALE" -q:v 4 -start_number 1 video/assets/clips/<slug>/f%04d.jpg
```
Audio (FO = DUR − 0.3):
```
$FF -y -ss START -t DUR -i "<src>" -vn -af "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,afade=t=in:st=0:d=0.3,afade=t=out:st=FO:d=0.3" -ar 48000 -ac 2 -c:a pcm_s16le video/assets/audio/<slug>.wav
```
Snap (one per timestamp T):
```
$FF -y -ss T -i "<src>" -frames:v 1 -vf "$SNAP" -q:v 2 video/assets/snaps/<slug>-NN.jpg
```
Window table used by the build script (slug|source|srcStart|srcEnd|orientation):
```
office-talk|screenshots/2024/videos/important-use-it.mp4|0.0|10.0|p
first-auction-a|screenshots/2024/videos/first auction 2024.mp4|38.0|44.0|p
first-auction-b|screenshots/2024/videos/first auction 2024.mp4|88.0|94.0|p
stage-chosen|screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4|8.0|12.0|p
office-cheer|screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.56.32.mp4|6.0|12.0|p
first-inspection|screenshots/2025/videos/first inspection.mp4|0.0|8.0|l
summit-panel|screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4|29.0|38.0|l
office-sign|screenshots/2026/videos/WhatsApp Video 2026-12-03 at 23.38.25.mp4|0.0|3.32|p
office-talk-b|screenshots/2024/videos/important-use-it.mp4|15.5|28.0|p
stage-chosen-b|screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4|20.5|26.5|p
summit-panel-b|screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4|43.0|50.5|l
```
Single-slug re-cut: `screenshots/media-build.sh clips <slug>` / `audio <slug>`. Transcript-based quote picks: `screenshots/transcripts/QUOTES.md` (added after the first build; the "-b" windows supersede office-talk / stage-chosen / summit-panel for the SOUND beats).
Probe helpers used to choose windows: `ffmpeg -i SRC -af silencedetect=n=-28dB:d=0.35 -f null -` (sentence boundaries) and `-af "aformat=channel_layouts=mono,aresample=48000,asetnsamples=48000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level:file=-"` (RMS per second).
