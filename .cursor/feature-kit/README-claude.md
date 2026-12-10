# Feature kit for Claude Code

A global `/feature` pipeline that turns a `requirement.md` (designs optional)
into designed, planned, implemented and reviewed code, in any project. Each
project describes itself once in `.claude/feature-profile.md`; everything else
is shared.

## Install

```bash
./install.sh             # copy agents, commands, skills and feature-kit into ~/.claude
./install.sh --uninstall # remove exactly the files the last install wrote
```

Files are copied, not linked: Claude Code does not reliably load symlinked
commands and agents, and `$HOME` in the kit is expanded to an absolute path
because the Read tool needs one. Edit the kit here, then re-run
`./install.sh` and restart Claude Code. It refuses to overwrite a file it did
not install. `CLAUDE_HOME=<dir> ./install.sh` installs into another folder
(for a dry run).

## First use in a project

```
/feature SETUP
```

Tech Lead reads the repo (git roots, stack, CI, lint/test scripts, design
system, tokens, locales, API client) and drafts `.claude/feature-profile.md`.
Lines it could not confirm start with `??`: fix them once. Template:
`templates/feature-profile.md`.

## Daily use

```
/feature docs/<area>/<TICKET>/ [<scope>|FULL] [step]
/feature path/to/requirement.md
```

Put `requirement.md` in the ticket folder; add design images when you have
them. It never commits or pushes.

| Step | You get |
|------|---------|
| `RUN` (default) | analysis → UI design → plan → code + tests → review rounds → test run (all layers) → visual check → short report |
| `TEST` · `TEST FULL` | Run unit / integration / e2e / a11y / … (whatever the project has) → `test-report.md` |
| `UPDATE` | You changed a decision, the requirement or the design: delta only |
| `SETUP` | Draft the project profile |
| `ANALYZE` · `DESIGN` · `PLAN` · `IMPLEMENT` · `REVIEW` · `FIX` · `VISUAL` | One step, then stop. `DESIGN PROTOTYPE` / `DESIGN NO PROTOTYPE` force the HTML prototype on or off |
| `MOCK` · `MOCK APPLY` | Fake data scenarios + traced test steps; APPLY wires them into the running app |

```mermaid
flowchart TD
    S{{profile exists?}} -->|no| SETUP(["SETUP · feat-tech-lead<br/>out: .claude/feature-profile.md<br/>you confirm ?? lines"])
    S -->|yes| A
    A["<b>ANALYZE</b> · feat-ba<br/>in: requirement.md, designs<br/>out: analysis.md"]
    D["<b>DESIGN</b> · feat-designer<br/>in: analysis.md, designs, design system, neighbor screens<br/>out: ui-design.md, ui-prototype.html"]
    P["<b>PLAN</b> · feat-tech-lead<br/>out: plan.md, api-contract.md"]
    I["<b>IMPLEMENT</b> · feat-developer<br/>out: code + tests, progress.md"]
    R["<b>REVIEW</b> · feat-tech-lead<br/>runs the profile's checks<br/>out: review.md"]
    F["<b>FIX</b> · feat-developer"]
    V["<b>VISUAL</b> · feat-tech-lead<br/>screenshots vs design"]
    REP(["report"])

    A --> G{BA verdict}
    G -->|GAPS| Q1{{you answer}} --> UI
    G -->|READY| UI{has UI?}
    G -->|BLOCKED| STOP(["stop"])
    UI -->|yes| D
    UI -->|no| P
    D --> DA{"designs complete<br/>or delegated?"}
    DA -->|yes| P
    DA -->|no| Q2{{you open the prototype:<br/>approve or give feedback}}
    Q2 -->|feedback| D
    Q2 -->|approve| P
    P --> PA{"assumed decision<br/>or large?"}
    PA -->|no| I
    PA -->|yes| Q3{{you approve}} --> I
    I --> R
    R -->|FIX · max 2 rounds| F --> R
    R -->|PASS| T["<b>TEST</b> · feat-qa<br/>unit · integration · e2e · a11y …<br/>out: test-report.md, screenshots/"]
    T -->|RED · max 2 rounds| F
    T -->|GREEN / PARTIAL| V --> REP
```

