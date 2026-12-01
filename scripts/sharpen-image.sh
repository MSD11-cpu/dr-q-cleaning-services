#!/usr/bin/env bash
set -euo pipefail
# Usage: ./scripts/sharpen-image.sh <input> <output> [target_width]
INPUT="$1"
OUTPUT="$2"
TARGET_W="${3:-1440}"

# Denoise compression artifacts gently, Lanczos upscale to target width, and apply Contrast Adaptive Sharpening + mild unsharp
ffmpeg -y -i "$INPUT" \
  -vf "hqdn3d=1.5:1.5:3:3,scale=${TARGET_W}:-2:flags=lanczos,cas=strength=0.55,unsharp=5:5:0.45:3:3:0.0" \
  -q:v 2 "$OUTPUT" 2>/dev/null
