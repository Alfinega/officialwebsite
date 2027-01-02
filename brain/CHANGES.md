---
tags: [brain, changes]
created: 2026-12-11
---
# CHANGES

Newest at the bottom. Each entry: ID · files · why · decisions · risks · verification · unresolved.
Branch for all 2026-12-11 entries: `improve/site-overhaul-2026-12` (PR to `alffy`). Commit f008568 and later.

### CHG-2026-12-11-01 — Per-page SEO metadata
- **Files:** `lib/site.ts` (new), `app/layout.tsx`, all 29 `app/**/page.tsx`
- **Why:** every page declared `canonical = https://alffy.alfinega.com` and shared the homepage og:title/og:url (R-01). Seven pages had no description.
- **Decisions:** DEC-002. Descriptions written for the 4 blog posts, 3 legal pages and 3 portfolio sub-pages that lacked them. Blog posts get `og:type=article` + `publishedTime`.
- **Verification:** built HTML inspected — VERIFIED (see VER-2026-12-11-03).

### CHG-2026-12-11-02 — Fonts via CSS variables
- **Files:** 48 component/page files (codemod), `app/globals.css`, `app/layout.tsx`
- **Why:** ~300 inline styles named fonts literally (`'Syne'`). Under Turbopack the self-hosted family is named `syne`, so the literal still matched (CSS family names are case-insensitive) — this was **not** a visible bug in production, contrary to the 2026-12-11 analysis doc, which is corrected. Using `var(--font-*)` is still correct: it carries next/font's metric-matched fallback (less layout shift) and survives a bundler change. Removed the self-referencing `--font-*` declarations from `@theme` (a cycle).
- **Verification:** computed font family on headings = `syne, "syne Fallback"` — VERIFIED.

### CHG-2026-12-11-03 — Responsive layout
- **Files:** `app/globals.css`, codemod across pages (`minmax(Npx` → `minmax(min(Npx,100%)`, horizontal `40px` padding → `var(--gutter)`), HeroSection, PageHero, CTASection, LeadCaptureSection, HoverCard (service row), contact page, TestimonialsSection
- **Why:** at 360 px, grids and cards clipped off the right edge; `overflow-x:hidden` hid it.
- **Verification:** probe for un-clipped overflow on 10 pages at 360 px — VERIFIED (VER-04).

### CHG-2026-12-11-04 — Navbar rebuilt
- **Files:** `components/nav/Navbar.tsx`, `app/globals.css`
- **Why:** desktop menu rendered on phones until JS ran (flash); 6 links + CTA overflowed 768–1079 px; dropdowns were hover-only; mobile sheet links were tabbable while hidden.
- **Now:** CSS breakpoint at 1080 px, keyboard/click/hover dropdowns, `aria-current`, `inert` sheet, accordion sub-menus, WhatsApp/email/phone in the sheet. Portfolio dropdown removed (2 of 3 sub-pages were empty); label "Work".
- **Verification:** screenshots 360/1440 — VERIFIED visually. Keyboard navigation — NOT VERIFIED (manual check needed).

### CHG-2026-12-11-05 — Floating WhatsApp + cookie banner
- **Files:** `components/ui/WhatsAppButton.tsx`, `components/ui/CookieBanner.tsx`, `app/globals.css`
- **Why:** the WhatsApp button covered the cookie banner's Decline button.
- **Now:** button lifts above the banner while it is open; icon-only under 480 px; pre-filled message names the page's topic; banner appears after 1.2 s; Consent Mode v2 fields added.
- **Verification:** screenshot — VERIFIED.

### CHG-2026-12-11-06 — Form API hardening
- **Files:** `lib/api-utils.ts`, `app/api/contact/route.ts`, `app/api/newsletter/route.ts`
- **Why:** user input went into email HTML unescaped; newsletter had no size cap; origin check unused; `CONTACT_TO` ignored.
- **Now:** `readForm()` (origin, rate limit, 10 KB cap, honeypot), `clean()`, `escapeHtml()`, strict email check, CR/LF stripped from subjects, shared transporter, field-level errors.
- **Verification:** typecheck — VERIFIED. Live email send — NOT VERIFIED (needs SMTP credentials; test on the Vercel preview).
- **Risk:** origin allow-list is `alffy.alfinega.com`, localhost, and `*.vercel.app` outside production. A new custom domain must be added to `ALLOWED_ORIGINS`.

### CHG-2026-12-11-07 — Forms rebuilt + free audit endpoint
- **Files:** `components/ui/ContactForm.tsx`, `components/ui/NewsletterForm.tsx`, `components/sections/LeadCaptureSection.tsx`, `lib/use-submit.ts` (new), `app/api/audit/route.ts` (new)
- **Why:** the audit form posted to the newsletter API with only an email; labels were not linked to inputs; 14 px inputs zoom on iOS; contact form was two columns at every width.
- **Now:** labelled fields, phone/WhatsApp field, budget ranges aligned to /pricing, inline errors, success states, GA4 `generate_lead`.
- **Verification:** axe-core — no serious/critical issues on checked pages (VER-05). Submit flow end-to-end — NOT VERIFIED.

