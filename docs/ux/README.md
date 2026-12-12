# Phase 2 — UX Architecture

**Status:** Spec only — **no implementation** until Phase 3 go-ahead  
**Date:** 2026-12-12 (Asia/Saigon)  
**Basis:** `docs/research/*` (desk research ≠ interviews)  
**Vertical slice:** **Bắt đầu → Thông tin căn → Kiểm tra nhanh → Kết quả → Sao chép link**  
**Product language:** Fully Vietnamese buyer-facing UI (`lang="vi"`). Analyst / research wording stays in `docs/` only.

## Documents

| File | Covers deliverables |
|---|---|
| [01-persona-jtbd-journey.md](./01-persona-jtbd-journey.md) | 1–3 Primary segment, JTBD, user journey |
| [02-ia-flows.md](./02-ia-flows.md) | 4–5 Information architecture, main flows |
| [03-screens-wireframes.md](./03-screens-wireframes.md) | 6–8 Screen inventory, wireframe + interaction specs |
| [04-cost-share-negotiation.md](./04-cost-share-negotiation.md) | 9–10 Cost presentation; sharing & negotiation |
| [05-states-analytics.md](./05-states-analytics.md) | 11–12 Empty/loading/error/edge; analytics → 2-week metrics |

## Locked product decisions (Phase 2)

| Decision | From research | Label |
|---|---|---|
| Entry path = **Option C** (quick triage → early range → optional deepen) | H4, time-to-value | **Decision** (Assumption that C beats A/B on completion) |
| No mandatory registration before value | CheckNha pattern + validation need | **Decision** |
| No photo-AI intake in MVP | Option B deferred | **Decision** |
| No multi-house compare UI | H5 defer | **Decision** |
| No auto “Proceed / Negotiate / Walk” verdict | Misleading confidence | **Decision** |
| Legal = thin red-flag reminders only, not legal product | Market research | **Decision** |
| Numbers = **low–high range** + assumptions; never “báo giá thợ” | H3 | **Decision** |

## Explicitly out of slice

Thợ marketplace · paywall · account · photo AI · desktop-first chrome · rich compare · full pháp lý workflow · chatbot coach.

## Gate

- **Merge this PR** = approve UX architecture for Phase 3 planning.  
- **Phase 3** starts only when user says go (implement approved specs only).
