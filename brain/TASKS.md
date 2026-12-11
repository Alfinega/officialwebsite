---
tags: [brain, tasks]
created: 2026-12-11
---
# TASKS

Mark done by appending `— DONE YYYY-MM-DD (CHG-…)`; never delete a task.

## Needs the CEO
- [ ] T-01 Confirm or delete the three testimonials (R-03). To show one: `verified: true` in `components/sections/TestimonialsSection.tsx` and add the client to `lib/projects.ts`.
- [ ] T-02 Confirm the public email (DEC-004) — one line in `lib/site.ts`.
- [ ] T-03 Review the Vercel preview of this branch, then merge to `alffy`.

## Setup after merge
- [ ] T-04 Set `INDEXNOW_TRIGGER_SECRET` in Vercel (Production) and as a GitHub Actions secret.
- [ ] T-05 Vercel Firewall: rate-limit rule on `/api/*` (e.g. 10 requests / minute / IP).
- [ ] T-11 Search Console: resubmit the sitemap and request indexing of the service pages and blog posts.
- [ ] T-12 Send a test message through each form on the preview and production.

## Next work
- [ ] T-06 Full script CSP (nonce-based, allow GTM, Vercel Insights).
- [ ] T-07 Move email to a transactional provider; store newsletter subscribers in a list, not only an inbox.
- [ ] T-08 Continue moving inline styles into shared components (DEC-003).
- [ ] T-09 Redraw the logo as SVG without the generator mark (R-11).
- [ ] T-10 Decide the service range; build a "Websites for schools in Uganda" landing page.
- [ ] T-13 Real screenshots for every project card: `public/work/<slug>.webp` + `image` in `lib/projects.ts`.
- [ ] T-14 Finish client sites and move them to their own domains (R-04).
- [ ] T-15 Two case studies from real projects; two blog posts a month (consider MDX).
- [ ] T-16 Publish payment terms (deposit, Mobile Money) on /pricing.
