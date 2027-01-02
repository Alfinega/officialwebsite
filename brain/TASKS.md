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

## Added 2026-12-12
- [ ] T-17 Renew the SSL certificate on makindyess.dev.alfinega.com (R-15), then run "Portfolio screenshots" from the Actions tab.
- [ ] T-18 Confirm NAGABA vs NWYNA naming (R-16).
- [ ] T-19 Update the hiring line on /about/story (R-18).
- [ ] T-20 Replace social profile pictures with `public/brand/png/alffy-profile-800.png`; send printers the files in `public/brand/print/`.
- [ ] T-21 After merge, watch mobile Core Web Vitals in Speed Insights for two weeks (R-17).
- T-09 Redraw the logo as SVG — DONE 2026-12-12 (CHG-2026-12-12-02)
- T-13 Real screenshots for every project card — DONE 2026-12-12 for 6 of 7 (CHG-2026-12-12-03); makindyess blocked by R-15
- T-15 Articles — PARTLY DONE 2026-12-12: 24 posts on the new system (CHG-2026-12-12-06); case studies still open

### T-22 — 2026-12-12 — Owner: review and merge feature/event-coverage-streaming
- Confirm R-21 claims; supply rates if prices should be shown; add real event photos/videos; open PR from compare link and merge.

### T-23 — 2026-12-12 — Check the new 3D heroes on real devices
- Open home, a service page and the portfolio on a mid-range Android phone and a laptop; confirm smoothness and framing. Report any scene that looks wrong or slow.

### T-24 — 2026-12-12 — Owner: finish the SMTP2GO switch (CHG-2026-12-12-11)
- ~~Merge PR~~ — pushed directly to `alffy` on CEO instruction (DEC-019); confirm the production deployment is READY.
- In SMTP2GO → Sending → Verified Senders: verify domain `alfinega.com` and add its DNS records at Namecheap (R-23).
- Rotate the SMTP2GO user password; update `SMTP_PASS` in Vercel; redeploy.
- Then do T-12 (test each form).

