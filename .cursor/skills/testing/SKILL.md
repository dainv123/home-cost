---
name: testing
description: Test design and writing rules for any JS/TS project (vitest, jest, Testing Library, supertest/fastify.inject, Playwright) — what to test, a test that fails without the change, fixtures, mocking at boundaries, async and flaky-test avoidance, e2e and test steps. Use when adding or reviewing tests, planning test coverage for acceptance checks, fixing a flaky test, or writing QA steps ("write tests", "add spec", "test this", "why is this test flaky").
---

# Testing

Mirror the project: its runner, file placement and naming, helpers, factories and setup files. Never add a second runner or assertion library.

## What to test

- One test per acceptance check or bug that **fails without the change**. Prove it: run it against the old code (or reason it through explicitly when that is impossible) and say so.
- Test behaviour at the cheapest level that covers it: pure rule → unit; component behaviour → component test; endpoint → in-process request test; a cross-screen flow or browser-only behaviour → e2e.
- Cover the branches the change adds: the happy path, the key failure (validation, forbidden, not found, empty), and the edge the bug lived in. Not every permutation.
- Do not test the framework, the library, generated code, or private implementation details.

## Writing

- Arrange–act–assert, one behaviour per test, name says the behaviour: `returns 404 for another tenant's invoice`.
- Fixtures: a factory with defaults plus overrides; the test sets only the fields the behaviour depends on, so the reader sees why. Fake data only, never real people.
- Mock at the boundary you do not own (HTTP, clock, randomness, third-party SDKs), not your own modules. Prefer a fake server (MSW) or the in-process app over mocking internal functions.
- Component tests: query by role/label/text as a user would (`getByRole('button', { name: … })`), interact with `userEvent`, assert visible output. No snapshot of a whole tree.
- Backend tests: through the framework's request injection; assert status, body shape and the side effect (DB row, event). Isolate DB state per test (transaction rollback, fresh schema, or truncate).

## Async and flakiness

- Await everything; use `findBy*`/`waitFor` for async UI, never fixed sleeps.
- Fake timers for time-based code; freeze the date when output depends on today.
- No order dependence or shared mutable state between tests; reset mocks in `afterEach`.
- A flaky test is a bug: find the race (unawaited promise, real timer, shared state, network) and fix it; never add retries to hide it.

## E2E (Playwright, when the project has it)

- Few, critical journeys only. Locators by role/label/test id, web-first assertions (`await expect(locator).toBeVisible()`), no `waitForTimeout`.
- Seed data through the API or fixtures, not through the UI of other features.

## Running tests (all layers)

Use the profile's § Test layers when present; otherwise detect: `vitest`/`jest` config and workspace projects (unit/component), `*.integration.*` configs or `supertest`/`testcontainers` usage (integration), `playwright.config.*` / `cypress.config.*` (e2e), `@axe-core/*` (a11y), Storybook test-runner / Chromatic / Percy / `toHaveScreenshot` (visual), Pact (contract), `package.json` `test:*` scripts and CI jobs (the source of truth for how CI runs them).

1. **Select**: per layer, its `when` rule. Related tests first (`vitest related`, `jest --findRelatedTests`, `--changed <base>`); the whole layer when the profile says `always` or the time budget allows. E2E: the specs that cover the changed routes/flows (grep specs for the route, page object or `@tag`) plus specs added in this diff.
2. **Environment** (only for layers that need it): reuse a server already healthy at the profile URL and never stop what you did not start; otherwise start it in the background (`nohup <cmd> > $TMPDIR/<name>.log 2>&1 & echo $!`), poll the health URL (timeout 2 min), seed, run, then kill exactly the PIDs you started. Missing browser, secret, login or service → that layer is `SKIPPED: <reason>`, never green.
3. **Run** from the right git root, one layer at a time, cheapest first (unit → integration → e2e); a red cheap layer does not stop the others unless they depend on it (build red → skip e2e).
4. **Flaky**: re-run each failed test once alone. Passes on re-run → `FLAKY` (reported, not hidden); fails again → `FAIL`.
5. **New or pre-existing**: for a unit/integration failure whose test and code the diff do not touch, run it on a base snapshot (`git archive <base> | tar -x -C $TMPDIR/...`, dependency folder symlinked). Fails there too → `PRE-EXISTING`. E2E: `suspected pre-existing` when neither the spec nor its flow is touched.
6. **Artifacts**: keep failure output, Playwright traces/screenshots/videos under `$TMPDIR/feature-tests/<ticket>/`; list paths, do not paste them.
7. **Report** per layer: command, PASS/FAIL/SKIPPED/NOT AVAILABLE, counts, duration; per failure: test name, file:line, first error line, FAIL/FLAKY/PRE-EXISTING; and which acceptance checks each test proves.

Shell: pass file lists as separate quoted arguments (bash array or `git diff -z --name-only | xargs -0`); zsh does not split `$files`. A run that found zero tests or zero files is `SKIPPED: no input`, never PASS.

Never: `--update-snapshots` / `-u` to make a test pass, `.only`/`.skip` edits, retries config changes, or running a command that rewrites the repo.

## Manual test steps (QA)

Traced from code: the data condition (which field set, which backend handler creates it), route → tab → button with real labels from the locale file, expected result. Mark untraced steps `unverified`.

## Review checklist

Would the test fail if the bug came back? Do fixtures include the field the logic reads? Is anything mocked that the test is supposed to verify? Any sleep, real clock, or network?
