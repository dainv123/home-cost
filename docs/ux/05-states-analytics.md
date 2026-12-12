# 11–12. States · Analytics mapped to 2-week validation

## 11. Empty, loading, error, edge states

| State | Where | Behavior |
|---|---|---|
| Empty inspect | S2 first paint | Show first group; progress 0%; no fake skeleton of money |
| Loading estimate | S2→S3 | &lt;300ms local compute preferred; if slower, “Đang tính khoảng…” |
| Incomplete estimate | S3 | Banner “Độ tin cậy thấp — còn N hạng mục”; Share disabled until completer (**Decision**) |
| Completer OK | S3 | Share enabled |
| Clipboard denied | S3 | Fallback URL field |
| Broken share `q` | S0 | Warn + start new |
| Invalid area | S1 | Inline error |
| Quote compare empty | S4 | Disable So sánh until number &gt; 0 |
| Action detail missing | S5 | If Thương lượng/Hoãn: require detail |
| Offline | any | Banner; local compute still works if assets cached (**Assumption** SPA) |
| No JS | — | Out of scope |
| Returning user | S3 via `q` | Show result; CTA sửa checklist / assessment mới |
| Second house | Landing | New assessment (no compare UI) — H5 deferred; still track `assessment_start` count per device if possible |

### Edge: structural “Nặng”
- Inflate confidence downward; add pro-inspect callout; widen range or show “cần khảo sát — khoảng rất rộng”.

### Edge: all OK
- Still show small maintenance buffer range (**Assumption**) so Result isn’t empty; copy “không thấy hạng mục lớn trên checklist”.

---

## 12. Analytics event plan → validation metrics

Privacy: **no** name/phone/CCCD/exact address required. Prefer anonymous `client_id` in localStorage. Do not send free-text action details to third parties without review (**Assumption**: first-party only or omit text, store boolean + chip).

### Week 1 metrics

| Metric target | Event(s) | Definition |
|---|---|---|
| 80 completes (≥80% items) | `assessment_complete` | Fired once when completer threshold met and Result viewed |
| 40 shares/copies | `result_share_copy` | Successful clipboard **or** explicit “copy via fallback” click |

### Week 2 metrics

| Metric target | Event(s) | Definition |
|---|---|---|
| ≥15 quote compares | `quote_compare_submit` | User submits thợ total on S4 |
| ≥10 negotiate/postpone actions | `decision_action_submit` | chip ∈ {negotiate, postpone} **and** detail length ≥10 |

### Funnel events (diagnostics, not vanity)

| Event | Props (examples) | When |
|---|---|---|
| `landing_view` | utm/source | S0 |
| `landing_cta_click` | | Start |
| `context_submit` | city, houseType | S1 continue |
| `inspect_item_answer` | itemId, severity | each answer (sample/throttle OK) |
| `inspect_group_complete` | groupId | |
| `assessment_complete` | itemCount, pct, city | completer |
| `result_view` | confidence, low, high | S3 |
| `result_share_copy` | method | share |
| `quote_compare_submit` | quoteTotal, vsBand | S4 |
| `decision_action_submit` | action | S5 |
| `assessment_edit_reopen` | | back to inspect from result |
| `kill_signal_feedback` | optional | if we add “hỏi thợ là đủ” chip later — **defer** |

### Pass / Kill evaluation (ops, not only code)

Reuse `docs/research/product-hypotheses.md`:
- **Pass:** (≥40 shares AND ≥10 negotiate/postpone) OR ≥15 quote compares.  
- **Kill:** &lt;20 completes after sufficient FB reach; OR completes with 0 shares and 0 compares; OR qualitative “hỏi thợ 30 phút là đủ.”

### Implementation note for Phase 3
Wire events before polishing visuals. A beautiful UI without these events cannot run the 2-week test.

---

## Assumptions still open after Phase 2

1. Option C beats long checklist on completion.  
2. Disabling share until 80% does not kill activation.  
3. Recipients trust shared links enough to discuss.  
4. Number-only quote compare is acceptable vs file upload.  
5. Users will voluntarily log negotiate/postpone actions.

Mark these in QA; do not treat as evidence.
