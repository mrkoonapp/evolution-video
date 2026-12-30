#!/bin/bash
# Cut the footage used in the film into small H.264 clips (public/clips/<slug>.mp4) from the raw sources in ../mrkoon data and ../screenshots.
# slug|source|start|end  (seconds). Re-encoded so every clip starts on an exact frame (see remotion-markup/ffmpeg.md).
set -euo pipefail
cd "$(dirname "$0")/.."
FF=/opt/homebrew/bin/ffmpeg
CLIPS=(
 "office-talk-b|../screenshots/2024/videos/important-use-it.mp4|15.5|28.0"
 "stage-chosen-b|../screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4|20.5|26.5"
 "first-auction-a|../screenshots/2024/videos/first auction 2024.mp4|38.0|44.0"
 "first-auction-b|../screenshots/2024/videos/first auction 2024.mp4|88.0|94.0"
 "office-cheer|../screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.56.32.mp4|6.0|12.0"
 "first-inspection|../screenshots/2025/videos/first inspection.mp4|0.0|8.0"
 "summit-panel-b|../screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4|43.0|50.5"
 "office-sign|../screenshots/2026/videos/WhatsApp Video 2026-12-03 at 23.38.25.mp4|0.0|3.32"
 "shark-handshake|../mrkoon data/shaking-seen-shark-tank.mp4|6.0|13.0"
 "cofounder-turning|../mrkoon data/co-founder-speach-18-month-after-launch.mp4|96.0|104.2"
 "cofounder-6000|../mrkoon data/co-founder-speach-18-month-after-launch.mp4|114.0|122.9"
 "what-is-mrkoon|../mrkoon data/important-what-is-mkroon.mp4|14.4|22.5"
 "mega-capacity|../mrkoon data/mega-project.mp4|29.0|37.9"
 "launch-countdown|../mrkoon data/launch-website-2025.MOV|9.0|12.0"
 "launch-cheer|../mrkoon data/launch-website-2025.MOV|15.5|22.0"
 "ops-walk|../mrkoon data/operations.mp4|8.0|12.0"
 "ops-load|../mrkoon data/operations.mp4|36.0|42.0"
)
for e in "${CLIPS[@]}"; do IFS='|' read -r slug src s t <<< "$e"
  out="public/clips/$slug.mp4"; [ -f "$out" ] && [ -z "${FORCE:-}" ] && continue
  echo "clip $slug"
  # voice clean-up for speech clips: high-pass, light denoise, loudness normalise (same chain as the HTML edition)
  $FF -y -loglevel error -ss "$s" -to "$t" -i "$src" -vf "scale='min(1920,iw)':-2,fps=30,format=yuv420p" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
    -af "highpass=f=90,afftdn=nf=-28:nr=14:tn=1,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000" -c:a aac -b:a 160k -movflags +faststart "$out"
done
# synthesised sounds (nothing copyrighted): noise bed for the cold open, a ping, a 30-second tick
[ -f public/sfx/noise.wav ] || $FF -y -loglevel error -filter_complex "anoisesrc=color=brown:sample_rate=48000:amplitude=0.6:seed=7:duration=14,volume='pow(10,(-30+18*min(t,14)/14)/20)':eval=frame[nb];aevalsrc='0.35*sin(2*PI*46*t)+0.2*sin(2*PI*92.5*t)+0.1*sin(2*PI*138*t)':s=48000:d=14,volume='pow(10,(-30+18*min(t,14)/14)/20)*0.9':eval=frame[nd];[nb][nd]amix=inputs=2:normalize=0,afade=t=out:st=13.8:d=0.2,volume=-5dB[o]" -map "[o]" public/sfx/noise.wav
[ -f public/sfx/ping.wav ] || $FF -y -loglevel error -f lavfi -i "aevalsrc='0.9*sin(2*PI*1760*t)*exp(-t*9)+0.5*sin(2*PI*2637*t)*exp(-t*7)':s=48000:d=1.5" public/sfx/ping.wav
[ -f public/sfx/tick.wav ] || $FF -y -loglevel error -f lavfi -i "aevalsrc='0.9*sin(2*PI*1900*t)*exp(-mod(t,1)*70)*lt(mod(t,1),0.09)':s=48000:d=7" public/sfx/tick.wav
echo done
