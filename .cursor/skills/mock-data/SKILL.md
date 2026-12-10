---
name: mock-data
description: Temporary frontend mock data so the user can see and verify a new UI before the backend exists, in any project. Use when the user says "mock data", "mock để xem UI", "preview with fake data", "cho tôi verify changes", or wants to see a screen without real API data. Never commits, never ships.
---

# Preview mock data

Goal: the user opens the running app and sees the new UI with realistic data, with a one-step revert. The mock is throwaway. If the project has a `.cursor/feature-profile.md` or `.claude/feature-profile.md`, read it for the app command, the generated API client and the format command.

## Steps

1. **Find the single seam** where the UI reads its data (a hook/composable, store getter, service call or mapper input). Read it. Override only that seam, with one line.
2. **Write the mock in the ticket folder first** (`<ticket>/mock/`; outside a ticket ask where), the source of truth that survives the revert:
   - `<name>ScenariosMock.TEMP.json`: payloads exactly as the API returns them, one top-level key per scenario. Reusable for BE examples and the contract.
   - `<name>Mock.TEMP.<ext>`: the typed loader. Imports the JSON (different base name from the loader, so module resolution cannot pick the JSON for the loader import), casts it once to the real API type (including a TEMP stub type if the BE has not shipped), holds a one-line `ACTIVE_SCENARIO` switch and exports the seam helper. First line: `TEMP preview mock, do not commit` plus revert steps.
   - Data stays in code only when it cannot be JSON (a function, a date relative to today); say so in the header.
3. **Copy both files next to the seam's feature folder** with the same names, so the relative import resolves. That is the only place a mock may sit in source, and only while previewing. Change the mock in the ticket folder and copy again.
4. **Override the seam** with one line marked `// TEMP mock, revert before commit` and one import marked `// TEMP`. Override other inputs of the same screen in the same edit so it is consistent.
5. **Verify without a browser:** the project's type check and tests filtered to the mock and seam. Report honestly if a tool crashed.
6. **Inside a ticket**, write test steps per scenario to `<ticket>/qa.md` (format in the `feat-qa` agent).
7. **Tell the user:** the scenario in plain words, what is mocked and what is real, any condition that hides part of the UI, how to run the app, how to revert.

## Scenario rules

- Cover the interesting states (filled, empty, error, edge values, each role) as scenarios the user switches with one line.
- Dates fixed ISO strings anchored on today, ordered and gapless where the contract says so. Numbers agree with each other (totals, percentages).
- A mock replacing a request settles after a short named delay (~600 ms), never at once, so loading states and async toasts behave as in reality.
- Fake names and values only; never real people, clients, e-mails or IDs.
- Data as the API returns it (codes, enums), not display text, so a missing translation still shows.

## Rules

- Never stage or commit the mock or the seam edit.
- Never revert with `git checkout` / `git restore`: the seam file usually holds real unstaged work. Revert by deleting exactly the `TEMP` lines and the copied files (never the ticket-folder originals). List them as file:line for the user.
- Spec/test fixtures stay in tests, not here.
