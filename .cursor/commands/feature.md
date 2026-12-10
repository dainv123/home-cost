---
description: Feature pipeline — analyze → design → plan → implement → review → test. Grok Build / Cursor port of the Claude /feature kit.
argument-hint: <ticket folder | requirement.md> [<scope>|FULL] [RUN|UPDATE|SETUP|ANALYZE|DESIGN|PLAN|IMPLEMENT|REVIEW|FIX|TEST [FULL]|VISUAL|MOCK [APPLY]]
---

# Grok Build adapter (read this first)

This command is the Claude `/feature` kit running in **Cursor / Grok Build**. Claude agent types are not registered here.

**Spawn subagents** with the Task tool, `subagent_type: generalPurpose`, `model: inherit`. First lines of the prompt must be:

```
Read and follow exactly: /agent/repos/home-cost/.cursor/agents/<feat-ba|feat-designer|feat-tech-lead|feat-developer|feat-qa>.md
MODE: … — LANG: vi
PROFILE: <absolute path to .cursor/feature-profile.md>
```

Do not paste source files into the subagent prompt; it reads the disk.

**Ask the user** with the `AskQuestion` tool (not AskUserQuestion).

**Skills** live under `/agent/repos/home-cost/.cursor/skills/<name>/SKILL.md`. Agents already point at those absolute paths.

**Never commit or push** from this workflow unless the user explicitly asks.

If `.cursor/feature-profile.md` is missing, run SETUP and stop.

---

Run the feature workflow for: $ARGUMENTS

