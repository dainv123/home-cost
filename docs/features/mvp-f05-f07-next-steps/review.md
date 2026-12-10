<!-- feature-kit -->
# Review — mvp-f05-f07-next-steps

## Round 1 (rushed) — superseded

Shipped surface only; no browser evidence; next-steps above explain.

## Round 2 — senior pass

**Verdict:** PASS with known external CI blocker

### Fixes in this round
- Reorder: flags → explain (F04) → next steps (F06)
- Legal flag tone `warn` + CTA “trước đặt cọc”
- F06 sessionStorage self-report (`home-cost:next-step`, id only)
- Remove `!important` from flag CTA CSS
- Checklist sticky chrome: scroll-margin top/bottom + padding so rows clear topbar/completer
- Completer CTA label reflects blocked vs ready
- Copy/contract unit tests (`src/copy/mvpCopy.test.ts`); vitest include `src/**/*.test.ts`
- Add `wrangler.toml` + wrangler pin for Workers Static Assets deploy parity

### Browser smoke (Playwright, share-URL path)
All A–E checks green — see `/opt/cursor/artifacts/mvp-smoke-report.json` and media shots.

### Open / external
- Cloudflare Workers Builds still fails in **0s** on GitHub checks (same as PR #4). Local `wrangler deploy --dry-run` OK. Needs dashboard log / token fix — not app compile.
