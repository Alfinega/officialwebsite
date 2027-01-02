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

### VER-2026-12-13-01 — Auto-replies and contact page (CHG-2026-12-13-01/02)
- `npx tsc --noEmit -p .` → VERIFIED (pass).
- `next build --webpack` with offline font files (Google Fonts host blocked in sandbox; local font mock not committed) → VERIFIED (pass; `/contact` static, three API routes dynamic).
- End-to-end, local `next start` + local SMTP server with AUTH: POST /api/contact, /api/newsletter, /api/audit → VERIFIED: each returns 200 and produces **two** messages — team notification to CONTACT_TO (Reply-To = visitor) and thank-you to the visitor (From "Alffy (Alfinega)" <SMTP_FROM>, Reply-To = team, Auto-Submitted header). `<script>` typed in the message arrives escaped. Invalid fields → 400 with field errors; foreign Origin → 403.
- Failure path (SMTP server stopped) → VERIFIED: 502 to the visitor; log lines `[mail] newsletter team notification failed {"code":"ESOCKET","command":"CONN",…,"missing":[]}`.
- Email rendering screenshots (640 px desktop, 390 px phone) → VERIFIED readable layout.
- Contact page 1440 / 390 / 360 px → VERIFIED: map inside the column (first attempt FAILED at 390 px — `aspect-ratio` + `min-height` widened the box to 640 px; fixed with a clamped height), social cards one row on desktop, one column on phone, no horizontal overflow; footer social icons unchanged.
- axe serious/critical on /contact → first run FAILED (`label-content-name-mismatch` ×5 on the new cards; fixed by removing aria-label and adding hidden "(opens in a new tab)"); rerun VERIFIED 0 from this change; 1 pre-existing on `.fab-wa` (R-25).
- Map tiles → NOT VERIFIED in sandbox (google.com blocked); check on the live site.
- Live delivery on the **currently deployed** code (3402be9, team notification only): POST https://alffy.alfinega.com/api/newsletter from a Vercel Sandbox (iad1, egress limited to alffy.alfinega.com), Origin https://alffy.alfinega.com, at 2026-12-12 21:29 UTC → HTTP 200 in 1.7 s; message "New newsletter subscriber: alffy.alfinega@gmail.com" from contact@alfinega.com arrived in Gmail (alffy.alfinega@gmail.com, via the Namecheap forward) within a minute → VERIFIED. Gmail filed it under **Updates**, not Primary.
- Conclusion: since CHG-2026-12-12-11 the SMTP2GO path works end to end. Earlier misses are explained by (a) submissions before that deploy (no env vars, invalid sender) and/or (b) notifications landing in the Gmail Updates tab. No production log exists for older attempts (Hobby: 1 h).
- Auto-replies on production → NOT VERIFIED until this commit is deployed.

> Amendment VER-2026-12-13-01 (live, after deploy dpl_63y8CPVP9ynRYAzeCzBVLf4gv4kG of ca060cc, READY): from a Vercel Sandbox, POST https://alffy.alfinega.com/api/contact, /api/newsletter, /api/audit with visitor email alffy.alfinega@gmail.com at 2026-12-12 21:36 UTC → all three HTTP 200. Within a minute Gmail held all **six** messages: team notifications "New enquiry from Claude Test (please ignore)…", "New newsletter subscriber…", "Free audit request: https://alffy.alfinega.com" and thank-yous "Thanks, we've received your enquiry — Alffy", "You're subscribed to the Alffy newsletter", "We've received your free website audit request — Alffy" → VERIFIED. Gmail sorted them into Updates / Promotions / Primary inconsistently (audit notification went to Promotions) → owner should add a Gmail filter (T-26). Runtime-log query for `[mail]` returned nothing in the window — log ingestion NOT VERIFIED.

