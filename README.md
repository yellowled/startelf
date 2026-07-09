# Startelf

A small React app for visualizing football (soccer) tactical formations on a pitch, and managing the squad ("Kader") that fills them.

## Features

- Stylized SVG pitch with 8 selectable formation presets: `4-4-2`, `4-3-3`, `4-2-3-1`, `4-1-4-1`, `3-5-2`, `3-4-3`, `5-3-2`, `4-4-1-1`.
- Every position on the pitch shows a short German code (see below) and a dropdown to assign a player from the roster.
- A player can only be assigned to one slot at a time, and only to slots matching one of their three configured positions.
- An editable roster ("Kader") with 22 players by default (name, jersey number, three positions each), expandable via the **+** button.
- Everything (roster, selected formation, pitch assignments) persists to the browser's `localStorage` — no backend.

## Positions

| Code | German                 | Meaning                  |
| ---- | ---------------------- | ------------------------- |
| TW   | Torwart                 | Goalkeeper                |
| IV   | Innenverteidiger        | Center-back                |
| LV   | Linker Verteidiger      | Left-back                   |
| RV   | Rechter Verteidiger     | Right-back                   |
| DM   | Defensives Mittelfeld  | Defensive midfielder          |
| ZM   | Zentrales Mittelfeld   | Central midfielder             |
| OM   | Offensives Mittelfeld  | Attacking midfielder             |
| LA   | Linksaußen              | Left winger                       |
| RA   | Rechtsaußen             | Right winger                        |
| MS   | Mittelstürmer           | Center forward / striker              |

`LV`/`RV` and `LA`/`RA` are treated as equivalent for eligibility purposes — a player doesn't need a left/right preference, either code makes them eligible for both sides (see `positionMatches` in [`src/data/positions.js`](src/data/positions.js)).

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL in your browser.

## Scripts

| Script                | Purpose                              |
| ---------------------- | -------------------------------------- |
| `npm run dev`           | Start the Vite dev server with HMR       |
| `npm run build`         | Production build to `dist/`               |
| `npm run preview`       | Preview the production build locally         |
| `npm run test`          | Run the Vitest suite once                      |
| `npm run test:watch`    | Run Vitest in watch mode                         |
| `npm run lint`          | Lint with ESLint                                   |
| `npm run format`        | Format all files with Prettier                       |

## Tech stack

- [Vite](https://vite.dev) + React (JavaScript, no TypeScript)
- No UI framework — hand-written CSS (`src/**/*.css`)
- [Vitest](https://vitest.dev) + [React Testing Library](https://testing-library.com/react) for unit and component tests
- ESLint (flat config) + Prettier
- No backend or database — state is persisted via `localStorage`

## Project structure

```
src/
  data/
    positions.js      # POSITIONS list, position-code equivalence, playerCanPlay helpers
    formations.js      # FORMATIONS map: each preset's 11 slots (position + x/y % on the pitch)
  hooks/
    useLocalStorageState.js   # useState synced to localStorage
  utils/
    id.js               # createId()
    roster.js            # createEmptyPlayer / createDefaultRoster (22 blank players)
    selectors.js          # getEligiblePlayers / playerCanPlay — the eligibility + uniqueness logic
  components/
    FormationSelect.jsx    # formation <select>
    Pitch.jsx + PositionSlot.jsx   # the pitch and each position's badge + player <select>
    RosterEditor.jsx + RosterRow.jsx   # the editable Kader list
  App.jsx    # owns roster/formation/assignment state, wires everything together
```

Each source file has a co-located `*.test.js`/`*.test.jsx`, plus `src/App.test.jsx` for integration-level coverage (assignment, eligibility, formation-switch reset, persistence).

## Data model

State persisted under three independent `localStorage` keys:

| Key                       | Shape                                                                       | Default                                 |
| --------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------- |
| `startelf.roster.v1`         | `Array<{ id, name, number, mainPosition, backupPosition, thirdPosition }>`       | 22 blank players (all positions `TW`)          |
| `startelf.formation.v1`      | one of the 8 formation names                                                     | `'4-4-2'`                                       |
| `startelf.assignments.v1`    | `Record<slotId, playerId>`                                                        | `{}`                                              |

Switching formations resets `startelf.assignments.v1`, since slot ids are formation-specific.
