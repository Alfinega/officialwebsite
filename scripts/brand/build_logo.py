#!/usr/bin/env python3
"""
Alffy (Alfinega) logo builder — CHG-2026-12-12-02.

Redraws the logo as exact vector geometry (no raster texture, no generator mark)
and writes every SVG variant to public/brand/. PNG/ICO exports are made from these
SVGs by scripts/brand/export.sh.

The mark keeps the original construction: a left half-A (diagonal + vertical),
a centre bar, a right half-A (vertical + diagonal) and a long crossbar that
overhangs both diagonals. All strokes share one width; geometry is symmetric
about x = 256 on a 512 grid.

Wordmarks are converted to outlines with fontTools, so no SVG depends on an
installed font:
  ALFINEGA — Cinzel 500 (OFL), tracked +14%
  Alffy    — Syne 800 (OFL), the site's display face
Usage: python3 scripts/brand/build_logo.py <cinzel.woff2> <syne800.woff2> <out_dir>
"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

CINZEL, SYNE, OUT = sys.argv[1], sys.argv[2], Path(sys.argv[3])
OUT.mkdir(parents=True, exist_ok=True)

# ── Mark geometry (512 grid) ────────────────────────────────────────────────
TOP, BOT, W = 28.0, 392.0, 18.0          # cap line, baseline, stroke width
CX = 256.0
VX = 74.0                                # vertical bars' offset from centre (left bar x = CX-VX-W)
SLANT = 118.0                            # horizontal run of each diagonal from top to baseline
BAR_Y, BAR_X0 = 211.0, 56.0              # crossbar top edge, left end (mirrored on the right)

def poly(pts):
    return "M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in pts) + " Z"

def mark_paths(W=W):
    """W can be raised for tiny sizes (favicon) so strokes survive at 16 px."""
    lv0 = CX - VX - W                    # left vertical, left edge
    rv0 = CX + VX                        # right vertical, left edge
    p = []
    # left half-A: diagonal (shares its top edge with the vertical) + vertical
    p.append(poly([(lv0, TOP), (lv0 + W, TOP), (lv0 + W - SLANT, BOT), (lv0 - SLANT, BOT)]))
    p.append(poly([(lv0, TOP), (lv0 + W, TOP), (lv0 + W, BOT), (lv0, BOT)]))
    # centre bar
    p.append(poly([(CX - W / 2, TOP), (CX + W / 2, TOP), (CX + W / 2, BOT), (CX - W / 2, BOT)]))
    # right half-A: vertical + diagonal
    p.append(poly([(rv0, TOP), (rv0 + W, TOP), (rv0 + W, BOT), (rv0, BOT)]))
    p.append(poly([(rv0, TOP), (rv0 + W, TOP), (rv0 + W + SLANT, BOT), (rv0 + SLANT, BOT)]))
    # crossbar
    p.append(poly([(BAR_X0, BAR_Y), (512 - BAR_X0, BAR_Y), (512 - BAR_X0, BAR_Y + W), (BAR_X0, BAR_Y + W)]))
    return p

MARK_BOX = (BAR_X0, TOP, 512 - BAR_X0, BOT)   # x0, y0, x1, y1

# ── Text to outlines ────────────────────────────────────────────────────────
def outline(font_path, text, cap_height_px, tracking_em=0.0):
    """Return (svg path d, width, cap height) for text set at the given cap height, baseline y=0."""
    f = TTFont(font_path)
    gs, cmap = f.getGlyphSet(), f.getBestCmap()
    upm = f["head"].unitsPerEm
    cap = getattr(f["OS/2"], "sCapHeight", 0) or upm * 0.7
    s = cap_height_px / cap
    hmtx = f["hmtx"]
    pen = SVGPathPen(gs)
    x = 0.0
    for i, ch in enumerate(text):
        g = cmap[ord(ch)]
        tp = TransformPen(pen, (s, 0, 0, -s, x, 0))
        gs[g].draw(tp)
        x += hmtx[g][0] * s
        if i < len(text) - 1:
            x += tracking_em * upm * s
    # true ink bounds for centring
    bp = BoundsPen(gs)
    x2 = 0.0
    xmin, xmax = None, None
    for i, ch in enumerate(text):
        g = cmap[ord(ch)]
        b = BoundsPen(gs); gs[g].draw(b)
        if b.bounds:
            l, _, r, _ = b.bounds
            xmin = x2 + l * s if xmin is None else min(xmin, x2 + l * s)
            xmax = x2 + r * s if xmax is None else max(xmax, x2 + r * s)
        x2 += hmtx[g][0] * s + (tracking_em * upm * s if i < len(text) - 1 else 0)
    return pen.getCommands(), xmin, xmax

ALF_D, ALF_X0, ALF_X1 = outline(CINZEL, "ALFINEGA", 40, 0.14)
ALFFY_D, AY_X0, AY_X1 = outline(SYNE, "Alffy", 120, -0.02)

# ── Paint ───────────────────────────────────────────────────────────────────
DEFS = """<defs>
    <linearGradient id="silver" gradientUnits="userSpaceOnUse" x1="56" y1="28" x2="456" y2="392">
      <stop offset="0" stop-color="#F6F6F8"/>
      <stop offset="0.45" stop-color="#C9CBD3"/>
      <stop offset="0.55" stop-color="#E9EAEE"/>
      <stop offset="1" stop-color="#8E919C"/>
    </linearGradient>
    <radialGradient id="bg" cx="0.5" cy="0.35" r="0.75">
      <stop offset="0" stop-color="#1A1C24"/>
      <stop offset="1" stop-color="#08090E"/>
    </radialGradient>
  </defs>"""

def group(paths, fill):
    return f'<g fill="{fill}">' + "".join(f'<path d="{d}"/>' for d in paths) + "</g>"

def svg(view, body, title, w=None, h=None, defs=True):
    size = f' width="{w}" height="{h}"' if w else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}"{size} role="img" aria-labelledby="t">'
            f'<title id="t">{title}</title>{DEFS if defs else ""}{body}</svg>\n')

def write(name, content):
    (OUT / name).write_text(content)
    print("wrote", name, len(content), "bytes")

def mark_at(scale=1.0, tx=0.0, ty=0.0, fill="url(#silver)"):
    return f'<g transform="translate({tx:.2f} {ty:.2f}) scale({scale:.4f})">{group(mark_paths(), fill)}</g>'

def alfinega_text(cx, baseline, fill):
    tx = cx - (ALF_X0 + ALF_X1) / 2
    return f'<path transform="translate({tx:.2f} {baseline:.2f})" fill="{fill}" d="{ALF_D}"/>'

x0, y0, x1, y1 = MARK_BOX
mw, mh = x1 - x0, y1 - y0

# 1. Mark only, tight box
view = f"{x0 - 8:.0f} {y0 - 8:.0f} {mw + 16:.0f} {mh + 16:.0f}"
write("alffy-mark.svg", svg(view, group(mark_paths(), "url(#silver)"), "Alffy (Alfinega) mark"))
write("alffy-mark-white.svg", svg(view, group(mark_paths(), "#FFFFFF"), "Alffy (Alfinega) mark", defs=False))
write("alffy-mark-black.svg", svg(view, group(mark_paths(), "#0A0B10"), "Alffy (Alfinega) mark", defs=False))
write("alffy-mark-blue.svg", svg(view, group(mark_paths(), "#2C6FED"), "Alffy (Alfinega) mark", defs=False))

# 2. Stacked logo: mark + ALFINEGA, transparent (512 x 512 artboard, like the original)
stack_body = group(mark_paths(), "url(#silver)") + alfinega_text(256, 468, "url(#silver)")
write("alfinega-logo.svg", svg("0 0 512 512", stack_body, "Alfinega"))
write("alfinega-logo-white.svg", svg("0 0 512 512", group(mark_paths(), "#FFFFFF") + alfinega_text(256, 468, "#FFFFFF"), "Alfinega", defs=False))
write("alfinega-logo-black.svg", svg("0 0 512 512", group(mark_paths(), "#0A0B10") + alfinega_text(256, 468, "#0A0B10"), "Alfinega", defs=False))

# 3. App icon: mark on dark rounded square (also the source for favicons and PWA icons)
icon_body = ('<rect width="512" height="512" rx="112" fill="url(#bg)"/>'
             + mark_at(0.78, 256 - 256 * 0.78, 256 - 210 * 0.78 - 6))
write("alffy-icon.svg", svg("0 0 512 512", icon_body, "Alffy (Alfinega)"))
# maskable: full-bleed square, mark inside the 80% safe zone
mask_body = ('<rect width="512" height="512" fill="url(#bg)"/>'
             + mark_at(0.62, 256 - 256 * 0.62, 256 - 210 * 0.62 - 4))
write("alffy-icon-maskable.svg", svg("0 0 512 512", mask_body, "Alffy (Alfinega)"))
# small-size favicon: heavier strokes read better at 16-32 px
write("favicon.svg", svg("0 0 512 512", '<rect width="512" height="512" rx="96" fill="#0B0C12"/>'
                         + f'<g transform="translate({256 - 256 * 0.86:.2f} {256 - 210 * 0.86 - 4:.2f}) scale(0.86)">{group(mark_paths(W=40), "#ECEDF1")}</g>',
                         "Alffy", defs=False))

# 4. Horizontal lockup: mark + "Alffy" (Syne) — nav, email signatures, social headers
mark_h = 120.0
sc = mark_h / mh
gap = 30
TEXT_SCALE = 0.62                         # "Alffy" cap height = 62% of the mark height
ts = TEXT_SCALE
text_x = (mw * sc) + gap
base = mark_h / 2 + (120 * ts) / 2        # centre the caps on the mark
lock_w = mw * sc + gap + (AY_X1 - AY_X0) * ts
lock = (f'<g transform="translate({-x0 * sc:.2f} {-y0 * sc:.2f}) scale({sc:.4f})">{group(mark_paths(), "url(#silver)")}</g>'
        f'<path transform="translate({text_x - AY_X0 * ts:.2f} {base:.2f}) scale({ts})" fill="#F2F2F5" d="{ALFFY_D}"/>')
write("alffy-lockup.svg", svg(f"-6 -14 {lock_w + 12:.0f} {mark_h + 28:.0f}", lock, "Alffy"))
write("alffy-lockup-black.svg", svg(f"-6 -14 {lock_w + 12:.0f} {mark_h + 28:.0f}",
      lock.replace('url(#silver)', '#0A0B10').replace('#F2F2F5', '#0A0B10'), "Alffy", defs=False))
write("alffy-lockup-white.svg", svg(f"-6 -14 {lock_w + 12:.0f} {mark_h + 28:.0f}",
      lock.replace('url(#silver)', '#FFFFFF').replace('#F2F2F5', '#FFFFFF'), "Alffy", defs=False))

# 5. Open Graph image (1200 x 630)
og = ('<rect width="1200" height="630" fill="#04040C"/>'
      '<radialGradient id="glow" cx="0.78" cy="0.2" r="0.7"><stop offset="0" stop-color="#2C6FED" stop-opacity="0.35"/><stop offset="1" stop-color="#2C6FED" stop-opacity="0"/></radialGradient>'
      '<rect width="1200" height="630" fill="url(#glow)"/>'
      '<g stroke="#FFFFFF" stroke-opacity="0.04">' + "".join(f'<path d="M{x} 0V630"/>' for x in range(0, 1201, 60))
      + "".join(f'<path d="M0 {y}H1200"/>' for y in range(0, 631, 60)) + '</g>'
      + mark_at(0.62, 96 - x0 * 0.62, 315 - 210 * 0.62)
      + f'<path transform="translate({430 - AY_X0 * 0.92:.2f} 300) scale(0.92)" fill="#F2F2F5" d="{ALFFY_D}"/>'
      + f'<path transform="translate({436 - ALF_X0 * 0.8:.2f} 358) scale(0.8)" fill="#9A9ABB" d="{ALF_D}"/>'
      + '<rect x="436" y="400" width="64" height="4" rx="2" fill="#2C6FED"/>')
write("og-source.svg", svg("0 0 1200 630", og, "Alffy (Alfinega) — digital agency, Kampala"))