### T-25 — 2026-12-13 — Owner: details for the contact page
- Give a street address or Google Maps business link if the map should show the exact office; otherwise it stays on "Makindye, Kampala".
- Send the TikTok profile URL (and any YouTube) to add to the social section and footer (`lib/socials.ts`).
- T-05 (Vercel Firewall rate limit on /api/*) raised to High because of auto-replies (R-24).

### T-26 — 2026-12-13 — Owner: Gmail filter for form emails
- In Gmail (alffy.alfinega@gmail.com): filter `from:contact@alfinega.com to:contact@alfinega.com` → Never send to Spam, Always mark as important, Categorise as Primary, label "Website forms". Three test emails (2026-12-13 00:36 EAT, "Claude Test (please ignore)") can be deleted.

- T-25 Contact page details — DONE 2026-12-13 (CHG-2026-12-13-03): location/hours from the Google Business Profile, TikTok @alffy.alfinega added.

### T-27 — 2026-12-13 — Owner: enable the WAF rate limit (T-05)
- Either re-authorise the Vercel connector in Claude with firewall access and ask Claude again, or in the Vercel dashboard → alffy → Firewall → Add rule: name "Form rate limit"; If Request Path is one of /api/contact, /api/newsletter, /api/audit AND Method equals POST; Then Rate Limit, fixed window 60 s, 10 requests, key IP, action 429; Publish.

> Amendment 2026-12-17 (CHG-2026-12-17-01): T-17 is obsolete — Makindye Secondary School was removed from the portfolio (R-15 closed). T-13 status: 6 of 7 still have screenshots; EDUCOM (`educom.alfinega.com`) replaces makindyess and awaits the next "Portfolio screenshots" workflow run on push.

### T-28 — 2026-12-21 — Owner: Search Console and Bing Webmaster Tools
- Add the site in Google Search Console and Bing Webmaster Tools (HTML-tag method), put the codes in Vercel as `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`, redeploy, verify, submit `https://alffy.alfinega.com/sitemap.xml` in both. Bing feeds ChatGPT and Copilot search. Replaces T-11.

### T-29 — 2026-12-21 — Owner: permanent apex redirect
- Vercel → alffy → Settings → Domains → `alfinega.com` → Edit → redirect to `alffy.alfinega.com` with **308 Permanent** (currently no status code is set; `www` already uses 308).

### T-30 — 2026-12-21 — Owner: directory listings and reviews (AEO/GEO)
- Free profiles on Clutch, GoodFirms, DesignRush, TechBehemoths, Sortlist, The Manifest; ask 3–5 clients for Google Business Profile reviews. AI assistants answer "best agency in Kampala" from these lists; Alffy is on none of them (checked 2026-12-21).

### T-31 — 2026-12-21 — Owner: repo visibility; careers copy
- `Alfinega/officialwebsite` is public and is the top search result for the domain. Make it private unless public is intended.
- `/careers` still says "work closely with our Lead Developer" although the team page is CEO-only since CHG-2026-12-17-01.

### Added 2026-12-30 (CHG-2026-12-30-01) — Owner
- [ ] T-32 Confirm the Stand-Up Africa Services result (two-week launch, more grant applications in 30 days) with the client, or have the paragraph removed (R-12).
- [ ] T-33 Say whether students may stay in the Kennedy and Light High pictures; if not, add `"hidePhotos": true` to both in `content/projects.json` (R-27).
- [ ] T-34 Replace the placeholder content on the four client sites listed in R-28.
- T-18 Confirm NAGABA vs NWYNA naming — DONE 2026-12-30 (CHG-2026-12-30-01, R-16 closed).
- T-32 Stand-Up Africa Services result paragraph — DONE 2026-12-30: the CEO chose to keep it (DEC-026).

### Added 2026-12-31 (CHG-2026-12-31-01) — Owner
- [ ] T-35 Delete the leftover branch `tmp/shot-harness`; it holds no work of its own.

### Added 2027-01-02 (CHG-2027-01-02-01)
- [ ] T-36 Owner, urgent: reset the SMTP2GO password for the website's user, put it in Vercel as `SMTP_PASS` (Production and Preview), redeploy, then send one test through each form (R-30).
- [ ] T-37 Owner: open the preview on a phone and say whether it may go live. That also publishes the pictures in pull request 8.
- [ ] T-38 Owner: give one answer for each place where pages disagree (revisions, delivery time, number of services, upfront payment, team), and say which claims to keep.
- [ ] T-39 Owner: decide whether the site leads with websites or keeps eight equal services (T-10), and whether phones keep the 3D scene (DEC-010).

> Amendment 2027-01-02: T-36 is superseded by T-40. Resetting the SMTP2GO password is not possible, because that account no longer exists (R-30).
- [ ] T-40 Owner, urgent: choose where the website's forms send from now that SMTP2GO is gone. A mailbox on the company's own hosting has been proposed and waits for the owner's answer. Then update the mail settings in Vercel (Production and Preview), redeploy, and send one test through each form.

> Amendment 2027-01-02 (CHG-2027-01-02-02) to T-40: the owner chose the hosting mailbox. Left to do: owner sets the mailbox's password in cPanel and the same one in Vercel as `SMTP_PASS`; then redeploy the live version and send one test through each form.

### Added 2027-01-02 (CHG-2027-01-02-03)
- [ ] T-41 Get told when a form fails: a weekly test or an alert on `[mail] … failed`. The December failure went unnoticed for over a week (R-33).
- [ ] T-42 Owner: the unused `SMTP_*` and `CONTACT_TO` values in Vercel can be removed.

- T-40 — DONE 2027-01-02 another way (CHG-2027-01-02-03): no mailbox password is needed.
- [ ] T-43 Owner: send the live contact form once with an outside address (Gmail) and check that the thank-you lands in the inbox, not spam.
