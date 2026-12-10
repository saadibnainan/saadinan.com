#!/usr/bin/env bash
# Encodes the showcase videos into muted web loops for the site.
# In:  project-showcase/<name>.mp4 and <name>.jpg (the masters, never published as they are)
# Out: media-out/<name>.<hash>.{mp4,webm,avif,webp} and src/data/media.json (the manifest the site reads)
# Audio is stripped (-an): the site plays muted loops, so no music is distributed.
set -euo pipefail
cd "$(dirname "$0")/.."

NAMES=(plotaviz lecturex kochidesk scraperx)
# Where a loop starts, in seconds. The video is rotated, not trimmed: it plays from here to the end, then
# from 0 back to here, so nothing is lost and the first frame (what shows when play begins) matches the poster.
# PlotaViz opens on a dark title card; at 3.75 s its app window is fully in view.
declare -A START=([plotaviz]=3.75)
SRC=project-showcase
OUT=media-out
mkdir -p "$OUT" src/data
rm -f "$OUT"/*

fhash() { sha256sum "$1" | cut -c1-10; }
json="{"
first=1
for n in "${NAMES[@]}"; do
  in="$SRC/$n.mp4"
  echo "== $n"
  vf="scale=-2:720:flags=lanczos,fps=30"
  if [ -n "${START[$n]:-}" ]; then
    t="${START[$n]}"
    vf="[0:v]trim=start=$t,setpts=PTS-STARTPTS[a];[0:v]trim=end=$t,setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1,$vf"
  fi
  # 720p H.264: plays everywhere, including old iOS. faststart so playback begins before download ends.
  ffmpeg -loglevel error -y -i "$in" -an -filter_complex "$vf" \
    -c:v libx264 -preset slow -crf 26 -profile:v high -pix_fmt yuv420p -movflags +faststart "$OUT/tmp.mp4"
  # 720p AV1 in WebM: about half the size where supported.
  ffmpeg -loglevel error -y -i "$in" -an -filter_complex "$vf" \
    -c:v libsvtav1 -preset 6 -crf 38 -pix_fmt yuv420p10le -g 150 "$OUT/tmp.webm"
  # Poster: AVIF + WebP at 1280 wide.
  magick "$SRC/$n.jpg" -resize 1280x "$OUT/tmp.png"
  avifenc -q 60 -s 4 "$OUT/tmp.png" "$OUT/tmp.avif" >/dev/null
  magick "$OUT/tmp.png" -quality 78 "$OUT/tmp.webp"
  read -r w h < <(magick identify -format "%w %h\n" "$OUT/tmp.png")
  for ext in mp4 webm avif webp; do
    f="$n.$(fhash "$OUT/tmp.$ext").$ext"
    mv "$OUT/tmp.$ext" "$OUT/$f"
    declare "f_$ext=$f"
  done
  rm -f "$OUT/tmp.png"
  [ $first -eq 1 ] && first=0 || json+=","
  json+="\"$n\":{\"mp4\":\"$f_mp4\",\"webm\":\"$f_webm\",\"avif\":\"$f_avif\",\"webp\":\"$f_webp\",\"width\":$w,\"height\":$h}"
done
json+="}"
echo "$json" | python3 -m json.tool > src/data/media.json
ls -la "$OUT"
