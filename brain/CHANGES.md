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
