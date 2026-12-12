# Product hypotheses & validation plan

**Phase:** 1 — Product Discovery only  
**Date:** 2026-12-12 (Asia/Saigon)  
**Status:** Hypotheses to test — **not** product requirements.

## Concept under test (Recommended idea — challengeable)

**Post-viewing / pre-deposit repair-cost range + negotiate-or-walk helper** for second-hand buyers in **Hà Nội / TP.HCM**.

### Riskiest assumption (one sentence)

Người mua sẽ **dùng và hoàn thành** tool trước đặt cọc, và **chia sẻ / hành động** theo kết quả (đàm phán, hoãn, so báo giá thợ)—không chỉ khen—thay vì chỉ hỏi thợ hoặc môi giới miễn phí.

---

## Legend

| Tag | Meaning |
|---|---|
| Evidence | Cited desk finding |
| Assumption | Unproven inference |
| Unknown | No adequate source |
| Decision | Product choice — **none locked for UI until Phase 2 after user go-ahead** |

Desk research ≠ interviews. Do not claim primary research completed.

---

## H1 — Buyers need a structured property inspection checklist

| | |
|---|---|
| Supporting evidence | Many VN guides publish detailed checklists before cọc (Happyland, ReviewNhàSàiGòn, Mai Lê, HN thổ cư lists). |
| Contradicting evidence | Free checklists already exist; need may be for *priced + actionable* output, not another list. Legal checklists often prioritized over repair lists. |
| Behavior that validates | Users complete ≥80% of items without being paid; return for house #2. |
| Invalidates | Bounce after seeing checklist length; users say Notes/PDF enough. |
| Product implication | Keep checklist short, severity-focused; defer long cosmetic lists. |
| Status | **Partially supported as content demand; software need Unvalidated** |

## H2 — Buyers want repair-cost estimates before placing a deposit

| | |
|---|---|
| Supporting evidence | Negotiation guides tell buyers to convert defects to triệu ranges (Meeyland, Thiên Khôi). Mai Lê: estimate sửa + fees before cọc. Cost-shock stories (Kinh tế & Đô thị) show underestimation hurts. |
| Contradicting evidence | Shock stories are often *during renovation after commitment*, not proven pre-cọc software demand. Legal risk may dominate deposit hesitation. |
| Validates | Users generate a range and use it before depositing (self-report with specifics) or postpone deposit citing repair budget. |
| Invalidates | Completers never look at money; only ask legal questions; or always wait for thợ before caring about numbers. |
| Implication | Show money early (Option C). Separate legal flags from repair math. |
| Status | **Desire for *numbers* plausible; desire for *our* estimate Unvalidated** |

## H3 — Buyers trust a software-generated cost estimate enough to use it in negotiations

| | |
|---|---|
| Supporting evidence | Advice recommends concrete cost language in talks. |
| Contradicting evidence | Contractors emphasize on-site khảo sát; CheckNha positions AI as *check after quote*, not replace quote. No VN review corpus found proving sellers accept app ranges. |
| Validates | ≥10 users report using the result in a specific negotiation utterance/action; or ≥15 compare to real thợ quotes and continue using the tool. |
| Invalidates | Users refuse to share with MG/seller; say number is “ảo”; prefer only thợ PDF. |
| Implication | Label low–high, assumptions, confidence; never “báo giá thi công.” Offer “so với báo giá thợ” path. |
| Status | **High risk / Unvalidated — critical for WTP and share** |

## H4 — Buyers will spend time completing a checklist after viewing

| | |
|---|---|
| Supporting evidence | Guides recommend thorough multi-visit inspection (effort exists offline). |
| Contradicting evidence | Post-viewing fatigue + broker urgency (**Assumption**). Long forms conflict with time-to-value principle. |
| Validates | Week 1: **80** sessions with ≥80% items completed after real FB reach. |
| Invalidates | Kill: **&lt;20** completes after sufficient group-post reach; or completes only from team/friends. |
| Implication | Prefer Quick assessment (Option C) or ≤10–15 items; allow skip/NA; no registration. |
| Status | **Unvalidated — part of riskiest assumption** |

## H5 — Buyers want to save and compare inspection results across properties

| | |
|---|---|
| Supporting evidence | HN content: compare ≥3 homes before deciding. |
| Contradicting evidence | None strong; but may be solved by memory/Zalo. |
| Validates | ≥N users open a second assessment or compare view (define N in Phase 2 analytics). |
| Invalidates | Zero return / second-house usage in validation window. |
| Implication | **Defer** rich compare UI until share + complete metrics pass; keep share links that can reopen one result. |
| Status | **Plausible / Defer for MVP thinness** |

