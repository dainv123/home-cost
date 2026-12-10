# Feature profile — <project>

Read by every `/feature` agent. It holds only what differs per project; the
workflow itself lives in the kit. Point at files, do not copy their content.
`/feature SETUP` drafts this file; fix anything it guessed wrong.

## Parts

| scope | git root | stack | source dirs |
|-------|----------|-------|-------------|
| <scope> | <git root> | <stack> | <dirs> |

Example: `| FE | web | Vue 3 + TS + Vite | src/ |`, `| BE | api | Node 22 + TS, Fastify, zod | src/ |`.

- Default scope: <the part with the UI, else the only part>
- FULL order: <backend parts first, then the parts that consume them>
- A single-repo project has one row; its git root may be `.`.
- Project root is a git root: yes | no (then git commands run only inside the roots above)
- Several solutions/packages in one part: list them and how a changed path maps to each.

## Tickets

- Folder: `docs/<area>/<TICKET>/`
- Input file: `requirement.md` (other names in use: `<…>`); designs: images, PDFs or links in the folder
- Kit output: same folder | subfolder `<name>` (use a subfolder when another workflow already writes `analysis.md` / `plan.md` / `review.md` there)

## Rules to read

The one code-rule list the agents follow and the reviewer checks against.

- `AGENTS.md` (or `CLAUDE.md`) — code rules
- `<path>` — <what it covers>

## Checks

`cwd` is relative to the project root. `blocks on`: `red` (must pass), `changed files`
(only problems in files the diff touches), `new vs base` (only problems that
did not exist at the base commit).

Fast checks for every REVIEW; the TEST step runs the wider § Test layers.

Example rows: replace or delete every row; keep only tools the project actually uses.

| scope | check | cwd | command | blocks on |
|-------|-------|-----|---------|-----------|
| FE | format | web | `npx prettier --check <files>` | changed files |
| FE | lint | web | `npx eslint <files>` | changed files |
| FE | types | web | `npx vue-tsc --noEmit` | new vs base |
| FE | test | web | `npx vitest run <spec files>` | red |
| BE | types | api | `npx tsc --noEmit` | new vs base |
| BE | lint | api | `npx eslint <files>` | changed files |
| BE | test | api | `npx vitest run <spec files>` | red |
| BE | migrations | api | `<the ORM's validate/status command, if any>` | red |

- Gate script (replaces the table when present): `<command>` — cwd `<dir>`, compares with `<HEAD | base ref>`
- Never run: `<every script that changes files or the machine: whole-repo fix/format (npm run lint = eslint --fix), code generation, installs, migrations against shared DBs, deploys, browser-opening or build-into-repo scripts>`
- Format a file you write: `npx prettier --write <files>`

## Tests

Where tests live and how to write them:

- FE: co-located `<name>.spec.ts` | `tests/` mirror
- BE: `<name>.test.ts` next to the module | `test/` mirror; endpoint tests via `fastify.inject` / `supertest`; DB: testcontainers | test schema | mocked repository
- E2E: `<e2e dir>` — page objects / fixtures in `<path>`; tag or name pattern per feature
- Rule: every non-trivial source change adds or updates one test that fails without it.

### Test layers

What the TEST step runs. Keep only the layers the project has; a layer that is
not listed is reported as `not available`, never as passed. Example rows: replace or delete every row. `when`: `changed`
(tests related to the diff), `always` (whole layer), `touched <glob>` (only if
the diff touches it), `manual` (only when asked).

| layer | scope | command | when | needs | blocks on |
|-------|-------|---------|------|-------|-----------|
| unit | FE | `npx vitest related --run <changed files>` | changed | — | red |
| unit | BE | `npx vitest run --changed <base>` | changed | — | red |
| integration | BE | `npx vitest run -c vitest.integration.config.ts` | touched `src/**` | test DB | red |
| e2e | ALL | `npx playwright test <spec files or --grep @<tag>>` | changed | app + BE + seed | red |
| a11y | FE | `npx playwright test --grep @a11y` (axe) | touched `src/**/*.vue` | app | red |
| visual | FE | `<storybook/chromatic/playwright snapshot command>` | manual | app | — |
| build | FE | `npx vite build --outDir $TMPDIR/feat-build` | always | — | red |
| coverage | ALL | `<command>` — threshold on changed lines `<n>%` | manual | — | — |

### Test environment

Used only by layers whose `needs` is not `—`. No secrets here: name the env file or variable.

- Start BE: `<command>` (cwd `<root>`), health `<url>`
- Start FE: `<command>` (cwd `<root>`), ready `<url>`
- Test DB / services: `<docker compose -f … up -d | testcontainers | none>`
- Seed: `<command>`; reset between runs: `<command>`
- Auth for e2e: `<storageState file | test user from env var NAME | setup project>`
- Browsers: `<npx playwright install chromium>` (installed? yes/no)
- Time budget: unit `<n> min`, e2e `<n> min`; over budget → run `changed` only

## UI

- Design system: `<path>` (prefix `<Prefix>`); use it before a raw library control.
- Tokens (colour, spacing, type): `<files>`; never a hex or magic number in a component.
- i18n: `<locale files>`; locales: en, <others>. Every user-facing string in all of them.
- Neighbor screens to match: `<path>` — <why it is a good reference>
- Layout: desktop only | responsive (breakpoints `<file>`)
- Icons: `<set>`
- Run the app: `<command>` → `<url>`; login: <how to get a test account, no secrets here>

## API

- Contract source: `<swagger url or file>`
- Generated client: `<files>` — not hand-edited after regen; when FE goes first, add the
  missing fields as a TEMP block that the regen replaces.

## Backend

One block per backend part. Leave a field `??` rather than guess.

- Rules: Node → `/agent/repos/home-cost/.cursor/skills/node-backend/SKILL.md` + the project's own; other stacks → the project's rule files
- Layout to mirror: `<path of a recent module: routes → service → repository>`
- Validation: `<zod | typebox | class-validator | FluentValidation | pydantic | …>`; config from env parsed at boot in `<file>`
- Errors: central handler `<file>`; domain errors `<file>`
- Auth: `<middleware/guard file>`; tenant/owner scoping `<how>`
- DB: `<orm>`, schema `<file>`, migrations `<dir>` via `<command>` (never against a shared DB)
- OpenAPI: generated from route schemas at `<url or command>` → FE client regen `<command>`

## Data & privacy

- No personal data (names, e-mails, national IDs) in logs, URLs, error messages or mocks.
- <project-specific: tenants or entities that must never mix, regulated data>

## Git

- Never commit or push. | <the project's policy>
