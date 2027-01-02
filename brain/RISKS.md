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

### Updates 2026-12-12
| ID | Risk | Severity | Status | Notes |
| --- | --- | --- | --- | --- |
| R-11 | Logo carried an AI-generator mark | Medium | CLOSED 2026-12-12 | CHG-2026-12-12-02 |
| R-15 | `makindyess.dev.alfinega.com` serves an invalid/expired SSL certificate — visitors see a browser security warning | High | OPEN | Found by the screenshot run (ERR_CERT_DATE_INVALID). Renew the certificate at the host. Card shows the drawn preview until fixed. |
| R-16 | Portfolio calls a client "NAGABA Association"; the live site brands itself "NWYNA" | Low | OPEN | Confirm the client's current name; edit `content/projects.json`. |
| R-17 | 3D on phones downloads ~820 KB compressed and uses GPU/battery | Medium | ACCEPTED | DEC-010. Watch Vercel Speed Insights mobile LCP/INP after merge. |
| R-18 | /about/story still says the team aims to "double capacity by mid-2026" (now past) | Low | OPEN | CEO to update the hiring line. |
| R-19 | Scheduled workflows run only on the default branch | Low | OPEN | Weekly screenshots begin after merge to `alffy`. |
| R-20 | Several client sites still use stock or placeholder images (seen in screenshots) | Medium | OPEN | Part of R-04: finish client sites. |

### R-21 — 2026-12-12 — Event coverage page promises need owner confirmation
- The page states: multi-camera filming, audio from the venue mixer, live stream with titles/logo, venue internet test + backup plan, local recording during streams, coverage across Uganda with travel in the quote, same-day previews on request. Owner must confirm the team has the equipment/crew for each; edit the page if not.
- No portfolio images for event work yet; add real event photos/clips (with client consent) when available.

### R-22 — 2026-12-12 — 3D model scenes
- Weight: home page transfer measured 1476 KB vs 1458 KB on the previous build (local, unthrottled; +~20 KB gz scenes chunk). R-17 (engine ~820 KB on mobile) still applies and is unchanged in size.
- GPU cost is higher than the old 4–6 primitive scenes (up to ~60 meshes + canvas textures). Mitigated by existing gates (reduced motion, save-data, <2 GB RAM, render only when visible, 1.5× resolution cap on touch). Not tested on a real low-end Android phone — NOT VERIFIED.
- In headless SwiftShader (CPU rendering) the heaviest scenes (home) take 10–25 s to appear; on real GPUs expected to be ~1–2 s after idle. Real-device check outstanding (T-23).
- Long headlines can still overlap models slightly on some widths; text is always above the canvas.

> Amendment 2026-12-12 (CHG-2026-12-12-11) to R-10: mail now goes through SMTP2GO, not Gmail. Gmail app-password risk no longer applies; deliverability now depends on R-23.

### R-23 — 2026-12-12 — SMTP2GO sender and credentials
- `alfinega.com` must be a verified sender domain in SMTP2GO (SPF/DKIM CNAMEs at Namecheap DNS), or SMTP2GO rejects mail from `contact@alfinega.com`. Not checked — NOT VERIFIED. Severity: High until checked (forms silently fail; users see an error).
- The SMTP2GO password was shared in a chat screenshot and is short/guessable. Rotate it in SMTP2GO, then update `SMTP_PASS` in Vercel. Severity: Medium. OPEN.
- SMTP user rate limit is "Unlimited (default)"; abuse protection relies on the form guards and T-05.

### R-24 — 2026-12-13 — Auto-replies can be triggered to any address
- Anyone can type someone else's email into a form and make the site send that person a message containing text they wrote (message field). Mitigations in place: origin check, honeypot, per-instance rate limit (6/min/IP), HTML escaping, 1,500-char clip, one-time wording, `Auto-Submitted` header. Not enough against a determined script: T-05 (Vercel Firewall rate limit on `/api/*`) is now **High** priority; consider Vercel BotID on the three form routes. OPEN.

