---
tags: [brain, project]
created: 2026-12-11
---
# PROJECT — current state

## Business
| Field | Value |
| --- | --- |
| Brand | Alffy (Alfinega) — digital agency, Makindye, Kampala, Uganda |
| Founded / launched | January 2025 / January 2026 |
| Live URL | https://alffy.alfinega.com (Vercel, branch `alffy`) |
| Contact | contact@alfinega.com · +256 747 113 059 · WhatsApp 256747113059 |
| GA4 | G-5EKJN7MWHC (Consent Mode, denied by default) |
| Team | Mr. Mullo Nashiifu (CEO & Founder), Mr. Musoke Joshua Prosper (Lead Developer), Mrs. Mwawule Christiana (Managing Director) |

All business details live in `lib/site.ts` (`SITE`). Change them there only.

## Stack (as of 2026-12-11)
Next.js 16.5.1 (App Router, Turbopack) · React 19.2 · TypeScript 6 · Tailwind 4 (reset + tokens) · Babylon.js 9 via react-babylonjs 4 · Lenis 1.3 · nodemailer 10.6 · Vercel Analytics + Speed Insights.

## Current state — 2026-12-11 (after [[CHANGES#CHG-2026-12-11-01]] … -12)
- Every page has its own canonical, Open Graph, Twitter tags and description (`pageMeta()`).
- Layout is responsive from 360 px up; no horizontal overflow on 10 checked pages at 360 px.
- 3D hero loads only on capable desktops; phones get the CSS backdrop.
- Forms: contact, newsletter, free audit (`/api/audit`) — validated, escaped, honeypot, origin-checked.
- Testimonials hidden until verified (`verified: false` in `components/sections/TestimonialsSection.tsx`).
- Portfolio: 7 client sites from `lib/projects.ts`, still on `*.dev.alfinega.com` (R-04).
- `npm audit --omit=dev`: 0 vulnerabilities.
- Work lives on branch `improve/site-overhaul-2026-12`; not merged to `alffy` (not live) until the CEO approves.

## Open questions for the CEO
1. Are the three testimonials real and approved? (R-03)
2. Is contact@ or alffy@ the correct email? Code uses contact@ everywhere now (DEC-004).
3. Client domains: when do the dev subdomains move to the clients' own domains? (R-04)
4. Are the three careers roles open?
5. Payment terms (deposit, Mobile Money) to publish on /pricing.
6. What does `public/d9b8c7139d7c4d7a8ef313315ace4cd5.txt` verify?
7. The logo PNGs carry an AI-generator sparkle mark bottom-right (R-11).
