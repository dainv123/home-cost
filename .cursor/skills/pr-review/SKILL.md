---
name: pr-review
description: Review a PR or branch against its target in any project ("review PR feature/x => main", "review branch X", "review MR") and hand back short, line-anchored comments the user can paste. Uses the project's own rules (feature profile § Rules to read, AGENTS.md, CLAUDE.md) plus the kit's engineering bar.
---

# PR review

The user pastes the comments into the PR. Every finding points at exact code and reads in one pass. A summary without code locations is useless.

## Rules to apply

1. The project's rules: `.cursor/feature-profile.md` (or `.claude/feature-profile.md`) § Rules to read when present, else `AGENTS.md` / `CLAUDE.md` / `CONTRIBUTING.md` in the repo. When a project rule and the kit disagree, the project wins.
2. `/agent/repos/home-cost/.cursor/feature-kit/standards.md`.

## Steps

1. **Find the repo** that holds the branch (workspace may hold several git roots): `git branch -a | grep`, then `git fetch origin <branch> <target>`.
2. **Read the PR description and the ticket AC** (ask, or the ticket folder) so you know what the change must do.
3. **Diff the branch**, not the local checkout: `git diff origin/<target>...origin/<branch>`; `git show origin/<branch>:<file>` for full files.
4. **Read connected code**: for each changed function, its callers and the helpers it now calls. Does an existing helper now get input it was never written for? Bugs hide there.
5. **Walk the checklist** below over the diff.
6. **Tests**: would the test fail if the bug existed? If a fixture lacks the field, say exactly what to add.
7. **Line numbers from the branch**: `git show origin/<branch>:<file> | grep -n '<snippet>'`.

## Checklist

1. **Correctness** (blocking): meets the AC; null ids, other roles, empty lists, new vs saved data; async and error handling; no data loss or exposure; security (no user data as raw HTML, no personal data in logs/URLs/errors). Performance and accessibility → question / nit.
2. **Tests**: a non-trivial change has a test that fails without it.
3. **Scope**: smallest diff for the AC; no feature, option or abstraction nobody asked for; reuse before new; no bulk file moves in a feature PR.
4. **Structure**: code in the file/layer that owns it per the project rules; dependency direction; no hardcoded keys, numbers, colours or text; design-system component before a raw control. Mostly nit; blocking when a shared component's behaviour breaks for existing callers, or a new import cycle appears.
5. **Naming and readability**: names carry meaning, comments only state a why.

## Labels

| Label | Meaning | Merge? |
|-------|---------|--------|
| **blocking** | Bug, data loss, security, breaking shared code | Must fix |
| **question** | Reviewer unsure, author confirms | Reply before merge |
| **nit** | Small, author decides | Optional |
| **optional** | Suggestion or praise, with why | — |

Unsure → **question**, never a claim you did not trace in code.

## Output (reply in the user's language; PR comments in English)

```
**Verdict:** Approve | Request changes | Comment, plus one line why.
Line numbers are on <branch>.

**`<file>` L<n>** (blocking | question | nit | optional)
> <1–3 sentences: what breaks, a concrete example (before → after), what to do.>
```

Blocking first; skip empty sections. End with one line: what you did not verify (tests, typecheck, UI, other repo).

## Do not

Post to the PR or approve it yourself; write long "Where/Why/Should" reviews; review the local checkout instead of the branch; run a command that fixes or formats the whole repo.
