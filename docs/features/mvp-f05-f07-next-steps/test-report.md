<!-- feature-kit -->
# Test report — mvp-f05-f07-next-steps

**Date:** 2026-12-10 (Asia/Saigon)

| Layer | Result |
|-------|--------|
| unit (`vitest run`) | PASS — 21 tests |
| typecheck (`tsc --noEmit`) | PASS |
| build (`vite build`) | PASS |

## AC coverage

| AC | Coverage |
|----|----------|
| B-01 legal CTA | copy + FlagNotice `cta` (manual UI) |
| B-03 next-step ≥3 | NextStepChoices 4 options |
| B-04 cash buffer | `cashBufferHint` unit tests |
| B-05 legal money | existing estimate.test |
