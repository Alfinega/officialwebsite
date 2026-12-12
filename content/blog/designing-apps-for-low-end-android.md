---
title: "Designing apps for budget Android phones and expensive data"
description: Most app users in Uganda are on affordable Android phones with limited storage and prepaid data. Design principles that make apps fast, light and usable in those real conditions.
date: 2026-12-12
category: App Design
tags: [app design, android, ux, performance, offline]
---

Most phones in Uganda run Android, and many of them are affordable models: modest processors, limited storage, smaller screens and batteries that need to last a long day. Data is prepaid and people watch every megabyte. Connections drop between areas and indoors.

An app designed on a new flagship phone over office Wi-Fi can feel slow, heavy and confusing in those conditions. Designing for real users is not a compromise in quality; it is the definition of quality for this market. Here is how we approach it.

## 1. Start with the real devices

Before designing, find out what your users actually carry. Ask, survey or check analytics from an existing product. Then:

- Keep two or three common, affordable Android phones in the office for testing
- Design at a small screen width first (around 360 pixels wide) and scale up
- Test with Wi-Fi off, on ordinary mobile data, in a building with weak signal
- Test with the phone's storage nearly full and battery saver on

What looks fine on a designer's monitor often breaks on a 5.5-inch screen in sunlight.

## 2. Respect storage: keep the app small

Users with limited storage delete apps to make space, and a large download over mobile data may never be attempted. Reduce install size by:

- Avoiding large embedded images and videos in the app package; load them when needed
- Using vector icons rather than many image files
- Questioning every third-party library: each adds weight
- Considering a **progressive web app (PWA)** for simpler tools, which installs from the browser with almost no storage cost (our [web vs mobile vs desktop guide](/blog/web-app-vs-mobile-app-vs-desktop-app) compares the options)

## 3. Respect data: every megabyte costs money

- Compress images on the server and send sizes that match the screen
- Never autoplay video; show a thumbnail and the file size
- Cache what does not change (categories, profile, settings)
- Sync in small pieces rather than re-downloading whole lists
- Give users a "data saver" option for media-heavy screens
- Show download sizes before large actions, such as "Download term report (1.2 MB)"

## 4. Design for no connection, not just slow connection

The connection *will* drop. Decide in the design phase what happens when it does:

| Situation | Poor design | Good design |
| --- | --- | --- |
| Opening the app offline | Blank screen or endless spinner | Last-saved content, clearly marked "offline" |
| Submitting a form offline | Error, data lost | Saved and sent automatically when back online |
| Slow loading | Spinner with no information | Skeleton screens and content appearing in stages |
| Failed request | "Error 500" | Plain message, a retry button, nothing lost |

Offline and error states are screens too. Design them with the same care as the happy path.

## 5. Keep it fast on modest processors

- Avoid heavy animations and large blurred backgrounds; they drain battery and drop frames
- Keep lists light; load more as the user scrolls
- Make tap feedback instant, even if the result takes a moment
- Test scrolling and typing on the cheapest phone in your test set

## 6. Make text and taps easy

- Body text of at least 16 pixels, with strong contrast that survives bright sunlight
- Tap targets at least 48 × 48 density-independent pixels, as Android's guidelines recommend
- Primary actions within thumb reach at the bottom of the screen
- No information conveyed by colour alone

These are accessibility basics, and they make the app easier for everyone.

## 7. Use familiar patterns

Follow Android's Material Design conventions for navigation, buttons and dialogs. Users already know them, so the app feels easy from the first use. Save creativity for your brand and content, not for reinventing the back button.

## 8. Language and literacy

Use short, plain sentences. Consider supporting a second language your users prefer. Pair key actions with clear icons, and avoid jargon. If many users are first-time smartphone users, test with them specifically; patterns that seem obvious to experienced users may not be.

## 9. Payments the way people actually pay

If your app takes payments, design around **Mobile Money** first, with clear confirmation screens, prompts that explain the PIN step happens on the phone network's screen, and receipts users can find later. Card payments may matter less to many local users than to international ones. See our guide to [Mobile Money on websites and apps](/blog/mobile-money-payments-website).

## 10. Measure in the field

After launch, watch real-world numbers: app size, startup time, crash rate, data used per session and where users abandon tasks. Then [test with five real users](/blog/usability-testing-five-users) and fix what slows them down.

## The principle behind all of this

Design for the user's reality, not the designer's. An app that is light, fast, forgiving offline and clear on a small screen will also feel excellent on an expensive phone. The reverse is rarely true.
