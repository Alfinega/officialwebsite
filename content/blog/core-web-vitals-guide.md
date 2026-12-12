---
title: "Core Web Vitals for Ugandan websites: a plain-language guide"
description: What LCP, INP and CLS mean, the targets Google uses, how to measure them on a phone, and the fixes that matter most for sites visited on mobile data.
date: 2026-06-28
updated: 2026-12-12
category: SEO
tags: [core web vitals, page speed, performance, technical seo]
---

Core Web Vitals are three measurements Google uses to judge how a page *feels* to real visitors: how fast it shows its main content, how quickly it responds to a tap, and how stable it stays while loading. They are part of how Google assesses page experience, and more importantly, they describe whether visitors stay or leave.

Here is what each one means, in plain language, and what to do about it.

## The three metrics and their targets

| Metric | What it measures | Good | Needs work | Poor |
| --- | --- | --- | --- | --- |
| **LCP** — Largest Contentful Paint | How long until the biggest visible thing (usually the hero image or headline) appears | ≤ 2.5 s | 2.5–4 s | > 4 s |
| **INP** — Interaction to Next Paint | How quickly the page responds when someone taps, clicks or types | ≤ 200 ms | 200–500 ms | > 500 ms |
| **CLS** — Cumulative Layout Shift | How much the page jumps around while loading | ≤ 0.1 | 0.1–0.25 | > 0.25 |

Google judges each metric at the 75th percentile of real visits: three out of four page loads should meet the "good" target. INP replaced the older First Input Delay (FID) metric in March 2024.

## LCP: is the main content showing quickly?

LCP is usually the hero image or the main heading. Common reasons it is slow on Ugandan sites:

- **Huge images.** A 3 MB photo straight from a phone or camera, displayed at 400 pixels wide.
- **Slow hosting.** Cheap shared servers that take a second or more just to start responding.
- **Things blocking the page.** Sliders, preloaders, heavy fonts and scripts that must finish before content appears.

**Fixes:** resize images to the size they are shown and convert them to WebP or AVIF; serve the site from a CDN; remove preloaders and sliders from the first screen; load only the font weights you use.

## INP: does the page respond when tapped?

INP measures the delay between a tap and the screen visibly reacting. When the phone's processor is busy running JavaScript — chat widgets, trackers, animation libraries, page-builder code — taps have to wait. Budget Android phones, common in Uganda, feel this most.

**Fixes:** remove plugins and third-party scripts you do not need; load the rest after the page is usable; avoid running heavy work on every scroll or tap; test on a modest Android phone, not just a new laptop.

## CLS: does the page jump?

You have felt bad CLS if you went to tap a button and the page jumped so you tapped an advert instead. It happens when content loads late and pushes everything down.

**Fixes:** give every image and video a width and height so space is reserved; do not insert banners or cookie notices above existing content after load; reserve space for adverts and embeds; use font settings that avoid big text reflows.

## How to measure your site

1. Go to [PageSpeed Insights](https://pagespeed.web.dev) and enter your page address.
2. Look first at **"Discover what your real users are experiencing"**. This is field data from real Chrome users, if your site has enough traffic. It is what Google uses.
3. Then look at the **lab** results below it. They simulate a mid-range phone on a slower connection and list specific problems to fix.
4. Check the **mobile** tab first. That is where most of your visitors are.

If your site is in Google Search Console, the **Core Web Vitals report** groups your pages by status so you can see which templates need work.

A quick reality check costs nothing: open your site on a phone, on mobile data, with Wi-Fi turned off. Count how long it takes until you could actually read and tap something.

## What to fix first

Most sites get the biggest improvement from the same short list, in this order:

1. **Compress and resize images.** Often an hour of work, often the largest gain.
2. **Remove what you do not need.** Unused plugins, sliders, popups and duplicate tracking scripts.
3. **Fix layout shifts** by adding image dimensions and reserving space for late content.
4. **Improve hosting and caching** if the server is slow to respond.
5. **Rebuild** only if the theme or platform itself is the problem.

## Is this worth the effort?

Speed is rarely the only reason a site ranks or does not. Relevant content and a strong local presence matter more. But a slow site loses visitors before they read anything, and on prepaid data people are especially quick to give up. A fast site makes every other investment — SEO, ads, social media — work harder.

If your mobile results are mostly in the red, start with images and unnecessary scripts. If they are still poor after that, the platform may be the bottleneck; our [Next.js vs WordPress comparison](/blog/nextjs-vs-wordpress-africa) explains when a rebuild is worth it.
