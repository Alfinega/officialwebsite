---
tags: [brain, decisions]
created: 2026-12-11
---
# DECISIONS

Append new decisions at the end. To change one, add a new decision that supersedes it.

## DEC-001 — 2026-07-04 (recorded retroactively from STYLE_GUIDE.md)
Inline styles + CSS variables in components; Tailwind only for reset/tokens. **Status:** partly superseded by DEC-003.

## DEC-002 — 2026-12-11 — One metadata helper sets canonical per page
Root layout must not set `alternates.canonical`, `openGraph.url` or `openGraph.title`. Every page uses `pageMeta()` from `lib/site.ts`. Reason: the layout canonical was inherited by all 29 pages (see R-01).

## DEC-003 — 2026-12-11 — Responsive and interactive styling lives in CSS classes
Inline style objects cannot hold media queries, hover or focus states. Breakpoints, hover, focus and reusable UI (buttons, fields, nav, cards) are classes in `app/globals.css`. One-off inline layout may stay. Supersedes the "inline styles everywhere" part of DEC-001. Not done: a full migration of every inline style (T-08).

## DEC-004 — 2026-12-11 — contact@alfinega.com is the single public email
Used by forms, schema and most pages before this change; the footer alone showed alffy@ (commit e39b129). Unified in `SITE.email`. **Pending CEO confirmation** — if alffy@ is correct, change one line.

## DEC-005 — 2026-12-11 — 3D is a progressive enhancement, desktop only
The CSS `.hero-backdrop` is the design; 3D fades in on capable desktops. Reason: ~820 KB compressed engine on prepaid mobile data in Uganda.

## DEC-006 — 2026-12-11 — Only verified testimonials are shown
A testimonial appears only with `verified: true`: real client, written permission, numbers confirmed. The three existing quotes are hidden pending confirmation (R-03).

## DEC-007 — 2026-12-11 — Response promise is "one working day"
Replaces "within 24 hours" and "24/7 support", which a three-person team cannot guarantee.

## DEC-008 — 2026-12-11 — Remove the preloader
It hid every page for 1.8 s and delayed largest paint. No replacement.

## DEC-009 — 2026-12-11 — Empty portfolio sub-pages are noindex
/portfolio/branding and /portfolio/video have no work: `noindex`, out of the sitemap and the nav until real projects exist. /portfolio/web-design now lists the projects.
