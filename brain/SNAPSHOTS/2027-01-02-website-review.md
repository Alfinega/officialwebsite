---
tags: [brain, snapshot, review]
created: 2027-01-02
---
# Website review, 2027-01-02 (live site at commit 7bad044)

Full review with wording and evidence: the CEO's private document "Alffy website review: what to fix first". This repository is public, so only the technical measurements are kept here.

## Measured
| What | Result |
| --- | --- |
| Pages opened | 50, all load; no sideways scroll at 375, 768 and 1440 px |
| PageSpeed, one run | phone 76 (blocking 1,080 ms, layout shift 0.01), desktop 59 (blocking 1,430 ms, layout shift 0.186) |
| Automatic accessibility and search checks (phone) | 100 and 100 |
| Cookie box over "Start a project" | 100 % at 360x740, 390x844 and 412x823; 17 % at 375x667; 0 % at 412x915 |
| "extraordinary." cut off | 82 / 46 / 33 / 18 px at 320 / 360 / 375 / 390 px wide |
| Words under 14 px, phone width | home 48 %, Why Alffy 72 % |
| Form outline contrast | 1.23:1 (guideline 3:1) |
| Price cards with a button | 3 of 9 |
| Home items invisible until scrolled to | 19 |

## Fixed on a branch the same day
CHG-2027-01-02-01.

## Still open
T-10, T-36 to T-39, R-04, R-28, 3D weight (R-17), pictures of work on the service pages, privacy policy wording, three hidden testimonials (R-03).