### R-25 — 2026-12-13 — Contact page map and accessibility notes
- The Google Maps embed is a third-party frame (Google may set cookies when it loads). It only loads lazily when scrolled near. Mention it in the privacy policy if the policy lists third parties. OPEN.
- The map shows the Makindye area, not a precise location (no street address on record). OPEN until the CEO confirms (T-25).
- Pre-existing, not from this change: axe flags `label-content-name-mismatch` on the floating WhatsApp button (`.fab-wa`) — its aria-label does not contain its visible "Chat with us". OPEN.

> Amendment 2026-12-13 (CHG-2026-12-13-03) to R-24: added per-recipient cap (3 thank-yous/hour/instance) and link removal in the visitor's copy. Remaining gap: limits are per serverless instance and the audit thank-you still names the submitted website; a WAF rate limit on POST /api/contact|newsletter|audit is still needed (T-05) — blocked from this session by Vercel MCP firewall permissions. Severity lowered to Medium. OPEN.
> Amendment 2026-12-13 (CHG-2026-12-13-03) to R-25: map now pins the Google Business Profile location (precise-location item CLOSED); `.fab-wa` label mismatch FIXED (axe 0 on /, /about, /contact). Third-party Google Maps frame note remains OPEN.

> Amendment 2026-12-17 (CHG-2026-12-17-01): R-15 CLOSED — Makindye Secondary School (`makindyess.dev.alfinega.com`) removed from the portfolio and replaced by EDUCOM (`educom.alfinega.com`); the expired-cert risk no longer applies to the site.

### R-26 — 2026-12-21 — First-visit loader and LCP (CHG-2026-12-21-02)
- A full-screen overlay for up to 1.6 s on the first page of a visit may raise measured LCP. Mitigations: once per session, leaves at `load`, CSS failsafe, none without JS. Watch Speed Insights (T-21). OPEN, Low.

### R-27 — 2026-12-30 — Children in portfolio pictures
- Kensington Academy's picture is taken without photos (DEC-024). The pictures of Kennedy Secondary School and Light High School still show students, as their live home pages do, and no written agreement is recorded here. Severity: Medium. OPEN (T-33).

### R-28 — 2026-12-30 — Placeholder content on client sites the portfolio links to
- Seen on 2026-12-30: Makindye Junior Academy has news dated March 2024, sample phone numbers and `#` social links; NAGABA's home page shows a stock diagram about what a non-profit website should include; E2E Hub Africa and Stand-Up Africa have `#` social links. A visitor who clicks a card sees this. Part of R-04. Severity: Medium. OPEN (T-34).

> Amendment 2026-12-30 (CHG-2026-12-30-01) to R-04: Hidden Bliss EA and Kensington Academy now run on their own domains and the cards link there. Six client sites remain on Alffy subdomains.
> Amendment 2026-12-30 (CHG-2026-12-30-01) to R-12: the bilingual claims in the same case study were wrong and are corrected. The launch window and the grant-applications result have no support in this repository or on the client's site. Still OPEN; needs the client's confirmation or removal (T-32).
> Amendment 2026-12-30 (CHG-2026-12-30-01) to R-16: the site's footer and title say "NAGABA Women Youth and Needy Association"; "NWYNA" in its header is the short form. The card's name matches. CLOSED.

### R-33 — 2027-01-02 — The forms depend on the shared hosting account
- If the hosting account, api.alfinega.com or Vercel's token service is down, forms fail and the visitor is told to email or WhatsApp instead. A failure is logged in Vercel as `[mail] … failed` with the reason; nobody is alerted. Severity: Medium. OPEN (T-41).
- "Accepted" means the hosting mail program took the message. A later bounce goes to the noreply mailbox.
- Mail from shared hosting can be judged by its neighbours and land in spam. SPF and DKIM for alfinega.com are valid there.
- The uploaded files are a copy. After changing `hosting/site-mail/`, upload them again and compare checksums.
