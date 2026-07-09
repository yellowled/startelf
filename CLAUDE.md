# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev            # Vite dev server with HMR
npm run build           # production build to dist/
npm run preview         # preview the production build

npm run test            # run the full Vitest suite once
npm run test:watch      # Vitest in watch mode
npx vitest run src/utils/selectors.test.js   # run a single test file
npx vitest run -t "clears a slot when"       # run tests matching a name pattern

npm run lint            # ESLint (flat config, eslint.config.js)
npm run format          # Prettier, writes in place
```

There is no backend and no database — all persistence is via browser `localStorage`. Don't introduce a server/DB for this app unless explicitly asked; the project deliberately stays client-only.

## Architecture

This is a tactical-formation visualizer: a pitch of position "slots" on one side, and an editable player roster ("Kader") on the other. `src/App.jsx` is the only stateful component — everything else is presentational and receives already-computed data via props. When extending behavior, prefer adding logic to `App.jsx` or the `utils/`/`data/` modules over pushing state into child components.

**State (all three independently persisted via `useLocalStorageState`, one localStorage key each):**
- `roster` (`startelf.roster.v1`) — array of `{ id, name, number, mainPosition, backupPosition, thirdPosition }`. Seeded by default to 22 blank players (`utils/roster.js`).
- `formationName` (`startelf.formation.v1`) — one of the keys in `FORMATIONS` (`data/formations.js`).
- `assignments` (`startelf.assignments.v1`) — `{ [slotId]: playerId }` map for the *currently selected* formation only.

**Formation data (`data/formations.js`):** each formation is a hard-coded array of exactly 11 slots (`{ id, position, x, y }`), `x`/`y` being percentages for absolute positioning on the pitch (`y=0` attacking end, `y=100` GK end). Slot ids are formation-specific (e.g. `442-lv`, `433-dm`), so switching formations in `App.jsx` always resets `assignments` to `{}` — there's no attempt to carry assignments across formations.

**Position eligibility (`data/positions.js` + `utils/selectors.js`):** `POSITIONS` is the canonical list of 10 German short codes. `LV`/`RV` and `LA`/`RA` are defined as mutually equivalent in `POSITION_EQUIVALENTS` — a player configured for `LV` is eligible for both `LV` and `RV` slots (same for `LA`/`RA`); this is the one non-obvious rule in the codebase. `positionMatches(playerPosition, slotPosition)` encodes that equivalence and is the single place that logic lives. `playerCanPlay(player, slotPosition)` checks all three of a player's position fields (`PLAYER_POSITION_FIELDS = ['mainPosition', 'backupPosition', 'thirdPosition']`) against a slot. `getEligiblePlayers(roster, assignments, slot)` builds on that plus a uniqueness rule: a player already assigned to a *different* slot is excluded, but a player is never excluded from the slot they currently occupy (so the `<select>`'s current value always has a matching `<option>`).

`App.jsx` computes `getEligiblePlayers` per slot and passes the pre-filtered list down to `Pitch` → `PositionSlot`; those components never re-derive eligibility themselves. Keep it that way — if a filtering rule needs to change, change it in `utils/selectors.js`/`data/positions.js`, not in a component.

**Roster edit side effects (in `App.jsx`):** changing a player's `mainPosition`/`backupPosition`/`thirdPosition` re-checks whether they still qualify for whatever slot they're currently assigned to (via `playerCanPlay`) and clears that assignment if not. Removing a player from the roster clears their assignment too. Both exist so `assignments` never holds a dangling or now-invalid player reference.

## Testing conventions

Every `src/**/*.js`/`*.jsx` module has a co-located `*.test.js(x)`, plus `src/App.test.jsx` for integration-level coverage (assignment flow, LV/RV equivalence uniqueness, formation-switch reset, roster-edit/removal clearing a slot, localStorage persistence). Tests use `@testing-library/react` + `@testing-library/user-event`; jsdom environment and `@testing-library/jest-dom` matchers are wired up in `src/test/setup.js` (also clears `localStorage` after every test). `App.test.jsx` queries the DOM by CSS class (e.g. `.position-slot`, `.roster-row`) rather than by role, since many elements (position badges, multiple identically-labeled selects) aren't uniquely addressable by accessible role/name alone.
