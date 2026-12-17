# STATUS — Free FFXIV Starter Kit

## What Was Built

A printable, fan-made starter kit for new Final Fantasy XIV players, produced by Asdale Dynamics, LLC. Contains no game assets and no official Square Enix material.

Files:
- `idea.md` — idea record with VERDICT: BUILD
- `docs/job-basics.md` — White Mage basics: healer role, GCD/off-GCD heals, Lily gauge, MP management, priority, mistakes
- `docs/duty-checklist.md` — before/during/after duty checklist, role breakdowns, boss mechanics, roulettes
- `docs/gear-log.md` — gear stats and sources, printable gear log table
- `docs/macro-list.md` — how to create macros, starter macros, macros to avoid
- `printable.html` — single-page printable HTML rendering of the whole kit with print CSS
- `README.md` — project page with Usage section and Asdale Dynamics, LLC credit
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — offline test script
- `test/validate.mjs` — automated test suite (node --test)

## How to Run

Read the Markdown docs, or print the kit:

```bash
open printable.html        # macOS
start printable.html       # Windows
xdg-open printable.html    # Linux
```

Then press Ctrl+P / Cmd+P to print.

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