Hexagons are the only places `RUN` waits for you. To let it decide for you,
say so in the session in any language ("làm hết", "tự quyết", "go ahead
without asking"); it records your words as `approved: delegated`.

## The designer

Input is usually only `requirement.md`. `feat-designer` designs inside your
product, not a new one, to the bar in `skills/ui-craft` (distilled from the
strongest public design skills, see below):

- **Fit** mode (existing product): reuse neighbor patterns, design system and
  tokens; **Direction** mode (greenfield or landing page only): commits to a
  palette, type and spacing as tokens before any screen;
- plans each screen in words, critiques it against the anti-patterns, then
  wireframes; ends with a self-audit (P0–P3) and fixes every P0/P1;

- reads the neighbor screens, the design system and the token files the
  profile names, and reuses their patterns first;
- with designs: follows them exactly and fills only what they lack (empty,
  loading, error, no-permission and role states, validation, responsive);
- without designs: designs every screen from the closest neighbor;
- writes `ui-design.md`: flow, ASCII wireframe per screen, a component map
  (`UI-nn` → design-system component + props + tokens), every state,
  interactions, copy with i18n keys in all locales, accessibility, new
  components (if any, with why);
- writes `ui-prototype.html`: one static file with the project's real token
  values and a state switcher, to open in a browser and approve. Comment by
  id ("UI-07 should be a drawer"); the next round logs and applies it.

Developer builds to `ui-design.md`; Review checks the diff against it; Visual
compares screenshots with the designs or the prototype.

## Files

| Path | What |
|------|------|
| `commands/feature.md` | The orchestrator (`/feature`) |
| `agents/feat-ba.md` | Requirement → behaviour rows, data coverage, gaps |
| `agents/feat-designer.md` | Behaviour → UI design + prototype |
| `agents/feat-tech-lead.md` | SETUP, PLAN, REVIEW (runs checks), VISUAL |
| `agents/feat-developer.md` | Implements within the plan's file budget |
| `agents/feat-qa.md` | TEST: runs every test layer, starts the app for e2e, flaky / pre-existing triage, AC coverage; MOCK: preview data + test steps |
| `skills/mock-data/` | Preview fake data in the running app, one-step revert |
| `skills/pr-review/` | Line-anchored PR comments using the project's rules |
| `skills/ui-craft/` | Design bar: modes, UX rules with numbers, motion, anti-patterns, audit P0–P3. Also usable alone ("audit this page") |
| `skills/node-backend/` | Node + TS backend bar: boundary validation, authz/tenant scoping, errors, transactions, migrations, tests |
| `skills/frontend-app/` | FE code bar for Vue/React/Svelte/Angular: components, state, fetching, forms, i18n, a11y |
| `skills/api-design/` | REST/OpenAPI contract rules: naming, status codes, errors, pagination, idempotency |
| `skills/testing/` | Failing-first tests, fixtures, mocking at boundaries, flaky tests, Playwright, QA steps |
| `skills/security-check/` | Security review: authz/tenant scoping, injection, XSS, CSRF, SSRF, secrets, personal data |
| `skills/root-cause-fix/` | Bug fix from root cause with repro and proof (use alone: "fix this bug") |
| `standards.md` | Engineering bar every agent applies; project rules win |
| `templates/feature-profile.md` | What a project profile holds |

## Optional upstream skills

The kit works without them. Installed, `ui-craft` uses them as extra input
(the kit's rules stay the bar). Review a third-party skill before installing:
it runs with your permissions.

| Skill | Adds | Install |
|-------|------|---------|
| [anthropics/skills · frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (Apache-2.0) | Distinctive direction for greenfield / landing pages | `/plugin marketplace add anthropics/skills` |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT) | Searchable palettes, font pairs, styles per product type (Python) | `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill` then `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill` |
| [impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0) | Deterministic anti-pattern scan `npx impeccable detect <dir>`, polish commands | `/plugin marketplace add pbakaus/impeccable` |
| [vercel web-design-guidelines](https://github.com/vercel-labs/agent-skills) (MIT) | 100+ rule audit of UI code | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT) | Animation craft and review | `/plugin marketplace add emilkowalski/skills` |

### Ticket folder

| File | Holds |
|------|-------|
| `requirement.md`, images | Your input |
| `analysis.md` | Behaviour `B-`, gaps `G-`, decisions `D-` |
| `ui-design.md`, `ui-prototype.html` | Screens `S-`, elements `UI-`, design gaps `UG-` |
| `plan.md` | `approved:`, AC ids, file budget |
| `api-contract.md` | What the backend must ship |
| `progress.md` · `review.md` | Status N/M · review rounds, visual, open issues |
| `test-report.md` · `screenshots/` | Test results per layer and per AC · screens per state |
| `mock/`, `qa.md` | From `MOCK` |

A new session resumes from these files.
