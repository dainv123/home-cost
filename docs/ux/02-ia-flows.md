# 4–5. Information architecture & flows

## 4. Product sitemap (MVP)

```
/
├── Landing                         [Start]
├── /assess
│   ├── Context                     city, house type, area m², optional label
│   ├── Inspect (stepped)           severity items by group
│   └── (inline) Early range peek   optional after first group — Assumption
├── /result?q=…                     Estimate + Result + Share
│   ├── Cost breakdown
│   ├── Drivers & assumptions
│   ├── Legal reminder (non-advice)
│   ├── Next-step prompts (neutral)
│   ├── Copy share link
│   ├── Compare thợ quote (light)
│   └── Log action (negotiate/postpone/deposit/other)
└── /result?q=… (read-only reopen)  same URL, no login
```

**Deferred nodes:** accounts, photo upload, multi-house dashboard, thợ booking, paywall, PDF export server.

### Content types on Result
1. Money range (total)  
2. Per-group sub-ranges  
3. Critical vs optional labels  
4. Items needing professional kiểm định  
5. Assumptions + confidence  
6. Share + validation actions  

---

## 5. Main user flows

### F1 — Happy path (primary)
1. Open Landing from FB.  
2. Tap **Bắt đầu** (no account).  
3. Context: city + type + area (± floor/WC if needed for engine).  
4. Inspect: answer severity per item; skip/NA allowed with soft nudge.  
5. When ≥80% answered (or user taps “Xem khoảng tiền”), compute estimate.  
6. Result: see range immediately above fold.  
7. Copy share link.  
8. Optional: edit answers → recalculate.

**Success metric:** `checklist_complete` + `result_share_copy`.

### F2 — Interrupted / resume (**Assumption** localStorage or share URL only)
- Prefer **encode state in share URL** (existing prior pattern) so no account.  
- If user leaves mid-inspect: warn; allow continue if draft in `sessionStorage` (**Decision** for Phase 3).  
- Resume via same tab draft or reopened `?q=` result then “Sửa checklist”.

### F3 — Share to family/MG
1. On Result, tap **Sao chép link**.  
2. Paste in Zalo.  
3. Recipient opens read-only Result (same numbers + disclaimer).  
4. Recipient can start **own** assessment from CTA (not edit sharer’s without copy).

### F4 — Compare contractor quote (Week 2)
1. From Result, open **So với báo giá thợ**.  
2. Enter total quote (VND) + optional notes; no file OCR in MVP (**Decision** — keep thin).  
3. Show delta vs our mid/range + prompt questions (not “thợ sai”).  
4. Fire `quote_compare_submit`.

### F5 — Log decision action (validation)
1. “Bạn đã làm gì với kết quả này?” chips: Thương lượng / Hoãn cọc / Đặt cọc / Chưa / Khác.  
2. Optional 1-line detail (required if claiming negotiate/postpone for research quality).  
3. Fire `decision_action_submit`. No judgment UI.

### Flow deliberately rejected
- Auto-route to Proceed/Negotiate/Walk scores.  
- Force photo before estimate.  
- Require phone/email for result.

---

## Navigation rules

| Rule | Detail |
|---|---|
| Linear forward | Landing → Context → Inspect → Result |
| Back | Always allowed; preserve answers |
| Progress | % items answered, not fake steps |
| Escape | Result reachable only if completer threshold met OR explicit “xem tạm” with incomplete banner (**Assumption**: allow preview at ≥50% with low confidence — mark Assumption; default **require ≥80%** for share CTA enable to protect Week 1 quality) |

**Decision (default):** Share CTA enabled only when completer (≥80% items + required meta). Incomplete users see estimate with “ước lượng yếu” and disabled share until complete — **Assumption** this improves share quality; revisit if completion dies.
