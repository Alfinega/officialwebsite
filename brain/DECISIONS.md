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

## DEC-010 — 2026-12-12 — 3D runs on phones too (supersedes DEC-005)
At the CEO's request. Cost is contained instead of avoided: load after the hero is visible and the browser is idle, 1.5× resolution cap on touch screens, render only while visible, skip on reduce-motion / data-saver / no WebGL / < 2 GB RAM. The CSS backdrop remains the fallback. Trade-off accepted: ~820 KB compressed download on phones that load it (R-17).

## DEC-011 — 2026-12-12 — Articles are Markdown files
`content/blog/<slug>.md` with front matter, rendered at build time by `lib/blog.ts`. Anyone can add a post without touching components. Only claims that can be sourced are stated as fact; legal and payment topics cite sources.

## DEC-012 — 2026-12-12 — Portfolio screenshots come from our own headless browser
No third-party screenshot API. GitHub Actions runs headless Chrome against the live sites and commits images. Chosen over a runtime screenshot function on Vercel (cold starts, a 50 MB+ Chromium bundle, cost per request).

## DEC-013 — 2026-12-12 — The logo is code
`scripts/brand/build_logo.py` defines the geometry; every file is generated from it. Change the script, rerun `export.sh`, commit the outputs.

## DEC-014 — 2026-12-12 — App design is Service 02
Placed next to web design; later services renumbered. Priced by fixed quote after discovery; no published price until real projects set a range.

### DEC-015 — 2026-12-12 — Name and scope of the coverage/streaming service
- Name: "Event Coverage & Live Streaming", slug /services/event-coverage-streaming, Service 06 (next to Service 05 media-production).
- Scope split: Service 05 = studio/post-production (editing, animation, retouching); Service 06 = on-site crew on the day (photo, multi-camera video, live stream) plus the edits that come from that event. Pages cross-link.
- Pricing: "Quoted per event in UGX" — no figures until the owner supplies real rates. Drone shots only phrased as "ask us; depends on venue and Uganda Civil Aviation Authority rules".

### DEC-016 — 2026-12-12 — Procedural models instead of downloaded glTF
- Models are built in code from primitives/lathes/extrusions with canvas-painted screens, not downloaded model files. Reasons: no licensing questions, brand palette everywhere, ~20 KB gzipped for every scene together (vs hundreds of KB per glTF), screens can show real UI and the real client screenshots, and the sandbox/CDN policy needs no new hosts.
- Mock UI copy is generic ("yourbusiness.ug", "Your Brand") so no render reads as a claim about a real client or result. The SEO search-results mock shows the *client's* site at #1, never Alffy's.
- Framing is automatic per screen shape (stage.tsx): wide → upper-right box (default 34 % width, 52 % height); portrait → upper band; `compact` for article heroes with long titles.