## H6 — Buyers will share results with contractors, brokers, or family

| | |
|---|---|
| Supporting evidence | Family/MG involvement is standard in VN buying narratives (**Assumption** intensity). Share is required for negotiation use. |
| Contradicting evidence | Privacy; embarrassment; distrust of link aesthetics. |
| Validates | Week 1: **40** copy/download/share actions. |
| Invalidates | High completion + **0** shares and **0** quote comparisons (kill). |
| Implication | One-tap copy link; readable result without login; optional “gửi thợ” checklist export later. |
| Status | **Unvalidated — core Week 1 metric** |

---

## Flow options (effort / accuracy / trust / completion) — no UI yet

| Option | Effort | Accuracy potential | Trust | Completion risk | Phase 1 lean |
|---|---|---|---|---|---|
| A. Checklist first | High | Med | Med if sourced | High risk | Only if ≤10–15 critical items |
| B. Photo first | Med | Unknown (AI) | Lower until proven | Med | **Defer** — expands scope, privacy Unknown |
| C. Quick assessment → rough range → deepen | Low→Med | Lower then higher | Honest uncertainty helps | Lower risk | **Preferred to validate first** |

**Assumption→Recommendation:** Default validation MVP should optimize **completion + share**, not max accuracy. Accuracy is earned by quote-compare loop (Week 2).

---

## 2-week behavioral validation (authoritative for this phase)

### Week 1 — Acquisition & activation

- Channels: 3–5 Facebook groups mua bán nhà HN/HCM; first-home groups; cold outreach from “sửa nhà trước mua” posts. **Do not** ask vanity “would you use this?”
- Asset: landing + short assessment + money range + CTA copy/share.
- Targets: **80** completed checklists (≥80% items); **40** result copies/downloads/shares.

### Week 2 — Behavioral depth

- Track return edits; second property; users who **themselves** send thợ quotes/photos with numbers.
- Targets: **≥15** compare estimate vs real contractor quotation; **≥10** report specific negotiate / deposit / postpone action using the result (detail required, not NPS).

### Pass

- (≥40 shares/copies **AND** ≥10 specific negotiate/postpone actions)  
  **OR** ≥15 contractor-quote comparisons.

### Kill

- &lt;20 completed checklists after sufficient group-post reach; **or**
- High completion but **0** shares and **0** quote comparisons; **or**
- Consistent evidence that asking a contractor for ~30 minutes is easier and good enough.

---

## Feature → hypothesis → metric (MVP gating)

Only features that serve validation belong in a future build. **No implementation in Phase 1.**

| Candidate feature | Hypothesis | Metric | MVP? |
|---|---|---|---|
| Short severity assessment + range | H2, H4 | Completes | Yes (when Phase 3 approved) |
| Copy/share result link | H6, H3 | Shares | Yes |
| Assumptions + “not a thợ quote” | H3 | Trust / continue-to-share | Yes |
| Prompt to paste/compare thợ quote | H3 | Quote comparisons | Yes (Week 2) |
| Self-report negotiate/postpone note | Pass criteria | Actions | Yes (lightweight) |
| Legal red-flag reminders (non-advice) | Market evidence | Completes without false confidence | Thin yes |
| Multi-house compare UI | H5 | Return / compare | Defer |
| Photo AI inspection | Option B | — | Defer |
| Thợ marketplace | — | — | Do not build |
| Forced proceed/negotiate/walk AI verdict | — | Misleading confidence risk | **Do not** auto-decide; optional neutral next-step prompts only if Phase 2 justifies |

---

## Challenges to the original concept (keep visible)

1. **Legal may outrank repair** in the true “before cọc” decision.  
2. **Humans (thợ/bạn/MG) are the default estimator**—software must beat them on speed/structure/share, not on “more features.”  
3. **Trust in software numbers is unproven**—H3 can kill the product even if H2 interest exists.  
4. **Long checklist ≠ good UX**—completion is the bottleneck (H4).  
5. Desk research **cannot** greenlight build; only the 2-week behavioral test can.

---

## Phase gate

| Gate | Condition |
|---|---|
| Exit Phase 1 | These four research docs + `product-discovery.mdc` reviewed |
| Enter Phase 2 (UX Architecture) | **User explicitly says go** |
| Enter Phase 3 (UI/code) | Approved UX specs in `docs/ux/` |
| Remove/rebuild app | Separate PR; merge only after user confirms |

**Current decision:** Stop after Phase 1 docs + (separate) app-removal PR. No Phase 2/3 work.
