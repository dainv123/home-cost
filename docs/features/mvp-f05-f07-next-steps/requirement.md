<!-- feature-kit -->
# MVP close gaps — F05 legal CTA, F06 next steps, F07 cash buffer

Source backlog: store `docs/fthb-feature-backlog-mvp.md` MUST F01–F05 + SHOULD F06–F07.

## Already on main (verify, do not rebuild)

- **F01** Checklist with progress, severity, no PII photo/phone
- **F02** p25–p75 range + disclaimer
- **F03** Share copy + edit checklist + no PII in URL
- **F04** Explain panel (drivers, materials, citation)

## Build now

### F05 — Legal CTA trước đặt cọc
When `result.flags.legal` (or structural), show an explicit CTA line: check legal/planning **before đặt cọc**. Legal items stay money-free (existing engine). Do not look like selling legal advice.

### F06 — Next-step self-select
On result screen, offer ≥3 choices (e.g. negotiate / delay deposit / walk away). User picks one; show acknowledgment. No “you should buy/not buy”. Optional local-only note for research metrics.

### F07 — Cash buffer hint
Beside/under the repair range, show a **separate** near-term cash buffer hint derived from the mid estimate with a clear assumption label (not full VN cash-to-close).

## Out of scope

F08–F15 DO NOT / COULD from backlog. Paywall. Photo upload. Accounts.

## Decisions (delegated by founder: hoàn thành / tự suggest khi stuck)

- D-01: Buffer rule = 15% of mid (p25+p75)/2, shown as triệu range ±20% of that buffer — labeled assumption.
- D-02: Next-step choices are UI-only (React state); no backend analytics.
- D-03: Legal CTA is copy + emphasis inside FlagNotice, not an external URL (no vendor).
