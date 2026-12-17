# STATUS — Free FFXIV Starter Kit

## What Was Built

A printable, fan-made starter kit for new Final Fantasy XIV players, produced by Asdale Dynamics, LLC. Contains no game assets and no official Square Enix material.

Files:
- `idea.md` — idea record with VERDICT: BUILD
- `docs/job-basics.md` — White Mage basics: healer role, GCD/off-GCD heals, Lily gauge, MP management, simple priority, common mistakes
- `docs/duty-checklist.md` — before/during/after duty checklist, role breakdowns, boss mechanics, roulette types
- `docs/gear-log.md` — gear stats and sources, materia, printable gear log table
- `docs/macro-list.md` — how to create macros, starter macros, macros to avoid
- `printable.html` — single-page printable HTML rendering of the whole kit with print CSS
- `README.md` — project page with Usage section, copy-paste commands, Asdale Dynamics, LLC credit
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — offline test script
- `test/validate.mjs` — automated test suite (node --test)
- `STATUS.md` — this file

## How to Run

Read the Markdown docs, or print the kit:

```bash
open printable.html        # macOS
start printable.html       # Windows
xdg-open printable.html    # Linux
```

Press Ctrl+P / Cmd+P to print and keep the pages beside you while you play.

Run the offline verification suite:

```bash
npm test
```

## Verification Results

`npm test` passes: 8 tests, 0 failures.

- All required files exist
- idea.md has VERDICT: BUILD and all required labels
- LICENSE copyright line is exactly "Copyright (c) 2026 Asdale Dynamics, LLC"
- README credits Asdale Dynamics, LLC
- README has a ## Usage section with copy-paste command blocks
- Docs total 3000+ words across 4 guide docs
- printable.html has local links/anchors for all four doc sections
- No stubs, TODOs, FIXMEs, or placeholder content in source files

Tests run offline with `node --test`; nothing phones home.

## Known Gaps

- Content covers White Mage only; other jobs not included (scope kept small per quality gate)
- Gear log is a blank printable table, not a calculator or app
- Macros are starter examples, not a full macro library
- Kit is fan-made and not affiliated with or endorsed by Square Enix