### VER-2026-12-13-02 — Location, TikTok, abuse limits (CHG-2026-12-13-03)
- `npx tsc --noEmit -p .` and `next build --webpack` (offline fonts) → VERIFIED (pass).
- Link removal unit check (node): "https://spam.example/win", "www.cheap-pills.top", "bit.ly/abc", "crypto.xyz" → "[link removed]"; "amina@example.com", "Ntinda. It sells bread.", "Version 2.0 … 1.5m" unchanged → VERIFIED.
- Local SMTP end-to-end: 4 × POST /api/contact with the same visitor address and links in the message → 4 team notifications (links intact) + 3 thank-yous (links removed); log "[mail] contact: auto-reply skipped (recipient limit reached)" → VERIFIED.
- /contact 1440 / 820 / 360 px → VERIFIED: no overflow; social cards 3×2 / 2×3 / 1×6; handles "@alffy.alfinega" (first attempt FAILED with "@@alffy.alfinega"; fixed); map iframe src uses the profile coordinates; schema openingHoursSpecification present; footer shows "Barracks Drive, Makindye, Kampala, Uganda" linking to the profile.
- axe serious/critical → VERIFIED 0 on /contact (desktop, tablet, phone), / and /about (`.fab-wa` fixed).
- Map tiles and live auto-reply limits → NOT VERIFIED in sandbox (google hosts blocked); check after deploy.
- Vercel Firewall rule → BLOCKED (MCP 404 "Seawall Config not found … denied access").

### VER-2026-12-13-03 — Official map embed (CHG-2026-12-13-04)
- `npx tsc --noEmit -p .` and `next build --webpack` (offline fonts) → VERIFIED (pass).
- Built `/contact` HTML contains the embed `src` (google.com/maps/embed?pb=…Alffy%20(Alfinega)…) and `referrerPolicy="strict-origin-when-cross-origin"` → VERIFIED.
- No CSP `frame-src`/`default-src` in next.config or vercel.json, so the frame is not blocked → VERIFIED.
- Map rendering → NOT VERIFIED in sandbox (google hosts blocked); check on the live page.

### VER-2026-12-17-01 — EDUCOM portfolio entry; CEO-only team (CHG-2026-12-17-01)
- `grep -rniE "musoke|mwawule|christiana|makindye-secondary|makindyess|Makindye Secondary"` over app, components, lib, content, public, scripts, types, .github, config → VERIFIED: no matches remain outside historical brain records.
- `npm ci --no-audit --no-fund` → VERIFIED (76 packages installed).
- `npm run typecheck` → VERIFIED (pass).
- `npm run build` → VERIFIED (pass; /portfolio and /about/team prerendered; 25 blog slugs still generated).
- Built HTML contains "EDUCOM" on /portfolio and /portfolio/web-design; no built output under `.next/server/app` contains Musoke, Mwawule or Makindye Secondary → VERIFIED.
- EDUCOM screenshot capture in CI / live rendering of the new portfolio card without a screenshot (drawn preview) → NOT VERIFIED in this session (screenshot workflow runs on push).

### VER-2026-12-21-01 — SEO/AEO/GEO (CHG-2026-12-21-01)
- `npm ci`, `npx tsc --noEmit`, `npm run build` → VERIFIED (pass; `/llms.txt`, `/llms-full.txt` prerendered static).
- `next start` + curl: `/robots.txt` lists the AI crawler group; `/llms.txt` lists 8 services, company pages and 25 guides; `/llms-full.txt` 10.2 KB → VERIFIED.
- `/nope` → 404 with only noindex robots tags (`noindex` + `noindex, follow`) → VERIFIED (was `noindex` + `index, follow`).
- JSON-LD parsed on 10 pages; types found: home ProfessionalService/Person/WebSite; service pages + Service/FAQPage/BreadcrumbList; pricing WebPage/BreadcrumbList/FAQPage; team AboutPage/Person; contact ContactPage; blog Blog/BreadcrumbList; posts BlogPosting/BreadcrumbList → VERIFIED. Google Rich Results Test → NOT VERIFIED (run on the preview URL).

### VER-2026-12-21-02 — Loader, progress bar, skeletons (CHG-2026-12-21-02)
- Playwright 1440×900 and 390×844: loader opaque at 0.2 s and 0.6 s, `loader-done` + hidden by 2.4 s after `commit`; second page in the same session → loader `display:none` → VERIFIED.
- Internal link click → `.route-progress[data-state=loading]` → VERIFIED.
- Skeleton components rendered on a temporary preview route (removed before commit), desktop and mobile screenshots → VERIFIED visually. Skeleton appearing during a real navigation → NOT OBSERVED locally (pages fully prefetched; see CHG-2026-12-21-02 decision).
- No new console errors from the loader (only existing 404s for `/_vercel/*` scripts and blocked googletagmanager in the sandbox) → VERIFIED.