### DEC-017 — 2026-12-12 — Push directly to `alffy` for this change
- CEO instruction: "Don't branch, push to Alffy directly". Previous changes went through PRs (#2, #3). This change is committed on `alffy` and pushed; CI runs on push to `alffy`.

### DEC-018 — 2026-12-12 — SMTP2GO for form email; separate sender variable
- Provider: SMTP2GO EU relay (`mail-eu.smtp2go.com`, port 587 STARTTLS; code sets `secure` only for 465). Chosen by the CEO; replaces the Gmail plan and partly answers T-07 (transactional provider). Newsletter subscribers are still only emailed, not stored.
- Sender: new `SMTP_FROM` (default `contact@alfinega.com`) because SMTP2GO usernames are not addresses. `SMTP_USER` stays as the fallback so a Gmail-style setup still works.
- Secrets: `SMTP_PASS` stored as a Vercel *sensitive* variable (write-only); never committed.

### DEC-019 — 2026-12-12 — Push CHG-2026-12-12-11 directly to `alffy`; credentials only in Vercel
- CEO instruction: "Push directly to the Alffy default branch" and "credentials as environment variables in Vercel, not hard coded".
- The code reads `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_TO` from `process.env` only. The repository is public, so the SMTP login and password are not written anywhere in it (code, `.env.example` or brain notes).
- A branch `fix/smtp2go-sender` was also pushed during an interrupted attempt; it holds an earlier version of this commit and is superseded by `alffy`.

> Amendment 2026-12-12 to DEC-019: the superseded branch `fix/smtp2go-sender` was deleted from GitHub on CEO instruction. `git ls-remote origin 'refs/heads/fix/*'` → no branches — VERIFIED. All of CHG-2026-12-12-11 lives on `alffy` (02933f5).

### DEC-020 — 2026-12-13 — How auto-replies are sent
- Sent from the same SMTP2GO transport and sender (`SMTP_FROM`) as team notifications, in parallel, so the visitor's wait does not double.
- Success of the form = team notification accepted. If only the thank-you fails, the visitor still sees success (their enquiry reached us) and the failure is logged.
- Content repeats exactly what was submitted (escaped, clipped at 1,500 chars) — no promises beyond what the pages already state (reply within one working day; fixed UGX quotes; free audit, no invoice). No delivery date is promised for the audit.
- Footer of every auto-reply says it is a one-time message and to ignore it if the address was not theirs (abuse mitigation, R-24).

### DEC-021 — 2026-12-13 — Location and social data sources
- Business location, coordinates and hours come from the Google Business Profile (the listing Google shows customers), so the site and Google Maps agree. Displayed as "Barracks Drive, Makindye, Kampala": street from the profile, "Makindye" from the owner-stated locality already in `lib/site.ts`. If the profile changes, update `SITE.street/geo/hours/mapsUrl` in one place.
- Social profiles live only in `lib/socials.ts` (icons) and `SITE.social` (schema sameAs). TikTok added from TikTok's own account emails, not from guesswork.
- Abuse limits are done in code (recipient cap + link removal) because the firewall could not be configured from this session; they complement, not replace, a WAF rate limit.

### DEC-022 — 2026-12-21 — Loader once per session; skeletons via loading.tsx plus a progress bar
- The CEO asked for a branded loader and skeleton screens. To keep SEO and speed, the loader is server-rendered CSS, shown once per browser session and capped at 1.6 s. Skeletons use Next.js `loading.tsx` (shown when only the loading shell was prefetched) and shimmer placeholders behind images and the map; a route progress bar gives feedback on slow networks where `loading.tsx` cannot show. See CHG-2026-12-21-02.

### DEC-024 — 2026-12-30 — A portfolio picture shows no child's face unless the families' agreement is on record
- Kensington Academy is a children's football academy whose pages are built around photos of its players. Its portfolio picture is therefore taken with every photo and video hidden (`"hidePhotos": true` in `content/projects.json`); only the crest in the header stays. The tool fails the capture, and keeps the previous picture, if any photo is still visible, so the weekly run cannot publish one by accident.
- The portfolio says so in the line under the cards, because the picture differs from the live page.
- To show the photos later: get the academy's word that families agree, remove the flag, run "Portfolio screenshots".

### DEC-025 — 2026-12-30 — Cards describe what the live site shows today
- Location, tags and description of each card come from the project's own live site. A card links to the client's own domain as soon as the site runs there. Prototypes (Alffy Pass, Alffy Code) and work that has not been delivered stay off the page until the CEO says otherwise.

> Amendment 2026-12-30 to DEC-024: the weekly run on `alffy` skips `hidePhotos` sites, so such a picture is never published before someone has looked at it. Capture it on a branch, look at it, merge; or run the workflow by hand with the slug.

### DEC-026 — 2026-12-30 — Portfolio pictures come only from the screenshot workflow
- CEO: "trigger the action, dont take your own screenshots". No picture taken any other way goes into `public/work/`. When the workflow is stuck, the card keeps its previous picture or the drawn preview.
- CEO on the Stand-Up Africa Services result paragraph: "Keep it". It stays as written (T-32, R-12).

### DEC-027 — 2027-01-02 — The cookie line never shares the first screen with the main buttons
- It shows only from half a screen down and steps aside when the visitor returns to the top. Trade-off: people who never scroll are not asked, so they are not counted. That is the safe side, because analytics is denied until accepted.

### DEC-028 — 2027-01-02 — One price list, in `lib/packages.ts`
- The price cards and the contact form read the same list. A package's `slug` is part of its link, so keep it once it is live. `service` and `budget` must match the contact form's options exactly.

> Amendment 2027-01-02 (CHG-2027-01-02-01) to DEC-003: text sizes are 16 px for paragraphs, 15 px for lists and links, and at least 13 px for labels. Form fields use `--field-border`, not `--border`.

### DEC-029 — 2027-01-02 — Forms send from the company's own hosting mailbox (supersedes the provider in DEC-018)
- SMTP2GO is gone at the owner's request, and the mailbox already exists, so no new account or cost. `SMTP_FROM` must be the mailbox's own address. Credentials stay in Vercel only, as in DEC-019; server and login names now stay out of this public repository too.

### DEC-030 — 2027-01-02 — Form mail is authorised by a signed token, not a password (supersedes the transport in DEC-018, DEC-019 and DEC-020)
- The live site asks Vercel for a short-lived token made out to the sender's address (`aud`), and sends it with the message. The sender checks signature, issuer, audience, expiry, team, project and that it is production, against Vercel's public keys. So there is nothing to store, leak, expire or reset, and a token caught by the sender cannot be used at Vercel.
- The sender, not the site, fixes the "from" address, the team inbox and the names. The only other recipient is the visitor. It is not a general mail relay, even for a caller with a good token.
- Mail leaves through the hosting server's own mail program as noreply@. Replies to the team mail go to the visitor; replies to the thank-you go to the contact address.
- Hourly ceilings on the sender (120 team, 60 thank-yous) hold across all Vercel instances, which the site's own limits do not (R-07, R-24).
- Previews and local copies cannot send. That is intended: their forms show the "could not send" message.

> Amendment 2027-01-02 to DEC-029: replaced by DEC-030. Same hosting and same noreply address, but no mailbox login.
