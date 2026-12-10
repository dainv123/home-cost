<!-- feature-kit -->
# Plan — mvp-f05-f07-next-steps

**approved:** delegated — "hoàn thành tất cả + tự suggest khi stuck" (2026-12-10)

## Steps

1. Add `cashBufferHint(p25, p75)` in `lib/estimate.ts` (+ unit tests).
2. Extend `FlagNotice` with optional CTA emphasis for legal/structure.
3. Add `NextStepChoices` on ResultPage (≥3 options, acknowledgment).
4. Show cash buffer under EstimateRange with assumption label.
5. Copy in `vi.ts`; typecheck + tests.
6. Commit, push, open PR.

## Files

- `src/engine/estimate.ts`
- `src/engine/estimate.test.ts`
- `src/copy/vi.ts`
- `src/components/FlagNotice.tsx`
- `src/components/NextStepChoices.tsx` (new)
- `src/components/CashBufferHint.tsx` (new)
- `src/screens/ResultPage.tsx`
- `src/styles/app.css` (minimal styles)
