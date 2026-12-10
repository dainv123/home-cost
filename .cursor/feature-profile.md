<!-- feature-kit -->
# Feature profile — home-cost

Public browser page: FTHB HN/HCM pre-purchase repair range. This git root is the app.

## Parts

| scope | git root | stack | source dirs |
|-------|----------|-------|-------------|
| FE | `.` | Vite 6 + React 19 + TypeScript | `src/` |

- Default scope: FE
- FULL order: FE
- Project root is a git root: yes
- App cwd for checks: `.`

## Tickets

- Folder: `docs/features/<TICKET>/`
- Input file: `requirement.md`
- Kit output: same folder

## Rules to read

- `.cursor/feature-kit/standards.md`
- `.cursor/skills/frontend-app/SKILL.md`
- `.cursor/skills/ui-craft/SKILL.md`

## Checks

| scope | check | cwd | command | blocks on |
|-------|-------|-----|---------|-----------|
| FE | types | . | `npx tsc --noEmit` | red |
| FE | test | . | `npx vitest run` | red |
| FE | build | . | `npx vite build --outDir $TMPDIR/feat-build` | red |

- Never run: whole-repo format-fix; deploys from subagents
- Format a file you write: keep existing style

## Tests

- FE: `src/**/*.test.ts` (engine + copy contracts)
- Layers: unit (vitest), build (vite)

## UI

- Tokens: `src/styles/tokens.css`
- i18n: `src/copy/vi.ts` (vi only)
- Run: `npm run dev` → http://127.0.0.1:5173

## API

- None. Client-side estimate.

## Backend

- None.

## Data & privacy

- No email, SĐT, CCCD, địa chỉ căn, tên. No photos.
- Share URL encodes answers only.
- Items 24–25 never become money.

## Git

- `/feature` subagents never commit or push.
