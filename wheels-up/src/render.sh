#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
bash build.sh
mkdir -p frames
node film.cjs
if [[ -n "${SMOKE:-}" ]]; then exit 0; fi
ffmpeg -loglevel error -y -framerate 24 -i frames/%d.jpg -i song.mp3 -frames:v 1008 -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k ../wheels-up.mp4
