---
name: root-cause-fix
description: Fix a bug at its root cause in any project — reproduce, trace the data and call chain, find the first wrong value, fix once in the owning code, prove it with a failing-first test, and check every caller. Use for bug reports, errors, wrong data on screen, regressions, failing tests ("fix this bug", "why does X show Y", "bugfix", "sửa lỗi", stack traces).
---

# Root-cause fix

Goal: the smallest change that removes the cause, not the symptom, with proof.

## Steps

1. **State the bug precisely**: expected vs actual, where (screen/endpoint), for which data/role. Missing info → ask once, with what you need.
2. **Reproduce** before changing anything: a failing test, a request, or exact UI steps traced from code. Cannot reproduce → say so and list what you checked; do not guess-fix.
3. **Trace backwards** from the wrong output: UI → state → API response → backend handler → query/data. Find the **first** place the value becomes wrong. Read the code, log or inspect actual values; do not stop at the first suspicious line.
4. **Explain the cause** in one or two sentences, with file:line. If you cannot explain why it happens, you have not found it.
5. **Find every caller** of the code you will change (`grep` the function, component, endpoint). Decide: fix once in the shared owner, never patch each call site.
6. **Fix** with the smallest diff in the owning layer. No drive-by refactor. Keep error handling and validation of code you move.
7. **Prove it**: the reproduction test now passes and fails without the fix; related tests and the project's checks are green. Add the test at the cheapest level (`testing` skill).
8. **Look for siblings**: the same mistake elsewhere (same pattern grep). Report them; fix only if the user asks or they are the same root cause.

## Red flags (you are fixing a symptom)

- Adding `?.`, `?? []`, a try/catch or a default to silence an error whose source you have not explained.
- A special case for one id, role or tenant.
- Changing a test's expectation to match wrong output.
- Fixing in the FE what the backend sends wrong (or the reverse) without saying which side owns it.

## Report

Cause (file:line), fix (files), proof (test name, fails before / passes after), callers checked, siblings found, what was not verified (browser, other roles, production data).
