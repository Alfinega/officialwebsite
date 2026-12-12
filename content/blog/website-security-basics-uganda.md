---
title: "Website security basics every Ugandan business should get right"
description: Certificates, updates, passwords, backups, forms and access — the security basics that prevent most website hacks, outages and embarrassing browser warnings.
date: 2026-12-12
category: Security
tags: [security, ssl, backups, passwords, wordpress]
---

Most website security problems are not sophisticated attacks. They are expired certificates, years-old plugins, shared passwords, missing backups and forms that accept anything. Fixing those basics prevents the large majority of incidents we see — and none of them require a big budget.

Here is the checklist, in order of impact.

## 1. A valid security certificate, renewed automatically

The padlock in the browser means the connection between the visitor and your site is encrypted (HTTPS). Without it, or with an expired certificate, browsers show a full-page warning that most visitors will not click past. That warning is the fastest way to lose an enquiry and damage trust.

- Certificates are free from providers such as Let's Encrypt and most good hosts install them automatically
- Modern certificates are short-lived, so **automatic renewal is essential**. Set a calendar reminder to check anyway.
- Redirect every `http://` address to `https://`
- Check every subdomain too (for example `portal.` or `shop.`), not just the main site

An expired certificate is one of the most common problems we find when we audit sites, including on client and partner subdomains people forget about.

## 2. Keep software updated

Outdated software is the most common way websites are compromised.

- **WordPress sites:** update core, themes and plugins regularly; delete plugins and themes you are not using; avoid "nulled" (pirated) premium plugins, which often contain malware.
- **Any platform:** update the server software and frameworks, or use a host that does it for you.
- **Assign responsibility.** "Someone will update it" means nobody will. Name a person or a maintenance contract.

## 3. Strong, unique passwords and two-factor authentication

- Use a different, long password for every important account: hosting, domain registrar, website admin, email, social media
- Store them in a password manager rather than a notebook or a shared spreadsheet
- Turn on **two-factor authentication (2FA)** everywhere it is offered, especially email and domain accounts
- Give each person their own login instead of sharing one admin account, and remove access when people leave

Your **email account** and your **domain registrar account** are the keys to everything else. If someone takes over either, they can reset every other password.

## 4. Backups you have actually tested

A backup you have never restored is a hope, not a backup.

- Back up files and databases automatically, at least daily for active sites
- Keep copies in a separate location from the website itself
- Keep several days or weeks of history, so you can go back to before a problem started
- Test a restore every few months

## 5. Protect your forms

Contact, admission, donation and login forms are common targets for spam and abuse.

- Validate every field on the server; never trust what arrives from the browser
- Limit how often one visitor can submit (rate limiting)
- Add spam protection such as a hidden honeypot field or a privacy-respecting challenge
- Never display submitted text back on the site without escaping it
- Do not email full card numbers or ID numbers anywhere

## 6. Limit who can do what

- Give people the lowest level of access they need (an editor does not need to be an administrator)
- Review accounts every quarter and remove ones nobody uses
- Keep a simple record of who has access to hosting, domain, website, analytics and social accounts

## 7. Own your domain and hosting

Make sure the **domain is registered in your organisation's name**, with your organisation's email as the contact, and that you have the login. Many businesses discover, when a relationship with a designer ends, that they do not control their own domain. Renew domains for several years at a time and turn on auto-renew.

## 8. Security headers and monitoring

Ask your developer to add standard security headers (such as HSTS, X-Content-Type-Options and a Content-Security-Policy) and to set up basic uptime monitoring so you know within minutes if the site goes down, rather than hearing it from a customer.

## 9. Have a plan for a bad day

Write down, on one page:

- Who to call if the site is hacked or down (developer, host)
- Where backups are and how to restore them
- How to change all critical passwords quickly
- Who must be told if personal data may have been exposed. In Uganda, the [Data Protection and Privacy Act](/blog/uganda-data-protection-act-website) requires prompt notification to the Personal Data Protection Office.

## The ten-minute self-check

- [ ] The padlock shows on every page and subdomain, with no browser warnings
- [ ] Software and plugins were updated in the last month
- [ ] 2FA is on for email, domain, hosting and website admin
- [ ] Each person has their own login
- [ ] A backup exists from the last 24 hours, stored separately
- [ ] The domain is in your organisation's name and set to auto-renew
- [ ] Forms have spam protection

If you could not tick most of these, it is worth an audit. Our [cybersecurity and data services](/services/cybersecurity-data) team checks websites for these issues and fixes them.
