#!/usr/bin/env bash
# Export every logo format from the SVG sources in public/brand/ — CHG-2026-12-12-02.
# Needs: rsvg-convert (librsvg), ImageMagick `convert`, python3 + Pillow.
# Run from the repo root:  bash scripts/brand/export.sh
set -euo pipefail
B=public/brand
P=public
mkdir -p "$B/png" "$B/print"

r() { rsvg-convert "$@"; }

# ── Website icons (paths referenced by app/layout.tsx and public/manifest.json) ──
for s in 16 32 48; do r -w $s -h $s "$B/favicon.svg" -o "$P/favicon-${s}x${s}.png"; done
convert "$P/favicon-16x16.png" "$P/favicon-32x32.png" "$P/favicon-48x48.png" "$P/favicon.ico"
cp "$B/favicon.svg" "$P/icon.svg"
r -w 180 -h 180 "$B/alffy-icon-maskable.svg" -o "$P/apple-touch-icon.png"   # iOS rounds corners itself
r -w 192 -h 192 "$B/alffy-icon.svg" -o "$P/icon-192.png"
r -w 512 -h 512 "$B/alffy-icon.svg" -o "$P/icon-512.png"
r -w 512 -h 512 "$B/alffy-icon-maskable.svg" -o "$P/icon-maskable-512.png"
r -w 160 -h 160 "$B/alffy-icon.svg" -o "$P/logo-nav.png"
# Schema.org / Google logo: square, solid background
r -w 512 -h 512 -b '#0B0C12' "$B/alfinega-logo.svg" -o "$P/logo.png"
# Open Graph share image
r -w 1200 -h 630 "$B/og-source.svg" -o "$P/og-image.png"

# ── Brand kit PNGs (transparent unless named -on-dark) ──
r -w 2048 "$B/alfinega-logo.svg"        -o "$B/png/alfinega-logo-2048.png"
r -w 1024 "$B/alfinega-logo.svg"        -o "$B/png/alfinega-logo-1024.png"
r -w 1024 -b '#0B0C12' "$B/alfinega-logo.svg" -o "$B/png/alfinega-logo-on-dark-1024.png"
r -w 1024 "$B/alfinega-logo-black.svg"  -o "$B/png/alfinega-logo-black-1024.png"
r -w 1024 "$B/alfinega-logo-white.svg"  -o "$B/png/alfinega-logo-white-1024.png"
r -w 1024 "$B/alffy-mark.svg"           -o "$B/png/alffy-mark-1024.png"
r -w 1024 "$B/alffy-mark-black.svg"     -o "$B/png/alffy-mark-black-1024.png"
r -w 1024 "$B/alffy-mark-white.svg"     -o "$B/png/alffy-mark-white-1024.png"
r -w 1024 "$B/alffy-mark-blue.svg"      -o "$B/png/alffy-mark-blue-1024.png"
r -w 1600 "$B/alffy-lockup.svg"         -o "$B/png/alffy-lockup-1600.png"
r -w 1600 "$B/alffy-lockup-black.svg"   -o "$B/png/alffy-lockup-black-1600.png"
r -w 1600 "$B/alffy-lockup-white.svg"   -o "$B/png/alffy-lockup-white-1600.png"
r -w 1024 -h 1024 "$B/alffy-icon.svg"   -o "$B/png/alffy-app-icon-1024.png"
# Social profile pictures (WhatsApp Business, Facebook, Instagram, LinkedIn, X): 800 × 800, full-bleed
r -w 800 -h 800 "$B/alffy-icon-maskable.svg" -o "$B/png/alffy-profile-800.png"
# Email signature: 400 px wide lockup on white
r -w 400 -b '#FFFFFF' "$B/alffy-lockup-black.svg" -o "$B/png/alffy-email-signature-400.png"

# WebP copies of the large PNGs (smaller, for slides and documents)
python3 - "$B/png" <<'PY'
import sys, pathlib
from PIL import Image
d = pathlib.Path(sys.argv[1])
for p in sorted(d.glob("*-1024.png")) + sorted(d.glob("*-1600.png")):
    Image.open(p).save(p.with_suffix(".webp"), "WEBP", quality=92, method=6)
PY

# ── Print: vector PDF and EPS for printers, signage and merchandise ──
for f in alfinega-logo alfinega-logo-black alfinega-logo-white alffy-mark alffy-mark-black alffy-lockup alffy-lockup-black; do
  r -f pdf "$B/$f.svg" -o "$B/print/$f.pdf"
  r -f eps "$B/$f.svg" -o "$B/print/$f.eps"
done

echo "Exported:"; find "$P" -maxdepth 1 -name '*.png' -o -maxdepth 1 -name '*.ico' -o -maxdepth 1 -name 'icon.svg' | sort
find "$B" -type f | sort
