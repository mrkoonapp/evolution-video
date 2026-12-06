#!/bin/zsh
# MRKOON evolution video rev4 - media build. Re-run any single step: ./media-build.sh photos|clips|audio|snaps
set -u; setopt nullglob
FF=/opt/homebrew/bin/ffmpeg
R=/Users/husseinsalah/Desktop/work/MRKOON/evolution-video
cd "$R"
# slug|source|srcStart|srcEnd|orientation(l/p)
CLIPS=(
 "office-talk|screenshots/2024/videos/important-use-it.mp4|0.0|10.0|p"
 "first-auction-a|screenshots/2024/videos/first auction 2024.mp4|38.0|44.0|p"
 "first-auction-b|screenshots/2024/videos/first auction 2024.mp4|88.0|94.0|p"
 "stage-chosen|screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4|8.0|12.0|p"
 "office-cheer|screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.56.32.mp4|6.0|12.0|p"
 "first-inspection|screenshots/2025/videos/first inspection.mp4|0.0|8.0|l"
 "summit-panel|screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4|29.0|38.0|l"
 "office-sign|screenshots/2026/videos/WhatsApp Video 2026-12-03 at 23.38.25.mp4|0.0|3.32|p"
 "office-talk-b|screenshots/2024/videos/important-use-it.mp4|15.5|28.0|p"
 "stage-chosen-b|screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4|20.5|26.5|p"
 "summit-panel-b|screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4|43.0|50.5|l"
 "shark-handshake|mrkoon data/shaking-seen-shark-tank.mp4|6.0|13.0|l"
 "cofounder-turning|mrkoon data/co-founder-speach-18-month-after-launch.mp4|96.0|104.2|l"
 "cofounder-6000|mrkoon data/co-founder-speach-18-month-after-launch.mp4|114.0|122.9|l"
 "what-is-mrkoon|mrkoon data/important-what-is-mkroon.mp4|14.4|22.5|p"
 "mega-capacity|mrkoon data/mega-project.mp4|29.0|37.9|p"
 "launch-countdown|mrkoon data/launch-website-2025.MOV|9.0|12.0|l"
 "launch-cheer|mrkoon data/launch-website-2025.MOV|15.5|22.0|l"
 "ops-walk|mrkoon data/operations.mp4|8.0|12.0|p"
 "ops-load|mrkoon data/operations.mp4|36.0|42.0|p"
)
# snap-slug|source|orientation|timestamps
SNAPS=(
 "office-talk|screenshots/2024/videos/important-use-it.mp4|p|2 6 9 13 20 26"
 "first-auction|screenshots/2024/videos/first auction 2024.mp4|p|2 6 14 26 40 60 84 104"
 "stage-chosen|screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.23.29.mp4|p|2 8 10 14 20 22"
 "office-cheer|screenshots/2024/videos/WhatsApp Video 2026-09-23 at 17.56.32.mp4|p|1 2 3 6 10 12"
 "first-inspection|screenshots/2025/videos/first inspection.mp4|l|0.5 2 4 6 8"
 "summit-panel|screenshots/2026/videos/WhatsApp Video 2026-10-27 at 13.04.08.mp4|l|2 10 20 32 44 60 74"
 "office-sign|screenshots/2026/videos/WhatsApp Video 2026-12-03 at 23.38.25.mp4|p|0.2 0.9 1.6 2.4 3.1"
)
PHOTOS=(
 "screenshots/start.jpeg|start-aventures.jpg"
 "screenshots/2026/WhatsApp Image 2026-12-03 at 23.25.14.jpeg|expo-booth.jpg"
 "screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.04.jpeg|office-selfie.jpg"
 "screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.25.jpeg|saudi-vest.jpg"
 "screenshots/2026/WhatsApp Image 2026-12-03 at 23.38.51.jpeg|greenshift-signing.jpg"
 "screenshots/press/sharktank-01.jpg|sharktank-01.jpg"
 "screenshots/press/sharktank-02.jpg|sharktank-02.jpg"
 "screenshots/press/forbes-30u30-01.jpg|forbes-30u30.jpg"
 "screenshots/press/aventures-signing-01.jpg|aventures-signing-01.jpg"
 "screenshots/press/aventures-signing-02.png|aventures-signing-02.jpg"
 "screenshots/press/greenshift-summit-01.png|greenshift-summit.jpg"
)
scale_for(){ [[ "$1" == "l" ]] && echo "scale=1600:-2" || echo "scale=-2:900"; }
snapscale_for(){ [[ "$1" == "l" ]] && echo "scale=1920:-2" || echo "scale=-2:1080"; }
step=${1:-all}; ONLY=${2:-}   # optional 2nd arg: only this clip slug
if [[ $step == all || $step == photos ]]; then
  mkdir -p video/assets/img
  for e in "${PHOTOS[@]}"; do src=${e%%|*}; dst=video/assets/img/${e##*|}
    if [[ -e $dst ]]; then echo "skip existing $dst"; continue; fi
    # ffmpeg 9 applies EXIF orientation on decode; -q:v 2 ~ JPEG quality 90 (mjpeg qscale)
    $FF -hide_banner -v error -y -i "$src" -vf "scale='if(gt(iw,ih),min(1920,iw),-2)':'if(gt(iw,ih),-2,min(1920,ih))'" -q:v 2 -pix_fmt yuvj420p "$dst" && echo "photo $dst"
  done
fi
if [[ $step == all || $step == clips ]]; then
  for e in "${CLIPS[@]}"; do IFS='|' read -r slug src a b o <<<"$e"; d=$(echo "$b - $a" | bc); [[ -n $ONLY && $slug != $ONLY ]] && continue
    mkdir -p "video/assets/clips/$slug"; rm -f "video/assets/clips/$slug"/f*.jpg
    $FF -hide_banner -v error -y -ss "$a" -t "$d" -i "$src" -an -vf "fps=30,$(scale_for $o)" -q:v 4 -start_number 1 "video/assets/clips/$slug/f%04d.jpg" && echo "clip $slug $(ls video/assets/clips/$slug | wc -l | tr -d ' ') frames"
  done
fi
if [[ $step == all || $step == audio ]]; then
  mkdir -p video/assets/audio
  for e in "${CLIPS[@]}"; do IFS='|' read -r slug src a b o <<<"$e"; d=$(echo "$b - $a" | bc); [[ -n $ONLY && $slug != $ONLY ]] && continue; fo=$(echo "$d - 0.3" | bc)
    $FF -hide_banner -v error -y -ss "$a" -t "$d" -i "$src" -vn -af "highpass=f=90,afftdn=nf=-28:nr=14:tn=1,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,afade=t=in:st=0:d=0.3,afade=t=out:st=$fo:d=0.3" -ar 48000 -ac 2 -c:a pcm_s16le "video/assets/audio/$slug.wav" && echo "audio $slug"
  done
fi
if [[ $step == all || $step == snaps ]]; then
  mkdir -p video/assets/snaps
  for e in "${SNAPS[@]}"; do IFS='|' read -r slug src o ts <<<"$e"; n=0
    for t in ${=ts}; do n=$((n+1)); out=$(printf "video/assets/snaps/%s-%02d.jpg" $slug $n)
      $FF -hide_banner -v error -y -ss "$t" -i "$src" -frames:v 1 -vf "$(snapscale_for $o)" -q:v 2 "$out"
    done; echo "snaps $slug x$n"
  done
fi
