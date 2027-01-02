---
tags: [brain, architecture]
created: 2026-12-11
---
# ARCHITECTURE

```mermaid
graph LR
  subgraph Data
    SITE[lib/site.ts<br/>SITE + pageMeta]
    PROJ[lib/projects.ts]
    SMAP[lib/sitemap-data.ts]
  end
  subgraph Shell
    L[app/layout.tsx] --> NAV[Navbar]
    L --> FOOT[Footer]
    L --> CB[CookieBanner]
    L --> WA[WhatsAppButton]
    L --> AE[AnalyticsEvents]
  end
  subgraph Pages
    P[app/**/page.tsx] -->|metadata| SITE
    P --> PH[PageHero] --> BH[BabylonHero gate] -.capable desktop only.-> BSI[BabylonSceneInner + scenes]
  end
  subgraph Forms
    CF[ContactForm] --> US[lib/use-submit] --> API1[/api/contact/]
    NF[NewsletterForm] --> US --> API2[/api/newsletter/]
    LC[LeadCaptureSection] --> US --> API3[/api/audit/]
    API1 & API2 & API3 --> AU[lib/api-utils: readForm, clean, escape, sendMail]
  end
  SMAP --> SM[app/sitemap.ts]
  SMAP --> IN[/api/indexnow/]
  PROJ --> PC[ProjectCard] --> PP[PortfolioPreview, /portfolio, /portfolio/web-design]
```