### VER-2026-12-23-01 — Two new portfolio entries (CHG-2026-12-23-01)
- Both sites fetched through Vercel → HTTP 200 — VERIFIED.
- `npm run typecheck` and `npm run build` → VERIFIED (pass).
- `next start` + Playwright at 1280 px and 390 px: /portfolio shows 9 cards and "8 client sites"; new cards use the drawn preview → VERIFIED.
- Real screenshots of both sites → NOT VERIFIED (taken by the screenshot workflow after push).

### VER-2026-12-23-02 — EDUCOM as an Alffy initiative (CHG-2026-12-23-02)
- `npm run typecheck` and `npm run build` → VERIFIED (pass).
- Built HTML: "7 client sites" on `/`, `/portfolio` and `/about/story`; two cards tagged "Alffy initiative" on `/portfolio` → VERIFIED.

### VER-2026-12-23-03 — Fresh screenshots of all 9 projects (CHG-2026-12-23-03)
- Screenshot workflow run 51410014321: 9 captured, 0 failed; all desktop and phone images viewed → VERIFIED.
- Without WebGL, innovate.alfinega.com shows "Something went wrong"; with software WebGL it renders → VERIFIED on the GitHub runner. Visitors whose browser has no WebGL probably see the same error (to fix in that site's own code) → NOT VERIFIED on a real device.

### VER-2026-12-30-01 — Portfolio update (CHG-2026-12-30-01)
- All 9 listed sites, hiddenblissea.com and kensingtonug.com opened in a browser on 2026-12-30 → every page loads — VERIFIED.
- Stand-Up Africa Services: `git grep -iE 'English|localStorage'` over all 5 commits of its repository → no match; every page is `lang="fr"`; contact page gives Goma → VERIFIED.
- `node --check scripts/screenshots/capture.mjs` → VERIFIED (pass). `npm run typecheck` and `npm run build` not run locally (packages not installed in this session); the Vercel preview build of 1db45d6 (`next build`, which type-checks) → READY — VERIFIED.
- Preview at 1440 px and 500 px: /portfolio 10 cards, "8 client sites", new links and wording; /portfolio/web-design 10 cards; /about/story "With 8 client sites live" → VERIFIED.
- GitHub Actions (CI run 52807982976, screenshot run 52807525843): queued from 17:56 UTC with no runner assigned for over 30 minutes → BLOCKED at the time of writing. `npm audit` therefore not run; no dependency changed.
- Kensington Academy picture without photos (`hidePhotos`) → NOT VERIFIED; the card shows the drawn preview until a capture has been checked by eye. Hidden Bliss EA's picture still says "safaris" until the next screenshot run.

### VER-2026-12-31-01 — Portfolio pictures (CHG-2026-12-31-01)
- Screenshot workflow run 52819909450: "10 captured, 0 failed" → VERIFIED.
- Kensington Academy, 1280×800 and 390×844: crest, name, text and buttons only; no photo and no face → VERIFIED by eye.
- Hidden Bliss EA, both sizes: shows the current "Uganda itineraries" home page → VERIFIED by eye.
- Vercel preview of commit 1829351, /portfolio at 1440 px and 500 px: the Kensington Academy card shows its picture; "Last captured 30 December 2026" → VERIFIED. The Hidden Bliss EA card was seen at 1440 px only.
- CI for CHG-2026-12-30-01 (closes the BLOCKED line in VER-2026-12-30-01): run 52813655229 on `alffy` → VERIFIED (pass; `npm audit` found 0 vulnerabilities).
- Live page after this change → NOT VERIFIED until it is merged.

### VER-2027-01-02-01 — Website review fixes (CHG-2027-01-02-01)
- `npx tsc --noEmit` and `npm run build` → VERIFIED (pass). CI runs on f849663 and f594ff9, which include `npm audit` → VERIFIED (pass). Vercel builds of the same commits → READY, no build errors — VERIFIED.
- Built HTML: 9 package links on /pricing; services, reasons and steps carry no `opacity:0`; the home page features Kensington Academy and Hidden Bliss EA → VERIFIED.
- Behaviour, real components in jsdom, 17 checks → VERIFIED (pass): cookie line hidden at the top, shown half a screen down, hidden again at the top, nothing stored before a choice, Decline remembered; form prefill for four packages and an unknown one; Escape closes the menu, returns focus, and the menu opens again.
- Layout at phone and desktop sizes → PARTIALLY VERIFIED. The preview asks for a Vercel sign-in, so the new stylesheet and sizes were applied to a copy of the live pages in Chrome, not seen on the preview itself:
  - Cookie line, half a screen down, clear of "Start a project" by 124 / 325 / 243 / 453 / 446 / 576 px at 320x568, 360x740, 375x667, 390x844, 412x823, 412x915. Line height 61 to 76 px.
  - "extraordinary." has 24 / 31 / 33 / 36 px to spare at 320 / 360 / 375 / 390 px.
  - Words under 14 px at phone width: home 48 % → 22 %, Why Alffy 72 % → 6 %. Words under 13 px: 0.
  - 18 pages at 320, 360, 390 and 768 px: no sideways scroll.
  - Form outline contrast, computed: 3.41:1 on the field, 3.55:1 on the page (was 1.18 and 1.23).
- Seen on the live site too, not fixed: at 320 px the home page's "Services in-house" number runs about 20 px past the edge.
- The preview in a real browser, real phone, sending a form, screen reader → NOT VERIFIED.
- Live contact form → FAILED (Vercel runtime errors, R-30). Not touched by this change.

> Amendment 2027-01-02 to VER-2027-01-02-01: CI and the Vercel build of 2b2242b → VERIFIED (pass). Cause of the form failure: SMTP2GO account deleted on 2026-12-23, reported by another session, see R-30.

### VER-2027-01-02-02 — Form email switch (CHG-2027-01-02-02)
- Four settings changed in Vercel → reported by the session that changed them; not rechecked here.
- `lib/api-utils.ts` sets `secure` when `SMTP_PORT` is 465 → read in the code, not run.
- Sending and receiving a form message → NOT VERIFIED (password not set, not redeployed).

### VER-2027-01-02-03 — Form mail through the company hosting (CHG-2027-01-02-03)
- `php hosting/site-mail/test.php`: 35 checks (good token accepted; missing, malformed, expired, not yet valid, forged, swapped claims, `alg` tricks, unknown key, wrong issuer, audience, environment, project and team refused; header injection) → VERIFIED (pass).
- `npx tsc --noEmit`, `npm run build`, `npm audit --omit=dev --audit-level=high` → VERIFIED (pass, 0 vulnerabilities).
- Whole chain on a developer machine (built site, real sender code, test key, stand-in mail program): all three forms give 200 and two mails each with the right recipients and Reply-To; invalid input 400; honeypot sends nothing; a preview token and a dead mail program both give the visitor an error (502) → VERIFIED.
- Uploaded files match the repository by SHA-256 → VERIFIED.
- On the real address: GET 405; no token, forged token (log: signature) and expired token 401; `.keys.json`, `.reasons.log` and `.htaccess` 403 → VERIFIED. `/db/` and the root answer as before (404) → VERIFIED; no file outside `site-mail/` was touched.
- Live form, arrival in the contact mailbox, SPF/DKIM on a delivered mail → recorded after going live.

> Amendment 2027-01-02 to VER-2027-01-02-03, after going live (c02099f, production READY):
> - Three marked tests through the real forms on alffy.alfinega.com in a browser, visitor address = the contact address: contact 17:44:55, newsletter 17:45:24, audit 17:45:53 UTC. Each page showed its success message → VERIFIED.
> - All six mails (three team, three thank-you) are in the contact mailbox, not in spam, with the right From and Reply-To → VERIFIED.
> - Vercel logs hold one line per form, "team notification accepted, auto-reply sent", and no error. The sender's log holds only the two refused test tokens → VERIFIED.
> - SPF and DKIM records for alfinega.com are valid according to the hosting → VERIFIED. SPF/DKIM pass on a mail delivered to an outside inbox → NOT VERIFIED: the contact mailbox is on the same server, so its mail carries no such stamps, and no outside address was approved for a test (T-43).
> - A real phone → NOT VERIFIED.
