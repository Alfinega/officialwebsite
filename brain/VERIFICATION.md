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

### VER-2026-12-12-01 — CI on GitHub (real Google Fonts, Node 22)
- Run 48921646739 (commit c6f8157) and 48923825834 (06992e3): typecheck, audit, build — VERIFIED (success). This closes the "CI not verified" item in VER-2026-12-11-07.

### VER-2026-12-12-02 — Screenshot workflow
- Run 48923821374: 6 of 7 sites captured, committed as c1a638d — VERIFIED. makindyess: ERR_CERT_DATE_INVALID — FAILED (site issue, R-15).
- Local test of `capture.mjs` against a locally served client repo — VERIFIED.

### VER-2026-12-12-03 — Build and pages (local, fonts swapped for offline copies)
- `npx tsc --noEmit` — VERIFIED; `next build` — VERIFIED; 24 `/blog/[slug]` pages prerendered (SSG) — VERIFIED; sitemap 46 URLs — VERIFIED.
- No horizontal overflow at 360 px on `/`, `/blog`, 3 articles, `/services/app-design`, `/services`, `/portfolio`, `/portfolio/web-design`, `/about/story` — VERIFIED.
- axe-core serious/critical: 0 on `/`, `/blog`, `/blog/website-cost-uganda-2026`, `/blog/school-website-checklist-uganda`, `/services/app-design`, `/portfolio`, `/contact`, `/pricing` — VERIFIED.
- `npm audit --omit=dev` after adding `marked` — 0 vulnerabilities — VERIFIED.

### VER-2026-12-12-04 — Phone emulation (390 × 844, DPR 2, touch, SwiftShader)
- 3D canvas present on `/` (585 × 1266 px = 1.5× cap) and `/services/app-design` — VERIFIED
- Canvas `tabindex=-1`, `pointer-events: none`; element under an empty hero spot is not the canvas — VERIFIED
- Process section at three scroll positions: no overlap — VERIFIED
- Real devices, battery and data use — NOT VERIFIED

### VER-2026-12-12-05 — Event Coverage & Live Streaming service (CHG-2026-12-12-09)
- `npx tsc --noEmit -p .` → VERIFIED (pass).
- Local `next build` (offline fonts via preview.sh) → VERIFIED: /services/event-coverage-streaming static; blog post live-streaming-event-checklist-uganda prerendered.
- Sitemap → VERIFIED: 48 URLs, includes both new URLs.
- Overflow probe 360px on new page, /services, /, new article, /contact → VERIFIED: none.
- axe serious/critical → first run FAILED (link-in-text-block ×2 on FAQ footnote links); fixed by underlining links; rerun VERIFIED 0 on new page; 0 on /services, /, article, /contact.
- Visual check screenshots 390 and 1440 → VERIFIED layout; footer/nav list the new service.
- GitHub CI on the branch → NOT VERIFIED at time of writing (pending push).

> Amendment VER-2026-12-12-05: no CI run triggered by the branch push (workflow triggers on PR / default branch). CI remains NOT VERIFIED until the owner opens the PR.

### VER-2026-12-12-06 — 3D model heroes (CHG-2026-12-12-10)
- `npx tsc --noEmit -p .` → VERIFIED (pass).
- Local `next build` (offline fonts) → VERIFIED (pass).
- Visual check, headless Chrome + SwiftShader, 1440×900 and 390×844 (mobile emulation) on home, services hub, all 8 service pages, about ×4, portfolio ×4, blog hub, 7 articles, pricing, careers, contact, privacy, terms, data handling → VERIFIED: models render, are recognisable and framed upper-right (desktop) / upper band (phone). Earlier iterations FAILED (scene placed left; too small) and were fixed.
- No page errors or console errors from the 3D code in those runs → VERIFIED.
- Overflow probe 360 px on 9 pages → VERIFIED none. axe serious/critical on 9 pages → VERIFIED 0.
- `npm audit --omit=dev` → VERIFIED 0 vulnerabilities.
- Weight vs previous build (home, 390 px, local) → 1476 KB vs 1458 KB transferred → VERIFIED (+~1 %).
- Real-device performance → NOT VERIFIED (T-23). GitHub CI on `alffy` → pending at time of writing.

> Amendment VER-2026-12-12-06: GitHub CI on alffy commit 4029bef — "CI — typecheck, audit, build" completed success (real Google Fonts); IndexNow workflow success → VERIFIED.

### VER-2026-12-12-07 — SMTP2GO variables and sender fix (CHG-2026-12-12-11)
- Vercel env list after creation (MCP `filter_project_envs`) → VERIFIED: 6 variables present on Production + Preview; `SMTP_PASS` is type sensitive; no security issues reported.
- `npm ci` + `npx tsc --noEmit -p .` on the change (based on alffy c8afdae) → VERIFIED (pass).
- Repo scan for SMTP login/password (`grep -rn` over the tree, excluding node_modules/.git) → VERIFIED: none committed; values only in Vercel.
- Live email send from /api/contact, /api/newsletter, /api/audit → NOT VERIFIED (sandbox cannot reach SMTP; needs a deployment with the new variables — T-12).
- SMTP2GO sender-domain verification for alfinega.com → NOT VERIFIED (R-23).
- GitHub CI on the push to `alffy` → NOT VERIFIED at time of writing.