## Styling
- Tokens in `app/globals.css` `:root` (`--bg`, `--surface`, `--text*`, `--blue`, `--blue-bright`, `--gutter`, `--nav-h`).
- Shared classes in globals.css: `.container`, `.btn-primary`, `.btn-ghost`, `.field`, `.field-label`, `.form-grid`, `.nav-*`, `.work-*`, `.card-link`, `.svc-row`, `.quote-*`, `.chip`, `.section-index`, `.section-title`, `.hero-backdrop`, `.sr-only`, `.skip-link`.
- Components still carry inline styles for one-off layout; anything responsive or interactive (hover, focus, breakpoints) is a class. See [[DECISIONS#DEC-003]].
- Fonts: next/font (Syne, Outfit, JetBrains Mono) exposed as `var(--font-syne|outfit|mono)`. Never write a literal family name.

## 3D (Babylon)
`BabylonHero` renders `.hero-backdrop` always, then loads the 3D chunk only if: ≥900 px, fine pointer, no reduced motion, no data saver, not 2G/3G, ≥4 cores, ≥4 GB (if reported), WebGL; when in view and the browser is idle. `Engine renderOptions.whenVisibleOnly`. Animation uses engine delta time. Height chain: absolute `inset:0` wrapper inside a sized section.

## APIs
| Route | Purpose | Guards |
| --- | --- | --- |
| POST /api/contact | Project enquiry → email | origin, rate limit (per instance), 10 KB cap, honeypot, validation, HTML escaping |
| POST /api/newsletter | Subscriber → email | same |
| POST /api/audit | Free audit request (website URL) → email | same |
| POST /api/indexnow | Ping IndexNow with every sitemap URL | `x-indexnow-secret` when `INDEXNOW_TRIGGER_SECRET` is set |

Env: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`, `INDEXNOW_KEY`, `INDEXNOW_TRIGGER_SECRET`.

## CI
`.github/workflows/ci.yml`: npm ci → typecheck → `npm audit --omit=dev --audit-level=high` → build, on every PR and push to `alffy`. `.github/workflows/indexnow.yml` pings after deploys.

## Amendment 2026-12-12
- **Content:** `content/projects.json` (portfolio), `content/blog/*.md` (articles). `lib/projects.ts` merges `public/work/manifest.json` screenshots into projects.
- **Blog:** `lib/blog.ts` (front matter, `marked` renderer with heading ids, external-link rel, table wrapper, checklist boxes) → `app/blog/[slug]/page.tsx` (SSG, `dynamicParams = false`) and `app/blog/page.tsx` (featured + `BlogIndex` filter). Sitemap adds posts; IndexNow reads `/sitemap.xml`.
- **3D:** `ResponsiveRig` inside every `<Scene>`: resolution cap (1.5× touch / 2× desktop), portrait FOV mode, canvas tabindex. Gate in `BabylonHero.canRun3D()`.
- **Brand:** `scripts/brand/build_logo.py` → SVGs; `scripts/brand/export.sh` → PNG/ICO/WebP/PDF/EPS.
- **Screenshots:** `scripts/screenshots/capture.mjs` (puppeteer-core + sharp, installed only in the workflow).

> Amendment 2026-12-12 (CHG-2026-12-12-10): 3D layer is now BabylonHero (gate + lazy) → BabylonSceneInner (Engine/Scene, ResponsiveRig) → lazy `scenes.tsx` chunk → `Stage` (lights, camera, auto-framing, animation, disposal) building one composition from `models.ts` (built with `kit.ts`, textures from `screens.ts`). Old components/3d/scenes/* removed.

> Amendment 2026-12-12 (CHG-2026-12-12-11): mail env adds `SMTP_FROM` (sender address; falls back to `SMTP_USER`). Production values (SMTP2GO EU relay, port 587, login, password, sender, inbox) are set only as Vercel environment variables (Production + Preview); nothing is hard-coded.

> Amendment 2026-12-13 (CHG-2026-12-13-01/02): form routes call `deliver(label, team, reply)` in `lib/api-utils.ts` → team notification (`sendMail`) + visitor thank-you (`sendAutoReply`, templates in `lib/email-templates.ts`) in parallel; logs prefixed `[mail]`. Social profiles live in `lib/socials.ts` (footer + /contact). /contact has map (Google Maps embed) and social sections below the form.

> Amendment 2026-12-13 (CHG-2026-12-13-03): business location/hours live in `SITE.street/geo/mapsUrl/hours` (lib/site.ts) and feed the contact page, footer and JSON-LD. `deliver()` checks `autoReplyAllowed()` before the thank-you; templates pass free text through `noLinks()`.

> Amendment 2026-12-13 (CHG-2026-12-13-04): /contact map iframe = `SITE.mapsEmbed` (Google business embed); `SITE.mapsUrl` stays the "Open in Google Maps" link.

> Amendment 2026-12-17 (CHG-2026-12-17-01): `content/projects.json` portfolio = 7 projects; `makindye-secondary-school` replaced by `educom` (`https://educom.alfinega.com`). Stale `makindye-secondary-school` entry removed from `public/work/manifest.json`; next screenshot workflow run captures `educom` and writes `public/work/educom.webp` + `-mobile.webp`. `components/3d/scenes.tsx` `aboutTeam` composition reduced to one person.

> Amendment 2026-12-30 (CHG-2026-12-30-01): `content/projects.json` accepts `hidePhotos: true`; `scripts/screenshots/capture.mjs` then hides every photo, video, frame and background picture outside the header and fails the capture if one is still visible (DEC-024). `app/about/story/page.tsx` reads `CLIENT_COUNT` from `lib/projects.ts`.

> Amendment 2027-01-02 (CHG-2027-01-02-01): `lib/packages.ts` is the price list for `/pricing` and for the contact form's prefill (`/contact?package=<slug>`, read in the browser so `/contact` stays static). `ServicesSection`, `WhySection` and `ProcessSection` are server components. New token `--field-border`; new classes `.cookie-text`, `.cookie-actions`, `.service-row*`.

> Amendment 2027-01-02 (CHG-2027-01-02-02): form email goes through the company's hosting mailbox over SSL on port 465. The same six environment variables are used.

> Amendment 2027-01-02 (CHG-2027-01-02-03): form route → `deliver(form, team, reply)` in `lib/api-utils.ts` → token from `@vercel/oidc` → `POST https://api.alfinega.com/site-mail/index.php` (source in `hosting/site-mail`) → the server's mail program → contact inbox and visitor. `SMTP_*` and `CONTACT_TO` are no longer read.
