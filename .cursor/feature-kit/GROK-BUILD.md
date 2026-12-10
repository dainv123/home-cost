# `/feature` on Grok Build / Cursor

Port of the Claude Code feature kit. Commands, agents, and skills live under this workspace’s `.cursor/`.

## Paths

| Role | Path |
|------|------|
| Slash command | `.cursor/commands/feature.md` |
| Subagent prompts | `.cursor/agents/feat-*.md` |
| Skills | `.cursor/skills/<name>/SKILL.md` |
| Standards + profile template | `.cursor/feature-kit/` |
| Project profile (after SETUP) | `.cursor/feature-profile.md` |

Claude’s `~/.claude` layout is not used. `feat-*` agent *types* are not registered in Cursor; the command spawns `Task` → `generalPurpose` and tells the subagent to read the matching `feat-*.md`.

## First use

1. Open this workspace in Grok Build / Cursor.
2. Run `/feature SETUP`. Confirm every `??` line in `.cursor/feature-profile.md`.
3. Put `requirement.md` in a ticket folder (default: `docs/features/<TICKET>/` unless SETUP recorded another pattern).
4. Run `/feature docs/features/<TICKET>/` (or `/feature path/to/requirement.md`).

Do not put a new product (e.g. the VN repair estimator) into an unrelated app repo. SETUP a **new** project folder, then point `/feature` at that folder.

The kit never commits or pushes unless you say so.

## Language

The orchestrator appends `LANG:` from the user’s messages. Vietnamese chat → agents report in Vietnamese.