### CHG-2026-12-11-08 — Sitemap and IndexNow
- **Files:** `lib/sitemap-data.ts` (new), `app/sitemap.ts`, `app/api/indexnow/route.ts`, `.github/workflows/indexnow.yml`, `.env.example`
- **Why:** every `lastModified` was build time; IndexNow pinged 6 URLs; endpoint was open to anyone.
- **Now:** real dates, 27 URLs (empty portfolio pages removed), IndexNow sends every sitemap URL, optional trigger secret.
- **Action needed:** set `INDEXNOW_TRIGGER_SECRET` in Vercel and in GitHub Actions secrets (same value). Until both are set the endpoint stays open, as before.
- **Verification:** sitemap 27 `<url>` entries — VERIFIED. IndexNow call — NOT VERIFIED (production only).

### CHG-2026-12-11-09 — Honest content
- **Files:** `components/sections/HeroSection.tsx`, `components/sections/TestimonialsSection.tsx`, `components/sections/PortfolioPreview.tsx`, `app/portfolio/page.tsx`, `app/portfolio/web-design/page.tsx`, `lib/projects.ts` (new), `components/work/ProjectCard.tsx` (new), `app/contact/page.tsx`, service pages
- **Now:** hero stats = 7 client sites (Alffy's own site no longer counted), 6 services, UGX prices published, founded 2025 (removed "24/7" and "5★"); testimonials hidden (DEC-006); case study no longer claims Next.js for a site built in HTML; "one working day" promise (DEC-007); browser-frame project cards with optional real screenshots (`image` field).
- **Verification:** screenshots — VERIFIED.

### CHG-2026-12-11-10 — Performance
- **Files:** `components/3d/BabylonHero.tsx`, `BabylonSceneInner.tsx`, `babylon-shared.tsx`, `components/sections/PageHero.tsx`, `components/layout/LenisProvider.tsx`, `app/layout.tsx`, `components/layout/Footer.tsx`, `components/ui/HoverCard.tsx`, `public/*.png`, `vercel.json`
- **Now:** 3D gate (DEC-005), render only when visible, frame-rate-independent animation; Lenis lazy and desktop-only; preloader removed (DEC-008); GA script `lazyOnload`; Footer and HoverCard are server components; PNGs compressed 1.2 MB → 280 KB; long cache headers for static assets.
- **Verification:** VER-06 measurements — VERIFIED locally (no network throttling).

### CHG-2026-12-11-11 — Dependencies and headers
- **Files:** `package.json`, `package-lock.json`, `vercel.json`
- **Now:** next 16.2.9 → 16.5.1, nodemailer 9 → 10.6.6, @types/nodemailer 8, `npm audit fix`. Headers: HSTS, COOP, baseline CSP (`base-uri`, `form-action`, `frame-ancestors`, `object-src`, `upgrade-insecure-requests`); removed obsolete X-XSS-Protection. A full script CSP is T-06.
- **Verification:** `npm audit --omit=dev` → 0 vulnerabilities — VERIFIED. Headers — NOT VERIFIED (apply only on Vercel).

### CHG-2026-12-11-12 — Accessibility and CI
- **Files:** `app/globals.css` (skip link, reduced motion, focus, contrast tokens), `app/layout.tsx` (`lang="en-UG"`, skip link), `components/ui/PricingFAQ.tsx`, `.github/workflows/ci.yml` (new), `package.json` (`check` script, engines)
- **Now:** `--text-dimmer` #6A6A8A (3.9:1) → #7E7EA2 (5.25:1); small blue text → `--blue-bright` #4C86F2; reduced-motion honoured site-wide; CI runs typecheck, audit and build on PRs.
- **Verification:** axe-core before: 5–6 serious/critical rule failures per page; after: 0 on 6 checked pages — VERIFIED (VER-05).

### CHG-2026-12-11-13 — Brain folder restructured
- **Files:** `brain/README.md`, `PROJECT.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `CHANGES.md`, `RISKS.md`, `VERIFICATION.md`, `TASKS.md`, `SNAPSHOTS/2026-12-11.md` (all new); dated amendments appended to `PROJECT_BRAIN.md` and `STYLE_GUIDE.md`. Nothing deleted.

---
## 2026-12-12 — second round (CEO requests: process bug, logo, articles, screenshots, 3D on mobile, app design service)

### CHG-2026-12-12-01 — Process section overlap on phones (bug from CEO screenshots)
- **Files:** `components/sections/ProcessSection.tsx`, `app/globals.css` (`.process-grid`, `.process-aside`)
- **Cause:** the heading column was `position: sticky; top: 100px` at every width. On phones the grid stacks, so the heading pinned under the navbar and the steps scrolled over it.
- **Fix:** sticky only at ≥ 900 px (two columns). Steps are now an `<ol>` of `<li>`, titles are `<h3>`.
- **Verification:** emulated 390 × 844 phone, scrolled to three positions through the section — no overlap — VERIFIED.

### CHG-2026-12-12-02 — Logo redrawn as vector + full export set
- **Files:** `scripts/brand/build_logo.py`, `scripts/brand/export.sh`, `public/brand/**` (SVG, PNG, WebP, PDF, EPS, README), `public/favicon.ico`, `favicon-16/32/48`, `icon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `icon-maskable-512.png`, `logo.png`, `logo-nav.png`, `og-image.png`, `public/manifest.json`, `app/layout.tsx` (icons), `components/nav/Navbar.tsx`, `components/layout/Footer.tsx`
- **Why:** the old logo was a raster AI image with a texture that blurred at small sizes and a generator sparkle mark (R-11).
- **Now:** exact geometry (symmetric strokes, overhanging crossbar), continuous silver gradient, ALFINEGA in Cinzel 500 and Alffy in Syne 800 converted to outlines; variants: stacked, mark, horizontal lockup, mono black/white/blue, app icon, maskable icon, bold favicon geometry for 16–48 px, OG image.
- **Verification:** rendered previews at 16, 32, 48, 64 px and full size — VERIFIED visually. Old raster files replaced in place (same paths); git history keeps them.

### CHG-2026-12-12-03 — Real portfolio screenshots via a self-hosted tool
- **Files:** `content/projects.json` (new source of project data), `lib/projects.ts`, `scripts/screenshots/capture.mjs`, `.github/workflows/screenshots.yml`, `public/work/*.webp`, `public/work/manifest.json`, `components/work/ProjectCard.tsx`, `app/portfolio/page.tsx`, `app/globals.css`
- **How:** headless Chrome on GitHub's runner photographs each live site (desktop 1440 × 900, phone 390 × 844), saves WebP and a manifest, and commits them. Weekly (Mon 03:17 UTC), on demand from the Actions tab, and when the project list changes. No third-party screenshot API. A failed capture keeps the previous image.
- **First run:** 2026-12-12 03:13 UTC, run 48923821374 — 6 of 7 captured (commit c1a638d). `makindyess.dev.alfinega.com` failed: `net::ERR_CERT_DATE_INVALID` (R-15).
- **Note:** GitHub runs scheduled workflows only on the default branch, so the weekly refresh starts after merge to `alffy` (R-19).

### CHG-2026-12-12-04 — 3D on phones (supersedes DEC-005, see DEC-010)
- **Files:** `components/3d/BabylonHero.tsx`, `components/3d/BabylonSceneInner.tsx`, `components/3d/babylon-shared.tsx` (`ResponsiveRig`), `components/sections/HeroSection.tsx`, `app/globals.css`
- **Now:** loads on any device with WebGL, ≥ 2 GB RAM (if reported), no reduce-motion, no data saver; after the hero is visible and the browser is idle. Render resolution capped at 1.5× on touch devices; portrait screens use a fixed horizontal field of view so scenes stay framed; home scene lifted behind the headline on portrait phones (CSS); canvas `tabindex=-1` and `pointer-events: none` so it never takes focus or hijacks scrolling.
- **Tried and removed:** moving the camera target / `targetScreenOffset` — react-babylonjs re-applies camera props on render, so it did not stick on the home scene. Replaced by a CSS transform.
- **Verification:** emulated phone (390 × 844, DPR 2, touch, SwiftShader WebGL): one canvas at 585 × 1266 px on `/` and on `/services/app-design`; framed behind headline — VERIFIED. Real-device battery/data impact — NOT VERIFIED (R-17).

### CHG-2026-12-12-05 — New service: Web, Mobile & Desktop App Design
- **Files:** `app/services/app-design/page.tsx` (new), `app/services/page.tsx`, `components/sections/ServicesSection.tsx`, `components/nav/Navbar.tsx`, `components/layout/Footer.tsx`, `components/ui/ContactForm.tsx`, `components/ui/WhatsAppButton.tsx`, `lib/sitemap-data.ts`, `app/layout.tsx` (schema), `components/sections/HeroSection.tsx` (7 services), service eyebrows renumbered 02→07, `app/about/story/page.tsx` (Dec 2026 milestone; "8 live projects" → "7 client sites")
- **Content:** platforms, deliverables, three engagement types with fixed quotes after discovery (no invented prices), process, FAQ with FAQPage schema, Service schema.

### CHG-2026-12-12-06 — Blog content system + 24 articles
- **Files:** `lib/blog.ts`, `app/blog/[slug]/page.tsx`, `app/blog/page.tsx`, `components/blog/BlogIndex.tsx`, `components/blog/ShareBar.tsx`, `content/blog/*.md` (24), `app/sitemap.ts`, `lib/sitemap-data.ts`, `app/api/indexnow/route.ts` (reads live sitemap), `package.json` (`marked` 17); removed `app/blog/<6 slugs>/page.tsx`, `components/ui/BlogSchema.tsx`, `HoverBlogCard`
- **Articles:** 6 existing rewritten and expanded at the same URLs (original dates kept, `updated: 2026-12-12`; unsourced figures removed); 18 new. ~22,000 words. Categories: Web Design, App Design, SEO, Marketing, Branding, Security, Media, Business.
- **Article page:** table of contents, heading anchors, reading time, breadcrumbs, BlogPosting + BreadcrumbList schema, share bar (WhatsApp first), category CTA, related posts.
- **Fact checks:** the data-protection article was checked against DLA Piper's summary and NITA-U (registration under Reg. 13; immediate breach notification to PDPO; PDPO decides on notifying individuals); payment providers checked against Flutterwave's Uganda docs and Pesapal's Uganda site. Sources listed in the article.
- **Verification:** 24 posts statically generated; no broken internal links (script); axe clean on sampled articles — VERIFIED.

### CHG-2026-12-12-07 — Page hero grows with its content
- **Files:** `components/sections/PageHero.tsx`
- **Why:** long titles on phones pushed the eyebrow under the navbar (/blog).
- **Fix:** `minHeight` instead of `height`; padding below the navbar.

### CHG-2026-12-12-08 — Accessibility follow-ups
- **Files:** `lib/blog.ts` (checklists render as visual boxes, not unlabelled checkboxes), `app/globals.css` (active filter-chip count contrast)
- **Verification:** axe-core serious/critical on `/`, `/blog`, two articles, `/services/app-design`, `/portfolio`, `/contact`, `/pricing` → 0 — VERIFIED.

### CHG-2026-12-12-09 — New service: Event Coverage & Live Streaming (Service 06)
- Branch: feature/event-coverage-streaming (from origin/alffy bfb2d0d). Requested by owner: "video and photo coverage plus streaming".
- Added: app/services/event-coverage-streaming/page.tsx (coverage types, events, deliverables, 3 coverage options "Quoted per event in UGX", process, 7 FAQs, Service + FAQPage JSON-LD, CTA + WhatsApp); content/blog/live-streaming-event-checklist-uganda.md (Media category, links to the service and the data-protection article).
- Updated: app/services/page.tsx (inserted 06, renumbered 07 archviz / 08 security, "8 services.", meta description), components/sections/ServicesSection.tsx, components/nav/Navbar.tsx, components/layout/Footer.tsx, components/ui/ContactForm.tsx, components/ui/WhatsAppButton.tsx, lib/sitemap-data.ts, app/layout.tsx knowsAbout (+Event photography, Live streaming), components/sections/HeroSection.tsx (services stat 7→8), eyebrows of architectural-visualisation ("Service 07") and cybersecurity-data ("Service 08").
- Rationale: see DEC-015. No prices, equipment lists, client names or turnaround days invented.

### CHG-2026-12-12-10 — 3D heroes rebuilt as recognisable models
- Requested by CEO: "enhance the 3d so that it's not just shapes but 3d models, understandable and relevant". Pushed directly to `alffy` on his explicit instruction (DEC-017).
- Added: components/3d/kit.ts (modelling toolkit: primitives, lathes, earcut-extruded outlines, canvas textures, contact shadows, material cache, disposal), components/3d/screens.ts (canvas painters: website, mobile site, app UI, dashboard, search results, code editor, video editor, live stream, documents, business cards, clapper, gauge, server panel, wireframes…), components/3d/models.ts (laptop, phone, tablet, monitor, browser window, DSLR, camcorder, tripod, live signal, softbox, magnifier, bar chart, map pin, megaphone, gauge, swatch fan, business cards, pencil, pen-tool curve, clapperboard, film reel, modern villa with pool and trees, shield, padlock, server rack, database, person bust, desk, plant, mug, book, trophy, rocket, briefcase, envelope, chat bubble, document, seal, coins, price tag, ID badge), components/3d/stage.tsx (studio lights, own camera, automatic framing from model bounds: upper-right on wide screens, upper band on portrait; real-time animation; full disposal), components/3d/scenes.tsx (one composition per variant; portfolio scenes cycle the real client screenshots from public/work).
- Changed: BabylonSceneInner.tsx (lazy-loads the single scenes chunk), babylon-shared.tsx (ResponsiveRig now only resolution cap + tabindex; camera logic moved to Stage), BabylonHero.tsx (new variants svc-app, svc-event, blog-app, blog-security, blog-media; `compact` prop), PageHero.tsx (`compact3d` prop), app/blog/[slug]/page.tsx (compact3d + per-article scene), lib/blog.ts (SCENE_BY_SLUG; App Design/Security/Media categories get their own scenes), app/services/app-design (svc-app), app/services/event-coverage-streaming (svc-event), components/sections/HeroSection.tsx + app/globals.css (`.home-hero-content` reserves a band under the navbar on portrait screens so the desk scene sits above the headline; old translateY hack removed), package.json (+earcut 3.0.2, +@types/earcut dev).
- Removed: components/3d/scenes/ (six abstract-shape scene files).

### CHG-2026-12-12-11 — Form email moved to SMTP2GO; sender from `SMTP_FROM`
- Requested by CEO: "update the necessary variables" with an SMTP2GO SMTP user (screenshot of app-eu.smtp2go.com). Credentials are kept only in Vercel environment variables, never in the repo.
- **Vercel (project `alffy`, Production + Preview), set 2026-12-12:** `SMTP_HOST=mail-eu.smtp2go.com`, `SMTP_PORT=587`, `SMTP_USER` (SMTP2GO login), `SMTP_PASS` (type *sensitive*), `CONTACT_TO=contact@alfinega.com`, `SMTP_FROM=contact@alfinega.com`. Before this, the project had **no** environment variables, so every form send would have failed (Gmail default host, no credentials).
- **Files:** `lib/api-utils.ts` (`from` uses `SMTP_FROM`, falls back to `SMTP_USER`), `.env.example` (SMTP2GO layout, `SMTP_FROM`; no secret values).
- **Why:** the old code used `SMTP_USER` as the sender address. An SMTP2GO login is not an email address, so every message would be rejected. See DEC-018.
- **Risks:** R-23 (sender domain verification, password exposure). R-10 amended.
- **Verification:** VER-2026-12-12-07.
- **Unresolved:** live send not tested; env vars only reach a deployment built after 2026-12-12 ~20:00 EAT, pushed directly to `alffy` on CEO instruction (DEC-019); the push triggers the production deployment that picks them up.

### CHG-2026-12-13-01 — Thank-you auto-replies for every form; mail diagnostics
- Requested by CEO (2026-12-13): "I am not receiving emails from the forms … I need immediately when a user fills in a form to be replied with a thank you email in relation to which form he filled in and the information filled in."
- **Investigation (before code):** Gmail (alffy.alfinega@gmail.com, which receives the Namecheap forwards) has **no** form email ever — no notification, no bounce, no spam. The `contact@` forward itself works (an outside email to contact@alfinega.com arrived 2026-09-04). Namecheap DNS has the SMTP2GO records (`s821337._domainkey`, `em821337`, `link` CNAMEs); no MX records (mail = Namecheap Email Forwarding, SPF `include:spf.efwd.registrar-servers.com`). Vercel runtime logs for yesterday are gone (Hobby keeps 1 hour). A live test on the deployed code then succeeded end to end (VER-2026-12-13-01), so delivery has worked since CHG-2026-12-12-11; the notifications land in Gmail's Updates tab. The old code also logged errors without SMTP detail.
- **Files:** `lib/api-utils.ts` (`deliver()` sends team notification + auto-reply together with `Promise.allSettled`; `sendAutoReply()`; SMTP connect/greeting/socket timeouts; `[mail]` success/failure logs with SMTP code, command, response and names of missing settings — never values), `lib/email-templates.ts` (new: `contactThankYou`, `newsletterThankYou`, `auditThankYou`; table layout, inline CSS, plain-text twin, every user value escaped, long text clipped at 1,500 chars), `lib/time.ts` (new: Kampala time "13 Dec 2026, 09:41 EAT"), `app/api/contact/route.ts`, `app/api/newsletter/route.ts`, `app/api/audit/route.ts`.
- **Behaviour:** visitor gets a thank-you specific to the form (enquiry / newsletter welcome / audit request) with a "What you sent us" table and next steps; `Reply-To` is the team inbox; headers `Auto-Submitted: auto-replied`. The request returns success when the team notification is accepted; a failed thank-you is logged only (DEC-020).
- **Risks:** R-24 (auto-reply abuse). **Verification:** VER-2026-12-13-01.

### CHG-2026-12-13-02 — Contact page: map and social sections
- Requested by CEO (2026-12-13): "Add map and social sections on the contact page".
- **Files:** `app/contact/page.tsx` (section "Find us": Google Maps embed of "Makindye, Kampala, Uganda", lazy-loaded, 280–480 px tall, "Open in Google Maps" + call buttons; section "Follow us": cards for Instagram, Facebook, X, LinkedIn, WhatsApp with handle and one-line purpose), `lib/socials.ts` (new: social list moved out of the footer so footer and contact page share one source), `components/layout/Footer.tsx` (imports it), `app/globals.css` (card hover/focus, reduced-motion).
- **Not added:** a street address (none on record) and TikTok (profile URL not on record) — T-25.
- **Risks:** R-25. **Verification:** VER-2026-12-13-01.

### CHG-2026-12-13-03 — Exact location, hours, TikTok; auto-reply abuse limits; WhatsApp button label
- Requested by CEO (2026-12-13): "Do me the honors, every information that you need is available on the Internet" (follow-ups from CHG-2026-12-13-01/02: map location, TikTok, rate limiting).
- **Sources:** Google Business Profile "Alffy (Alfinega)" via Google Places (Barracks Drive, Kampala; 0.2870913, 32.5775217; Mon–Fri 08:00–18:00; phone +256 747 113 059 matches; https://maps.google.com/maps?cid=1573173094512985203). TikTok handle `@alffy.alfinega` from TikTok's account emails ("This email was generated for @alffy.alfinega"). Web search found neither.
- **Files:** `lib/site.ts` (`street`, `geo`, `mapsUrl`, `hours`, `social.tiktok`), `app/layout.tsx` (ProfessionalService schema: streetAddress, GeoCoordinates, hasMap, openingHoursSpecification), `lib/socials.ts` (+TikTok), `app/contact/page.tsx` (map pinned to the profile coordinates; "Open in Google Maps" opens the business profile; Location card links to it; new Hours card; heading/lead mention Barracks Drive and hours; TikTok blurb; social grid 3×2), `components/layout/Footer.tsx` (address links to the profile; TikTok icon via shared list), `lib/api-utils.ts` (`autoReplyAllowed()`: ≤3 thank-yous per recipient per hour per instance; team notification always sent), `lib/email-templates.ts` (`noLinks()`: links in the visitor's copy of name/message become "[link removed]"; team copy unchanged), `components/ui/WhatsAppButton.tsx` (aria-label "Chat with us on WhatsApp" matches visible text; fixes R-25 a11y item).
- **Not done:** Vercel Firewall rate-limit rule — the Vercel MCP connection is refused firewall access ("Seawall Config not found … denied access"; needs the connector re-authorised with firewall scope). See R-24, T-05.
- **Verification:** VER-2026-12-13-02. **Decision:** DEC-021.

### CHG-2026-12-13-04 — Contact map uses Google's official business embed
- Requested by CEO (2026-12-13): pasted the Google Maps `<iframe>` for "Alffy (Alfinega)" — "Update as necessary".
- **Files:** `lib/site.ts` (`SITE.mapsEmbed` = the supplied embed URL), `app/contact/page.tsx` (map iframe uses `SITE.mapsEmbed`; `referrerPolicy` now `strict-origin-when-cross-origin`, as in Google's snippet). Kept the site's own sizing, title, lazy loading and styling instead of the snippet's fixed 600×450.
- **Why:** the official embed shows the Alffy place card (name, rating, directions) instead of a bare coordinate pin. Place ID `0x15d508982ca60473` = cid `1573173094512985203`, the same profile as `SITE.mapsUrl` — VERIFIED by conversion.
- **Verification:** VER-2026-12-13-03.

### CHG-2026-12-17-01 — Replace Makindye Secondary School with EDUCOM; team reduced to CEO
- Requested by CEO (2026-12-17): "remove the makindye ss project, replace it with educom.alfinega.com" and "Remove all other team members, leave only the ceo".
- **Files:** `content/projects.json` (`makindye-secondary-school` → `educom`, name EDUCOM, url https://educom.alfinega.com, sector Education, location Uganda, accent #22B8A6, tags School management / Mobile money; description from the live site meta), `public/work/manifest.json` (removed stale `makindye-secondary-school` cert-error entry), `app/about/team/page.tsx` (metadata description, CEO-only; removed `LEADS` array and lead cards; subtitle now "Led by our founder"), `app/about/page.tsx` (removed Lead Developer / Managing Director from founder paragraph), `app/about/story/page.tsx` (Jan 2025 timeline no longer names the two other leaders; Mid 2025 client list now Makindye Junior Academy and EDUCOM; founder paragraph no longer mentions "bringing on the right leadership"), `components/3d/scenes.tsx` (`aboutTeam` scene now one person + two chat bubbles), `public/team/musoke-joshua.jpg` and `public/team/mwawule-christiana.jpg` deleted.
- **Risks:** R-15 closed (project removed); T-17 obsolete; T-13 still 6 of 7 screenshots — EDUCOM capture pending next screenshot workflow run.
- **Verification:** VER-2026-12-17-01.

### CHG-2026-12-21-01 — SEO, AEO and GEO pass after the website standing check
- Requested by CEO (2026-12-21): "resolve all the problems which can be solved by the source code editing, do the seo, aeo and geo and add everything that is missing". Follows a standing check of the live site (search, AI assistants, directories): on-page SEO was strong but the brand is nearly invisible off-site (3 Google visitors in 30 days).
- **Fixed:** the 404 page carried two contradicting robots tags ("noindex" injected by Next.js + "index, follow" from the layout). `app/not-found.tsx` now sets `noindex, follow` and a "Page not found" title.
- **Added:**
  - `/llms.txt` and `/llms-full.txt` (llmstxt.org) — `lib/llms.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`; static, generated from the same data as the pages; linked from `<head>` as `alternate text/plain`.
  - `app/robots.ts`: explicit allow rules for search and AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot, Bingbot …); `/api/` still disallowed.
  - `lib/schema.ts` + `components/seo/JsonLd.tsx`: BreadcrumbList, FAQPage, Service (with UGX starting offer), WebPage helpers. JSON-LD now escapes `<`.
  - `components/seo/ServiceFAQ.tsx` + `lib/services.ts`: visible "Questions clients ask" sections with FAQPage + Service + BreadcrumbList schema on the six service pages that had none (web design, SEO, branding, media, archviz, cybersecurity). Every answer restates facts already on the site (prices, delivery days, 3-month SEO minimum, out-of-scope list, payment terms).
  - Breadcrumbs on app-design, event coverage, services hub (+ ItemList), about ×4 (AboutPage), contact (ContactPage), pricing (+ FAQPage from `lib/pricing-faq.ts`, shared with the accordion), portfolio ×2 (CollectionPage), careers, blog index.
  - Root ProfessionalService: description, slogan, founder (Person `#founder`, Mr. Mullo Nashiifu), ContactPoint, OfferCatalog of all 8 services.
  - Search Console / Bing verification tags from env `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` (printed only when set).
- **Refactor:** services list moved from `app/services/page.tsx` to `lib/services.ts`.
- **Not code (owner actions, T-28…T-31):** apex `alfinega.com` → subdomain redirect has no status set in Vercel Domains (default temporary); directory listings; Search Console/Bing verification; public GitHub repo outranks the site for the brand name.
- **Verification:** VER-2026-12-21-01.

### CHG-2026-12-21-02 — Branded page loader, route progress bar, skeleton screens
- Requested by CEO (2026-12-21): "a page loader that fits the website description, plus skeleton screens on top of that".
- **Files:** `components/ui/PageLoader.tsx` (server-rendered; the six strokes of the Alffy "A" mark draw in, blue crossbar, "ALFFY" wordmark, sweep line, "Your Digital Agency in Kampala"), `components/ui/RouteProgress.tsx` (2 px blue top bar on internal link clicks), `components/ui/Skeleton.tsx` (hero, cards, rows, article shapes), `app/loading.tsx`, `app/services/loading.tsx`, `app/portfolio/loading.tsx`, `app/blog/loading.tsx`, `app/blog/[slug]/loading.tsx`, `app/layout.tsx` (`suppressHydrationWarning` on `<html>` because the loader scripts add `loader-skip` / `loader-done` classes before hydration), `app/globals.css`, shimmer placeholders (`.skel-bg`) behind project screenshots, the CEO photo and the contact map.
- **Decisions (DEC-022):** loader shows once per browser session, leaves at `load` (min 0.7 s, max 1.6 s; CSS failsafe 2.4 s), hidden without JS, still mark under reduced motion — so crawlers and repeat page views are not delayed. Next.js shows `loading.tsx` only when the route's loading shell was prefetched but its data was not; this site is fully static and prefetches whole pages, so on normal connections navigation is instant and the skeleton rarely appears. The progress bar covers slow navigations where the shell was not prefetched (per Next.js docs "Slow networks").
- **Risk:** R-26 — a full-screen first-visit loader can delay Largest Contentful Paint as measured by Lighthouse/CrUX. Watch Speed Insights for two weeks (T-21); if mobile LCP worsens, shorten the max or remove the overlay and keep the progress bar.
- **Verification:** VER-2026-12-21-02.

### CHG-2026-12-23-01 — Hidden Bliss and Innovation Club added to the portfolio
- Requested by CEO (2026-12-23): "add innovate.alfinega.com and hiddenblissea.dev.alfinega.com to the portfolio".
- **Files:** `content/projects.json` (`hidden-bliss`, `innovation-club`; descriptions written from the live sites), `lib/projects.ts` (optional `own` flag; `CLIENT_COUNT` skips own projects), `app/about/story/page.tsx` (7 → 8 client sites).
- **Decision:** Innovation Club calls itself "An Alffy (Alfinega) initiative", so it has a card tagged "Alffy initiative" but is not counted as a client site. Cards: 9. Client sites: 8.
- **Risks:** R-04 also applies to Hidden Bliss (`*.dev.alfinega.com`, `noindex, nofollow`).
- **Verification:** VER-2026-12-23-01.
- **Unresolved:** screenshots come from the "Portfolio screenshots" workflow; until it runs, both cards show the drawn preview.

### CHG-2026-12-23-02 — EDUCOM marked as an Alffy initiative
- Requested by CEO (2026-12-23): "infact educom is also an alffy initiative".
- **Files:** `content/projects.json` (`educom`: `own: true`, tag "Alffy initiative"), `app/about/story/page.tsx` (EDUCOM no longer described as a client project; client count back to 7).
- **Supersedes** the count in CHG-2026-12-23-01: 9 cards, 7 client sites, 2 Alffy initiatives (EDUCOM, Innovation Club).
- **Verification:** VER-2026-12-23-02.

### CHG-2026-12-23-03 — Screenshot tool: software WebGL, error-page guard
- **Files:** `scripts/screenshots/capture.mjs`, `public/work/` (first Innovation Club capture removed: it showed the site's "Something went wrong" screen).
- **Now:** Chrome renders WebGL in software on the runner, page errors are logged, and a capture that shows an error screen counts as failed, so the previous image (or the drawn preview) stays.

### CHG-2026-12-30-01 — Portfolio brought up to date; Kensington Academy added
- Requested by CEO (2026-12-30): "check around, and update my portfolio page".
- **Added:** Kensington Academy (https://kensingtonug.com), a football academy for children in Kisaasi, Kampala. Cards: 10. Client sites: 8. Own products: 2.
- **Corrected from each live site:**
  - Hidden Bliss → **Hidden Bliss EA**, link now https://hiddenblissea.com (was the dev address), wording follows the site's "itineraries", location Kisaasi, Kampala.
  - Stand-Up Africa Services: the site is in French only and its office is in Goma, DR Congo. The card and the case study said bilingual, with a language toggle, in Kampala. No commit of its repository ever held an English version or a toggle. Title, subtitle, Challenge and Approach rewritten from the site. The Result paragraph is unchanged and still unsupported (R-12).
  - Kennedy Secondary School: Kawuku, Wakiso (was Kampala); the calendar and parents section named on the card no longer exist.
  - Light High School: Seguku, Wakiso; the card now lists what the site holds instead of a search-ranking claim.
  - NAGABA Association: western Uganda; the card no longer presents donations as its main feature.
  - Innovation Club: live classes, coding practice in the browser and marked assignments (relaunched 2026-12-24).
  - EDUCOM: "for Ugandan schools", as in the site's own title. Makindye Junior Academy: "prospectus" removed, the site has none.
- **Page wording:** "hosted on Alffy infrastructure" removed (Kensington and Hidden Bliss run on the clients' own hosting); "across Uganda" → "in Uganda and DR Congo, plus our own products" on /portfolio and /portfolio/web-design; `llms.txt` line.
- **Count:** /about/story now reads `CLIENT_COUNT` instead of a typed number, so it cannot drift again.
- **Files:** `content/projects.json`, `lib/projects.ts`, `lib/llms.ts`, `app/portfolio/page.tsx`, `app/portfolio/web-design/page.tsx`, `app/about/story/page.tsx`, `scripts/screenshots/capture.mjs`, `public/work/*`.
- **Decisions:** DEC-024 (children's faces), DEC-025 (cards follow the live site). DEC-023 is used by open pull request 6.
- **Risks:** R-27, R-28; R-04, R-12 and R-16 amended.
- **Verification:** VER-2026-12-30-01.
- **Unresolved:** T-32 … T-34.

### CHG-2026-12-31-01 — Kensington Academy and Hidden Bliss EA pictures from the screenshot workflow
- Requested by CEO (2026-12-30): "trigger the action, dont take your own screenshots".
- **Files:** `public/work/kensington-academy.webp`, `public/work/kensington-academy-mobile.webp` (new), `public/work/hidden-bliss.webp`, `public/work/hidden-bliss-mobile.webp`, `public/work/manifest.json`. All five come unedited from workflow run 52819909450 (commit 1829351). The other eight sites were captured again and came out identical.
- **Rationale:** the Kensington Academy card had no picture, and the Hidden Bliss EA picture showed the site's old wording.
- **Attempted and failed on 2026-12-30:** runs 52813495856 and 52813655136 waited without a runner and were cancelled. A test with the `ubuntu-24.04` label (run 52820654245) also got none and was cancelled. Run 52819909450, started by hand at 19:07 UTC, got a runner at 22:50 UTC with no change here. Cause unknown.
- **Decisions:** DEC-026.
- **Risks:** R-29.
- **Verification:** VER-2026-12-31-01.
- **Unresolved:** T-33, T-34, T-35.

### CHG-2027-01-02-01 — Seven quick fixes from the website review
- Requested by CEO (2027-01-02): "using all ui and ux skills that you have thoroughly analyse alffy.alfinega.com", then "Make the fixes" and "use the skills but i meant vercel". Preview only; going live needs the CEO's own word. Review summary: `SNAPSHOTS/2027-01-02-website-review.md`.
- **1. Cookie notice:** one slim line along the bottom (was a box), shown only while the visitor is at least half a screen down. It used to cover "Start a project" and "See our work" on many phones. Analytics stays denied until someone accepts, as before. `components/ui/CookieBanner.tsx`, `app/globals.css`.
- **2. Home page work:** Kensington Academy and Hidden Bliss EA are featured, two to a row. Both run on the clients' own domains. `content/projects.json` (`featured` flags only), `components/sections/PortfolioPreview.tsx`, `components/work/ProjectCard.tsx` (`wide`).
- **3. Headline:** "extraordinary." fits from 320 px. `components/sections/CTASection.tsx`.
- **4. Pricing:** all nine cards have a button that says what it does and opens `/contact?package=<slug>`, which fills in service, budget and the first line of the message. New closing block with "Ask for a quote" and WhatsApp. Prices and features moved unchanged to `lib/packages.ts`. `app/pricing/page.tsx`, `components/ui/ContactForm.tsx`, `components/ui/PricingFAQ.tsx`.
- **5. Invisible sections:** services, reasons and process steps are in the page from the first paint. Their entrance animation is gone, and the three sections no longer ship browser code. `components/sections/ServicesSection.tsx`, `WhySection.tsx`, `ProcessSection.tsx`.
- **6. Text and outlines:** paragraphs 16 px, lists and links 15 px, labels 13 px; nothing meant to be read is under 13 px. Form outlines use the new `--field-border`. 44 files, mostly `fontSize` values.
- **7. Small repairs:** section numbers (02, 03, 03, 05) removed; Escape closes a menu opened by focus or hover and returns focus to its button (`components/nav/Navbar.tsx`); page not found links to work, pricing and WhatsApp (`app/not-found.tsx`).
- **Not changed, by design:** anything that needs the CEO's facts, the service range, the 3D scene, the Stand-Up Africa paragraph.
- **Branch:** starts from `portfolio/pictures` (pull request 8), because Kensington Academy has no picture without it. Merging this also publishes those pictures.
- **Decisions:** DEC-027, DEC-028. **Risks:** R-30, R-31. **Verification:** VER-2027-01-02-01.
- **Unresolved:** T-36 … T-39.

> Amendment 2027-01-02 to CHG-2027-01-02-01: found while checking, same fault as item 3: the web design page's heading "Development." was cut off at 360 px and under. `components/sections/PageHero.tsx` now scales it.

### CHG-2027-01-02-02 — Form email moves from SMTP2GO to the company's own hosting mailbox
- Approved by CEO (2027-01-02): "Yes, switch it". Cause: R-30, the SMTP2GO account was deleted on 2026-12-23.
- **Settings, not code:** `SMTP_HOST`, `SMTP_PORT` (now 465), `SMTP_USER` and `SMTP_FROM` changed in Vercel at 8:28 PM Kampala for Production and Preview, by another session. The values are not written here because this repository is public. `SMTP_PASS` is the owner's to set, and still held the old password when this was written.
- **Files:** `.env.example` (SMTP2GO lines replaced, no values). No application code changed: `lib/api-utils.ts` already uses SSL on port 465.
- **Takes effect** only after the owner saves the password and the live site is redeployed.
- **Decision:** DEC-029. **Risks:** R-30, R-32. **Verification:** VER-2027-01-02-02. **Unresolved:** T-40.

### CHG-2027-01-02-03 — The three forms send through the company hosting, with no password
- Approved by CEO (2027-01-02): "Yes, do all three", to: a small mail sender in a new folder on api.alfinega.com; a live change that makes the contact, audit and newsletter forms use it and nothing else; up to three marked tests to the contact address only.
- **Why:** the forms have failed since 2026-12-25 with login refusals (535). The SMTP2GO account behind them was deleted on 2026-12-23. Visitors saw "We could not send your message".
- **Added:** `hosting/site-mail/index.php` and `.htaccess` (uploaded to `https://api.alfinega.com/site-mail/`), `hosting/site-mail/test.php` (developer machine only, sends nothing, not uploaded).
- **Changed:** `lib/api-utils.ts` (`deliver` now makes one signed call; `sendMail`, `sendAutoReply` and the SMTP transport are gone), the three routes in `app/api/`, `.env.example`, `package.json` (`@vercel/oidc` added, `nodemailer` and its types removed).
- **Unchanged:** pages, form fields, validation, origin check, rate limits, honeypot, the thank-you wording and its limit of 3 per address per hour.
- **Decision:** DEC-030. **Risks:** R-33. **Verification:** VER-2027-01-02-03. **Unresolved:** T-41.
- **Way back:** roll production back to the deployment of 7bad044. That restores the old code, and with it the broken forms.
- Records R-30 … R-32, DEC-026 … DEC-029 and T-35 … T-40 are on branch `review/quick-fixes` (pull request 9), not yet here.

> Amendment 2027-01-02 to CHG-2027-01-02-02: superseded the same evening by CHG-2027-01-02-03. The mailbox password was never set, so those settings never sent a message and are no longer read.
> Amendment 2027-01-02 to CHG-2027-01-02-03: live as c02099f since 17:43 UTC (pull request 10). Results in VER-2027-01-02-03.
