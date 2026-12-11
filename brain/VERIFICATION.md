---
tags: [brain, verification]
created: 2026-12-11
---
# VERIFICATION

Results: VERIFIED · FAILED · PARTIALLY VERIFIED · NOT VERIFIED · BLOCKED. Append new runs; never edit old ones.

Environment for 2026-12-11 runs: Claude's Linux sandbox, Node 22.23.5, npm 10.9.9, Google Chrome headless via puppeteer-core. The sandbox cannot reach fonts.googleapis.com, so local builds swap `next/font/google` for `next/font/local` with the same fonts from @fontsource (a scratch copy only — the repo is unchanged). Vercel builds with Google Fonts as normal.

### VER-2026-12-11-01 — Baseline (commit e39b129, before changes)
- `npx tsc --noEmit` → no errors — VERIFIED
- `next build` with Google Fonts → FAILED in sandbox (network block only); with local fonts → success — VERIFIED
- `npm audit --omit=dev` → 7 vulnerabilities (1 critical, 5 high, 1 moderate) — VERIFIED
- Built HTML: `/services/web-design`, `/pricing`, `/blog/local-seo-kampala` canonical = homepage — VERIFIED (bug)
- axe-core (390 px): 5–6 serious/critical rule failures per page (button-name, select-name, color-contrast, label mismatch, link-in-text-block, canvas tabindex) — VERIFIED
- Screenshot 360 px /contact: form clipped at right edge; WhatsApp button covers cookie Decline — VERIFIED

### VER-2026-12-11-02 — Typecheck, audit, build (branch, after changes)
- `npx tsc --noEmit` → no errors — VERIFIED
- `npm audit --omit=dev` → found 0 vulnerabilities — VERIFIED
- `next build` (local fonts) → compiled, 36 routes + `/api/audit` — VERIFIED

### VER-2026-12-11-03 — Metadata in built HTML
- `/`, `/services/web-design`, `/blog/local-seo-kampala`, `/portfolio/branding`: own canonical, og:title, og:url; blog `og:type=article`; branding `noindex, follow` — VERIFIED
- sitemap.xml: 27 URLs — VERIFIED

### VER-2026-12-11-04 — Horizontal overflow at 360 px
- Probe (elements past the right edge, not inside a clipping/fixed ancestor) on /, /contact, /portfolio, /pricing, /services, /services/web-design, /blog, /about, /about/team, /careers → none — VERIFIED
- Before: /services price column 45 px past the edge; other pages clipped content hidden by `overflow-x:hidden` — VERIFIED

### VER-2026-12-11-05 — Accessibility (axe-core 4, serious + critical, 390 px)
- /, /contact, /portfolio, /pricing, /services/web-design, /blog/local-seo-kampala → 0 issues — VERIFIED
- Keyboard-only walkthrough, screen reader — NOT VERIFIED

### VER-2026-12-11-06 — Weight and paint (local server, no throttling — relative numbers only)
| Page / width | Before: transferred · JS | After: transferred · JS |
| --- | --- | --- |
| / at 360 px | 1,569 KB · 3,940 KB | 413 KB · 222 KB |
| /services/web-design at 360 px | 109 KB · 4,424 KB | 82 KB · 194 KB |
| / at 1440 px (sandbox fails 3D gate: 2 cores) | 1,522 KB · 4,273 KB | 463 KB · 191 KB |
- LCP / at 360 px: 2,200 ms → 356 ms (removal of the 1.8 s preloader dominates) — VERIFIED locally
- 3D on a capable desktop (emulated 8 cores, fine pointer, SwiftShader WebGL): one canvas renders the home scene — VERIFIED
- Real-device field data — NOT VERIFIED (check Vercel Speed Insights after deploy)

### VER-2026-12-11-07 — Not testable here
- Email delivery from /api/contact, /api/newsletter, /api/audit — NOT VERIFIED (needs SMTP secrets; test on the Vercel preview deployment)
- Vercel headers (HSTS, CSP), redirects — NOT VERIFIED (Vercel only)
- GA4 events — NOT VERIFIED (googletagmanager.com blocked in sandbox; check GA4 DebugView)
- CI workflow — NOT VERIFIED until it runs on the pull request
