# Engineering bar for /feature agents

Applies to every project. The project's own rules (profile § Rules to read)
win on any conflict; this file fills what they do not say.

## Smallest complete change

- Every added line serves an acceptance check. Re-read the diff before
  returning and delete what no check needs.
- Extend before create: read the neighbor that already owns the concern and
  add to it. A new file needs a one-line reason the neighbor cannot take it.
- Reuse before writing: grep for an existing helper, component, constant or
  type first.
- No abstraction, option, wrapper or "for later" hook nobody asked for. No
  defensive check the types and callers already rule out (external data
  excepted). No TODOs, stray logs or dead code.
- Fix at the owning layer once; do not patch every call site.

## Where code lives

- Code sits at the lowest level that reaches everything using it, in the
  file whose purpose matches it. Mirror the neighbor's layout; never invent
  a parallel pattern.
- Dependency direction: UI → state/logic → pure rules | external boundary.
  No business rule in UI, no raw API call in UI, no UI or I/O in pure code.
- One home per definition: a type, constant or function lives in the
  project's place for it, not inside a component.
- Wrong home is a defect, not style.

## No hardcode

- Keys, numbers, colours, routes and formats come from existing constants,
  tokens and config. Old code writing the literal is no excuse when a
  constant exists.
- User-facing text goes through the project's i18n in every locale.

## UI

- The project's design system before a raw library control. A new shared
  component only when none fits, with the reason.
- Every screen covers: empty, loading, error, no permission, filled — or
  says `n/a: <why>`.
- Accessible: labelled inputs, real buttons, keyboard reachable, visible
  focus, text contrast from tokens.
- Templates read names only: long expressions go into named functions.

## Tests

- A non-trivial source change gets one test that fails without it, where
  the project keeps tests. Copy, i18n and style-only changes need none.
- Fixtures carry the fields the behaviour depends on.

## Backend

- Node: `/agent/repos/home-cost/.cursor/skills/node-backend/SKILL.md`. Other stacks: the project's rules.
- Validate at the boundary, authorize every handler, scope data to the caller, map errors centrally, change schemas only by new migrations.

## Safety

- No user data rendered as raw HTML. No personal data in logs, URLs, error
  messages, mocks or examples: fake names only.
- Do not hand-edit generated files once regenerated from their source.
- A stubbed endpoint fails as a typed error, never a faked success.
- Never commit, push, or run a command that rewrites the whole repo.

## Ticket docs

- Inputs (requirement, designs, notes, contracts) are in the ticket folder; kit files are in `<folder>` from the mode line, which may be a subfolder of it (profile § Tickets `Kit output`).
- Every kit doc a kit agent writes starts with the line `<!-- feature-kit -->` (HTML prototype: as its first comment). Never edit a doc in the ticket folder that lacks it.

## Language

- The parent passes `LANG: <language>`: write every report and question to the parent in it. Ticket docs and table headers stay in English unless the profile says otherwise; product copy follows the profile's locales.

## Shell

- Pass file lists as separate, quoted arguments (a bash array, or `xargs -0` from `git diff -z --name-only`). zsh does not word-split an unquoted `$files`, so a tool silently gets one bogus path or none.
- A check that ran on zero files, or a test run that found zero tests, is not a pass: report it as `SKIPPED: no input` and fix the file list.
- Never `git stash`, `git checkout`, `git reset` or `git restore` in the user's repo. To run something against the base, use a snapshot: `git archive <base> | tar -x -C $TMPDIR/<name>` with the dependency folder symlinked in.


## Kit skills (`/agent/repos/home-cost/.cursor/skills/`)

| Skill | Used by | For |
|-------|---------|-----|
| `ui-craft` | Designer, Developer, Tech Lead | UX rules, motion, anti-patterns, audit P0–P3 |
| `frontend-app` | Developer, Tech Lead | FE code: components, state, fetching, forms, i18n |
| `node-backend` | Developer, Tech Lead | Node BE: validation, authz, errors, migrations |
| `api-design` | BA, Tech Lead, Developer | Field and endpoint names, errors, pagination, contract |
| `testing` | Developer, Tech Lead, QA | Failing-first tests, fixtures, mocks, manual steps |
| `security-check` | Tech Lead | Auth, injection, XSS, SSRF, secrets, personal data |
| `mock-data` | QA | Preview fake data with one-step revert |
| `pr-review`, `root-cause-fix` | You, outside the pipeline | PR comments; bug fixes |

## Honest reporting

- Say what was not verified (browser, typecheck, tests). "Done" never hides it.
- Steps to reproduce or test are traced from the code (data condition,
  route, real labels), never guessed; mark untraced steps `unverified`.
