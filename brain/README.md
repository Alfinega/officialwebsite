---
tags: [brain, index]
created: 2026-12-11
---
# Alffy official website — Brain

The project's memory. **Read this folder before changing code; update it after every significant change.**

## Rules (append-only)
- Never delete or rewrite history. Add dated amendments or new records with unique IDs.
- Before modifying code read: [[README]], [[PROJECT]], [[ARCHITECTURE]], [[DECISIONS]], [[CHANGES]], [[RISKS]], [[TASKS]], [[VERIFICATION]].
- After every significant change add: a change ID in [[CHANGES]], affected files, rationale, decisions, risks, verification (commands + `VERIFIED` / `FAILED` / `PARTIALLY VERIFIED` / `NOT VERIFIED` / `BLOCKED`), unresolved issues; then update [[PROJECT]] current state.
- Never claim something works without running it. Record what was attempted, what succeeded, what failed and what remains.
- A task is not complete until this folder matches the codebase.

## Map
```mermaid
graph TD
  README --> PROJECT
  README --> ARCHITECTURE
  README --> DECISIONS
  README --> CHANGES
  README --> RISKS
  README --> VERIFICATION
  README --> TASKS
  README --> SNAPSHOTS
  CHANGES -->|verified by| VERIFICATION
  RISKS -->|tracked as| TASKS
  DECISIONS -->|implemented in| CHANGES
```

| File | Holds |
| --- | --- |
| [[PROJECT]] | Business facts and current state of the site |
| [[ARCHITECTURE]] | Routes, components, data files, APIs, 3D loading |
| [[DECISIONS]] | Numbered decisions (DEC-xxx) with rationale |
| [[CHANGES]] | Change log by ID (CHG-YYYY-MM-DD-NN) |
| [[RISKS]] | Open and closed risks (R-xx) |
| [[VERIFICATION]] | Commands run and their results |
| [[TASKS]] | Work queue (T-xx) |
| `SNAPSHOTS/` | Dated baselines of the whole project |
| `PROJECT_BRAIN.md`, `STYLE_GUIDE.md` | History, 2026-06-29 → 2026-07-04. Kept unchanged except dated amendments. |

> Amendment 2027-01-02: `SNAPSHOTS/2027-01-02-website-review.md` holds the measurements of the first full website review.
