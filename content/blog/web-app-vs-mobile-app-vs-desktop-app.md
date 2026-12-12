---
title: "Web app, mobile app or desktop app: which should your organisation build?"
description: A clear way to choose between a web app, a progressive web app, a native or cross-platform mobile app, and desktop software — based on users, offline needs, budget and distribution.
date: 2026-12-12
category: App Design
tags: [app design, web apps, mobile apps, desktop apps, pwa, strategy]
---

"We need an app" is one of the most common requests we hear, and one of the most expensive to get wrong. Building a native mobile app when a web app would have done the job can double the cost and delay launch by months. Building a web app when users need it to work offline in the field can sink adoption.

The right choice depends on who will use it, where, how often, and what it needs to do. Here is a practical way to decide.

## The four options

| Option | What it is | Users get it by |
| --- | --- | --- |
| **Web app** | Runs in the browser on any device | Visiting a link |
| **Progressive web app (PWA)** | A web app that can be installed to the home screen and work partly offline | Visiting a link, then tapping "Install" |
| **Mobile app** | Installed from Google Play or the App Store; native or cross-platform | Downloading from an app store |
| **Desktop app** | Installed software for Windows, macOS or Linux | Download or installer, often managed by IT |

## When a web app is the right choice

Choose a web app when:

- Users are on a mix of phones, tablets and computers
- People use it occasionally rather than all day
- You need to launch quickly and update often without asking users to install anything
- It is mainly forms, dashboards, records and reports

Examples: a school portal where parents check results, a client portal, a booking system, an internal dashboard, an online application form.

**Strengths:** one codebase for every device, instant updates, no app store approval, lowest cost.
**Limits:** weaker offline support and limited access to some phone features.

## When a progressive web app is the sweet spot

A PWA is a web app with extra abilities: an icon on the home screen, a full-screen experience, caching so it opens quickly, and some offline support. For many Ugandan organisations, it offers most of the benefit of a mobile app at a fraction of the cost and with a much smaller download — a real advantage for users with limited storage and prepaid data.

Choose a PWA when you want an app-like experience on phones, users have modest devices, and you do not need deep device integration.

## When you need a mobile app from the store

Choose a native or cross-platform mobile app when:

- Users open it daily and expect it on their home screen
- It must work fully offline for long periods (field data collection, rural health workers)
- It needs deep phone features: background location, Bluetooth devices, advanced camera use, reliable push notifications
- Being in the app store is itself important for trust or discovery

**Cross-platform frameworks** (such as Flutter or React Native) let one team build for Android and iOS together, which usually costs less than two native apps. **Native** apps are justified when performance or platform-specific features demand it.

Remember: most users in Uganda are on Android. If budget is tight, launching on Android first and adding iOS later is often sensible — our guide to [designing for budget Android phones](/blog/designing-apps-for-low-end-android) covers what that means for design.

## When desktop software makes sense

Choose a desktop app when:

- Staff use it all day at a desk: point of sale, records, accounting, inventory, design tools
- It must work reliably with unstable internet and sync later
- It needs to connect to local hardware such as receipt printers, scanners or barcode readers
- Keyboard speed and dense information matter more than mobility

Modern frameworks let desktop apps share much of their code with a web version, so a desktop app and a web app are not always two separate projects.

## Questions that decide it

Answer these honestly before choosing:

1. **Who are the users, and what devices do they actually have?**
2. **How often will they use it?** Daily tools justify installation; occasional ones rarely do.
3. **Where will they use it?** Office, home, field, classroom — and with what connection?
4. **What must it do without internet?**
5. **Which device features does it truly need?**
6. **How will you reach users?** A link in a WhatsApp group is easier than persuading people to install an app.
7. **What can you afford to maintain?** Every platform needs updates for years, not just a launch budget.

## A sensible path for most organisations

1. **Start with a responsive web app or PWA** for the core tasks.
2. **Measure real usage**: which tasks, which devices, where people struggle.
3. **Add a store app or desktop app** only where the data shows a real need — offline field work, hardware, daily heavy use.

This sequence gets something useful into users' hands quickly, and keeps you from spending on platforms nobody needed.

## Design comes before the platform decision is final

Whatever you choose, the same work comes first: understanding users, mapping their tasks and testing a prototype. A clickable prototype answers many platform questions cheaply before any code is written. Our [app design service](/services/app-design) covers research, prototypes and developer-ready designs for web, mobile and desktop, and our guide to [testing with five users](/blog/usability-testing-five-users) shows how to validate a design on a small budget.