- **Ticket folder**: the folder given, or the folder of the `.md` file given. None given (and step is not `SETUP`) → ask for it.
- **Kit folder for this ticket** (`<folder>` below): the ticket folder, or `<ticket folder>/<name>` when profile § Tickets says `Kit output: subfolder <name>`. Inputs stay in the ticket folder; agents read them there.
- **Foreign files**: before the first write, if `<folder>` holds an `analysis.md`, `plan.md`, `progress.md` or `review.md` whose first line is not `<!-- feature-kit -->`, another workflow owns it → stop and ask: write the kit files to a subfolder (and record `Kit output: subfolder <name>` in the profile), or abort. Never overwrite or append to them.
- **Profile**: `<project root>/.cursor/feature-profile.md (fallback: .claude/feature-profile.md)` (project root = the working directory). Pass its absolute path to every subagent as `PROFILE: <path>`.
- **Scope**: a scope name from profile § Parts, or `FULL` (all parts, in the profile's FULL order). Default: the profile's default scope.
- **Step**: `RUN` (default) | `UPDATE` | one single step.
- Kit folder: `/agent/repos/home-cost/.cursor/feature-kit`. Agents: `feat-ba`, `feat-designer`, `feat-tech-lead`, `feat-developer`, `feat-qa`.
- **Language**: append `— LANG: <the user's language>` to every subagent mode line below; agents report and ask in it.

Main session orchestrates and writes the ticket docs that read-only agents return: the profile (SETUP), `analysis.md` (BA), `plan.md` with its `approved:` header and `api-contract.md` (Tech Lead PLAN), `review.md` (Tech Lead REVIEW and VISUAL). All heavy reading happens inside subagents.

## Ticket folder

| File | Written by | Holds |
|------|------------|-------|
| `requirement.md` (any name the profile gives), design images, notes, contracts | User | Input |
| `analysis.md` | Main, from BA | Behavior (`B-`), Data, Gaps (`G-`), **Decisions** (`D-`: ANSWERED / ASSUMED / DELEGATED) |
| `ui-design.md`, `ui-prototype.html` | Designer | Screens (`S-`), elements (`UI-`), states, copy, gaps (`UG-`); header `approved:` |
| `plan.md` | Main, from Tech Lead | Header `approved: pending \| user \| auto \| delegated`, the locked spec, any `## Delta` |
| `api-contract.md` | Main, from Tech Lead; Developer fills stub log and status | What BE must ship |
| `progress.md` | Developer | Status N/M |
| `review.md` | Main, from Tech Lead | `## Round <n>`, `## Visual`, `## Open issues` |
| `test-report.md`, `screenshots/` | QA (TEST) | Per-layer results, failures (new / flaky / pre-existing), AC coverage, skipped layers; screens for VISUAL |
| `mock/`, `qa.md` | QA (MOCK) | Preview mock and traced test steps |

One writer per file. Ids are stable and never renumbered. Main writes the `approved:` line of `ui-design.md`; Designer writes the rest.

## RUN

0. **PROFILE** — no profile file → run `SETUP` (below) and stop; the workflow needs a confirmed profile. Never invent one silently.
1. **ANALYZE** — spawn `feat-ba`: `MODE: ANALYZE — <folder> — SCOPE: <scope> — PROFILE: <path>`. Write its output to `analysis.md`.
   - `BLOCKED` → stop, say what is missing. `GAPS` → **Ask**, then continue. `READY` → continue.
2. **DESIGN** — only when `analysis.md` says `Has UI: yes` and its Behavior is not copy/style-only. `ui-design.md` already approved and nothing changed → skip. Spawn `feat-designer`: `MODE: DESIGN — <folder> — SCOPE: <scope> — PROFILE: <path>`.
   - `UG` gaps → **Ask** (write answers as `D-` rows in `analysis.md`, citing the `UG` id), then `MODE: REDESIGN`.
   - **Approval:**
     - `Source: designs complete` and no `New components` → set `approved: auto`, continue.
     - The user delegated in this session → `approved: delegated — "<their words>" (<date>)`, continue.
     - Otherwise **stop**: show the screen list, new components and the path of `ui-prototype.html` (tell the user to open it in a browser), and ask: approve, or give feedback. Feedback (free text, or comments citing `S-`/`UI-` ids) → append it to **Feedback log** in `ui-design.md` and spawn `MODE: REDESIGN`; repeat until approved, then set `approved: user`.
3. **PLAN** — `plan.md` already exists → ask first: `UPDATE` (plan the delta) or replan (rename old files to `plan.v<n>.md`, `api-contract.v<n>.md`). Never overwrite silently. Spawn `feat-tech-lead`: `MODE: PLAN — <folder> — SCOPE: <scope> — PROFILE: <path>`.
   - `open_questions` → **Ask**, re-run PLAN.
   - Write YAML + execution plan to `plan.md` under `approved: pending`, the contract to `api-contract.md`.
   - **Approval:** an ASSUMED/DELEGATED decision or `level: large` → stop for approval (`approved: user`), unless the user delegated (`approved: delegated — "<words>" (<date>)`). `large` is never `auto`. Otherwise `approved: auto`.
4. **IMPLEMENT** — spawn `feat-developer`: `IMPLEMENT — <folder> — SCOPE: <scope> — PROFILE: <path>`. `BLOCKED` → stop and ask.
5. **REVIEW** — spawn a fresh `feat-tech-lead`: `MODE: REVIEW — <folder> — SCOPE: <scope> — PROFILE: <path> — ROUND <n>`. Write findings + verdict to `review.md` under `## Round <n>`.
   - `PASS` → step 5b.
   - `FIX` → compare each item with **Decisions** in `analysis.md` and the approved `ui-design.md`; an item undoing one → stop and ask. Else spawn `feat-developer`: `FIX — … — ROUND <n>`, then REVIEW `ROUND <n+1>`.
   - At most **2 FIX rounds**; a round-3 FIX goes to `## Open issues`, then step 7.
   - `BLOCKED` → stop and ask.
5b. **TEST** — spawn `feat-qa`: `TEST — <folder> — SCOPE: <scope> — PROFILE: <path> — ROUND <n>` (add `— SCREENSHOTS` when the feature has UI). It runs every test layer the profile lists (unit, integration, e2e, a11y, … whatever exists) and writes `test-report.md`.
   - `GREEN` → step 6.
   - `RED` → spawn `feat-developer`: `FIX — … — TEST ROUND <n>`, then REVIEW (next round number) and TEST `ROUND <n+1>`. At most **2 test-fix rounds**; still RED → copy the failures under `## Open issues`, step 7.
   - `PARTIAL` → step 6; the report lists the skipped layers and uncovered ACs.
   - Pre-existing failures never start a FIX round; they go in the report.
6. **VISUAL** (when the feature has UI) — use `<ticket>/screenshots/` from TEST when present; otherwise screenshot the changed screens with the `run` skill (use the `mock-data` skill when BE data is missing; revert it after), save them in the scratchpad, spawn `feat-tech-lead`: `MODE: VISUAL — … ` with the paths. Write under `## Visual`; copy `DIFF` items to `## Open issues`, never a FIX round. Cannot run the app or log in → `VISUAL skipped: <reason>`.
7. **Report** — at most 10 lines: verdict, Status N/M, TEST verdict with one line per layer (and skipped layers), **Needs user confirmation:** every ASSUMED/DELEGATED `D-` id, Open issues, VISUAL result, Developer's Retro, what was not verified.

### Ask

AskQuestion, in the user's language, one question per gap, at most 4 per call:
- Options are the agent's, recommended first, labelled `(Recommended · temporary)` when `reversible: yes` (picking it records **ASSUMED**) or `(Recommended)` when `reversible: no`. Put the gap id and the AC/screen it touches in the question.
- Any other option or typed answer records **ANSWERED**. `reversible: no` has no temporary label; every answer is ANSWERED.
- The user delegated instead of answering → recommended option, **DELEGATED**.
- Never write a `D-` row without an answer or a delegation.

Delegation: the user says in this session, in any language, that you may decide ("làm hết", "tự quyết", "work all now", "go ahead without asking"). Quote their exact words wherever you record `delegated`.

## SETUP

Spawn `feat-tech-lead`: `MODE: SETUP — <project root> — PROFILE: <path>`. Write its output to `.cursor/feature-profile.md`. Show the user every `??` line and ask them to fix or confirm; stop. Re-running SETUP with a profile present → ask before overwriting.

## UPDATE

The user changed a decision, the requirement, or the design. Spawn `feat-ba` `MODE: UPDATE`; rewrite `analysis.md`. `GAPS`/`BLOCKED` as in step 1. Empty Delta → `no change`, stop. If the Delta touches UI behaviour, run `feat-designer` `MODE: REDESIGN` and the design approval of step 2. Then `feat-tech-lead` `MODE: PLAN — … — DELTA`; append as `## Delta <date>` in `plan.md` with its own `approved:` line (step 3 rule). Then steps 4–7 with `— DELTA` on every Developer and Tech Lead mode line.

## Single step

`ANALYZE`, `DESIGN`, `PLAN`, `IMPLEMENT`, `REVIEW`, `FIX`, `TEST`, `VISUAL` run that step as in RUN and stop (`DESIGN` includes its approval stop; add `PROTOTYPE` / `NO PROTOTYPE` to the mode line when the user passed it). `FIX` uses the latest `## Round <n>`. `TEST FULL` runs every layer regardless of its `when` rule; `TEST` works without a plan too (then no AC coverage table).

`MOCK` runs only when asked: spawn `feat-qa`: `MOCK — <folder> — SCOPE: <scope> — PROFILE: <path>` (`— APPLY` when passed). Relay the scenarios, `unverified` steps and, for APPLY, the revert lines; remind that REVIEW fails until an APPLY is reverted.

## Rules

- `trivial` and `small` are not special-cased in main: Tech Lead sizes the plan; Developer and REVIEW still run.
- Never paste file contents, the AC, the plan or a diff into a subagent prompt; it reads them.
- Do not re-summarize subagent reports; relay verdicts and the next action. Do not read source in main to verify an agent.
- State lives in the ticket docs, never in chat: a new session resumes from `ui-design.md` / `plan.md` (`approved:`), `progress.md`, `review.md` (last round), `test-report.md` (last round).
- Every ticket doc main writes starts with the line `<!-- feature-kit -->`.
- Never commit or push.

## Fallback (agent type not registered)

Spawn Task `generalPurpose` with `Read /agent/repos/home-cost/.cursor/agents/<agent>.md and follow it.` plus the same mode line. Cursor does not register Claude `feat-*` agent types.
