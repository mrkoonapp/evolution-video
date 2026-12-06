#!/bin/bash
# Build the revision-4 soundtrack from audio-cues.json and mux it (AAC 192k stereo) into the silent master.
#   bash mux-audio.sh [silent-master.mp4] [out.mp4]
# Default: in-place on MRKOON_Evolution_2024-2027.mp4 (a *_silent.mp4 copy is kept).
# Cues: {clip, wav, dstStart, duration, gainDb} -> wav clips; {synth: noise|ping|tick} -> synthesised with ffmpeg
# (anoisesrc / aevalsrc, nothing copyrighted). Entries with dstStart == null are skipped (muted).
set -euo pipefail
cd "$(dirname "$0")"
FF=/opt/homebrew/bin/ffmpeg
NODE=/Users/husseinsalah/.nvm/versions/node/v22.21.1/bin/node
IN=${1:-MRKOON_Evolution_2024-2027.mp4}
OUT=${2:-$IN}
TMP=mux-tmp.mp4
DUR=$(/opt/homebrew/bin/ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")

# node builds the ffmpeg input list + filter graph from the cue list
eval "$($NODE mux-cues.js "$DUR")"

$FF -y -loglevel error -stats -i "$IN" "${INPUTS[@]}" -filter_complex "$FILTER" \
  -map 0:v -map '[mix]' -c:v copy -c:a aac -b:a 192k -ac 2 -ar 48000 -movflags +faststart "$TMP"
if [ "$OUT" = "$IN" ]; then cp "$IN" "${IN%.mp4}_silent.mp4"; fi
mv "$TMP" "$OUT"
/opt/homebrew/bin/ffprobe -v error -show_entries stream=codec_type,codec_name,channels,sample_rate -show_entries format=duration -of default=nw=1 "$OUT"
