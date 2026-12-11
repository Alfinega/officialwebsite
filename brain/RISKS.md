---
tags: [brain, risks]
created: 2026-12-11
---
# RISKS

Status: OPEN · MITIGATED · CLOSED. Append updates as dated lines; do not delete.

| ID | Risk | Severity | Status | Notes |
| --- | --- | --- | --- | --- |
| R-01 | All pages canonical to homepage → inner pages dropped from Google | High | CLOSED 2026-12-11 | CHG-01. After deploy, request re-indexing in Search Console. |
| R-02 | Unescaped user input in emails; unvalidated newsletter | High | CLOSED 2026-12-11 | CHG-06 |
| R-03 | Testimonials (Savannah Foods, Kampala Honey Co., Pearl Clinics) not traceable to any portfolio client; possible misleading advertising | Very high | MITIGATED | Hidden (DEC-006). CEO to confirm or delete. |
| R-04 | Client sites on `*.dev.alfinega.com`; two checked had dead `#` links, stock photos and typos | High | OPEN | Finish sites, move to client domains, then update `lib/projects.ts`. |
| R-05 | Next.js and nodemailer advisories (1 critical) | Critical | CLOSED 2026-12-11 | CHG-11; CI audit gate added. |
| R-06 | 3D engine (~820 KB gz) on every page for every device | High | CLOSED 2026-12-11 | CHG-10 |
| R-07 | Rate limit is per serverless instance | Medium | OPEN | Add a Vercel Firewall rate-limit rule on `/api/*` (T-05). |
| R-08 | IndexNow endpoint open until secret is set | Low | MITIGATED | Set `INDEXNOW_TRIGGER_SECRET` in Vercel + GitHub (T-04). |
| R-09 | No full script CSP | Low | OPEN | T-06 |
| R-10 | Gmail SMTP deliverability / app-password handling | Medium | OPEN | Move to Resend/Postmark (T-07). |
| R-11 | Logo PNGs show an AI-image-generator sparkle mark bottom-right | Medium (brand) | OPEN | Redraw the logo as SVG without the mark (T-09). |
| R-12 | Unverified case-study result (more grant applications) on /portfolio | Medium | OPEN | CEO to confirm with Stand-Up Africa Services. |
| R-13 | Form origin allow-list must include every production domain | Medium | OPEN | `lib/api-utils.ts` ALLOWED_ORIGINS; add `alfinega.com` if the site moves. |
| R-14 | Six advertised services, proof for only web design | Medium | OPEN | Business decision (T-10). |
