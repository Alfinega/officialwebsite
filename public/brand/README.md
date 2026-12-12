# Alffy (Alfinega) brand kit

Redrawn 2026-12-12 as clean vector geometry. Rebuild everything with
`python3 scripts/brand/build_logo.py <cinzel-500.woff2> <syne-800.woff2> public/brand`
then `bash scripts/brand/export.sh`.

| Need | Use |
| --- | --- |
| Website, slides, documents (dark background) | `alfinega-logo.svg` or `png/alfinega-logo-1024.png` |
| Light backgrounds, letterheads, invoices | `alfinega-logo-black.svg` / `alffy-lockup-black.svg` |
| On photos or brand blue | `alfinega-logo-white.svg` / `alffy-lockup-white.svg` |
| Horizontal space (headers, email, social banners) | `alffy-lockup.svg` |
| Small spaces, watermarks, stamps | `alffy-mark.svg` (+ `-white`, `-black`, `-blue`) |
| Social profile picture (WhatsApp, Facebook, Instagram, LinkedIn, X) | `png/alffy-profile-800.png` |
| App icon / store listing | `png/alffy-app-icon-1024.png` |
| Email signature | `png/alffy-email-signature-400.png` |
| Printers, signage, embroidery, merchandise | `print/*.pdf` or `print/*.eps` (vector) |

## Rules
- Clear space around the logo: at least the width of one vertical stroke × 3 on every side.
- Minimum size: mark 16 px (use `favicon.svg` geometry below 32 px); stacked logo 96 px wide; lockup 120 px wide.
- Do not recolour the silver gradient, stretch, rotate, add effects, or set the wordmark in another font.
- Colours: silver gradient `#F6F6F8 → #C9CBD3 → #E9EAEE → #8E919C`; ink `#0A0B10`; background `#0B0C12`; brand blue `#2C6FED`.
- Type: ALFINEGA in Cinzel 500 (tracked +14%); Alffy in Syne 800. Both are SIL Open Font License; text is outlined in every file.
