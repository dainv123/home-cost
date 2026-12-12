# 1–3. Primary segment, JTBD, journey

## 1. Primary user segment

**Primary (design for):** First-time / young-couple buyers in **HN or HCM** viewing a **second-hand** townhouse or secondary apartment that may need repair, deciding **within days** whether to đặt cọc, with limited renovation literacy.

| Attribute | Spec | Basis |
|---|---|---|
| Location | HN or HCM | Product context |
| Housing | Nhà cũ / phố / chung cư thứ cấp | Research focus |
| Knowledge | Low–medium on sửa chữa | Segment 1 + 3 in `user-behavior.md` |
| Moment | 0–48h after viewing, before cọc | Hypothesis window |
| Device | Mobile phone (FB → link) | **Assumption** (FB acquisition) |
| Companions | Partner / family / MG may see shared link | H6 Assumption |

**Secondary (must not break):** Buyers of old houses planning renovation (high repair-budget need).  
**Not designing for now:** Experienced flippers; pure legal shoppers; post-purchase renovation PMs.

**Assumption:** Primary segment is the strongest willingness-to-try for a short tool; not proven by interviews.

---

## 2. Jobs-to-be-done

### Main JTBD
> When I’ve just viewed a second-hand house and feel unsure about repair money before đặt cọc,  
> I want a **fast, structured money range + talking points** I can share,  
> so I can **negotiate, delay, or walk** without pretending the number is a contractor quote.

### Supporting jobs (MVP)
1. Triage what looks urgent vs cosmetic from what I noticed.  
2. See a **low–high** repair cash impact tied to those issues.  
3. Copy a result for family / MG / self.  
4. Later: paste a thợ quote to compare (Week 2 metric).  
5. Optionally log what I did next (negotiate / postpone / deposit) — for validation, not vanity NPS.

### Non-jobs (explicit)
- Clear pháp lý / sổ / quy hoạch (lawyer / VPĐKĐĐ).  
- Hire thợ.  
- Guarantee structural safety.  
- Decide for the user.

---

## 3. Current-state vs proposed journey

### Current-state (desk-described)

```
View house → photos/notes (Camera/Zalo) → ask family/MG/thợ (variable time)
         → mental/blog checklist → fear pháp lý + tiền sửa → cọc or delay
```

Pain: unstructured; money vague; social delay; legal overshadows repair (**Evidence** legal emphasis; **Assumption** on frequency of unstructured path).

### Proposed MVP journey (vertical slice)

```
Land (FB link) → Context (city/type/area, 30s)
  → Quick Inspect (≤10–12 severity items, skip OK)
  → Early Estimate (range + drivers + confidence)
  → Result (money + flags + next-step prompts, no auto-verdict)
  → Share (copy link) [primary conversion]
  → optional: deepen items | compare thợ quote | log action
```

Emotional arc (**Assumption**): Anxiety → sense of control → shareable artifact → still cautious (disclaimer).

### Time budget target (**Assumption**)
- First useful range: **≤ 3 minutes** after open.  
- Completer (≥80% items): **≤ 6 minutes**.

### Friction to design against
| Friction | Mitigation |
|---|---|
| Long form after tired viewing | Option C; group by 3–4 screens max |
| Distrust of numbers | Range + assumptions + “không phải báo giá thợ” |
| Legal worry ignored | Thin legal reminder strip; CTA “tự kiểm tra sổ” (no advice) |
| Why not just ask thợ? | Instant + shareable + structured when thợ can’t visit now (**Assumption** value prop) |
