# UI audit

Use on a design (`ui-design.md`, prototype), screenshots, or UI code. Every finding: `P<n> | where (screen/UI id or file:line) | what is wrong | fix`. At most 15, highest first, then `+N more`.

| Level | Meaning | Examples |
|-------|---------|----------|
| **P0** | Blocks a user or loses data | No keyboard path, focus trap missing in dialog, unlabeled input, destructive action without confirm/undo, contrast < 3:1 on text, work lost on error |
| **P1** | Breaks the spec or the product's system | Missing state (empty/loading/error/no permission), raw control instead of design-system component, hex/px instead of token, text not in i18n, new pattern for an existing job, target < 24px |
| **P2** | Hurts clarity or feel | Weak hierarchy, two primary actions, vague labels ("OK"), error without a fix, motion too slow / on every element, layout shift |
| **P3** | Polish | Alignment off by a pixel, inconsistent spacing step, truncation without tooltip, numbers not tabular |

## Pass order

1. Job: can the user do the main task in the fewest steps? Is the primary action obvious within 3 seconds?
2. States: every state from the behaviour list is present and sensible.
3. Accessibility and interaction (`ux-rules.md`).
4. System fit: components, tokens, copy terms, i18n, neighbor consistency.
5. Visual: hierarchy, spacing rhythm, alignment, type scale, colour roles.
6. Motion and performance.
7. Anti-patterns (`anti-patterns.md`).

Verdict: `SHIP` (no P0/P1), `FIX` (any P0/P1), with a one-line summary of the strongest and weakest part.
