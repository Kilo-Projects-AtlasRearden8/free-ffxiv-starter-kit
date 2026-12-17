# Free FFXIV Starter Kit

A printable, fan-made starter kit for new Final Fantasy XIV players. It brings together job basics (White Mage), a duty checklist, a gear log, and a beginner macro list in one place, so you spend less time switching between wiki tabs and Discord advice and more time playing.

Produced by **Asdale Dynamics, LLC** — beginner-friendly guides written in plain English, step by step, never condescending.

No game assets. No official Square Enix material. Not affiliated with Square Enix.

## What This Solves

New FFXIV players often juggle wiki tabs, YouTube videos, and Discord advice while trying to learn a job, run a duty, track gear upgrades, and write macros. That context-switching breaks your flow mid-dungeon and makes the early game feel harder than it needs to be.

This kit collects the essentials into one offline-friendly package:

- Read the Markdown docs at your own pace before you play.
- Print `printable.html` and keep the pages next to your keyboard or controller during a duty.
- Everything works offline; nothing phones home, and no personal data is collected.

## What's Inside

| File | What it is |
|------|------------|
| `docs/job-basics.md` | White Mage basics: the healer role, GCD and off-GCD heals, the Lily gauge, MP management, a simple healing priority, and common mistakes to avoid |
| `docs/duty-checklist.md` | Before/during/after duty checklist, role breakdowns, boss fight mechanics, and the Duty Finder roulette types |
| `docs/gear-log.md` | How gear and item levels work, where to get gear, materia, and a printable gear log table to fill in by hand |
| `docs/macro-list.md` | How to create macros, starter macro examples for healers, and which macros beginners should avoid |
| `printable.html` | Single-page printable HTML version of the whole kit with print-optimized CSS |

## Usage

Open the printable kit in your browser:

```bash
# macOS
open printable.html

# Windows
start printable.html

# Linux
xdg-open printable.html
```

Then press **Ctrl+P** (or **Cmd+P** on Mac) to print it. Keep the printed pages beside you while you play.

To read the source Markdown docs:

```bash
cat docs/job-basics.md
cat docs/duty-checklist.md
cat docs/gear-log.md
cat docs/macro-list.md
```

To run the automated verification suite offline:

```bash
npm test
```

## Who This Is For

New and returning FFXIV players on PC or PlayStation who are leveling their first jobs through the base game and early expansions. White Mage is covered as a beginner-friendly healer because it is welcoming to players new to healing and group content.

## Credit

Produced by **Asdale Dynamics, LLC**, founded by Dylan Asdale, a registered nurse turned AI author. Asdale Dynamics publishes beginner-friendly AI education, books, guides, and practical tools (including *The Massive AI Manual* and the hub site dylanasdale.github.io). This FFXIV kit is one of their fun extras — gaming tools made for beginners.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## About the Style

Clear, warm, polished, tested, local-first, no secrets or personal data. All files work offline; nothing phones home.
