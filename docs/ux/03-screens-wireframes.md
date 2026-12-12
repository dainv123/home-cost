# 6–8. Screen inventory, wireframes, interactions

Mobile-first (390×844 baseline). Desktop = centered column ≤480px content width, no multi-column dashboard.

Wireframes are **text layouts**, not visual design (Phase 3).

---

## 6. Screen inventory

| ID | Screen | Purpose | In slice? |
|---|---|---|---|
| S0 | Landing | Promise + trust + start | Yes |
| S1 | Context | Minimal meta for estimate | Yes |
| S2 | Inspect | Severity triage by group | Yes |
| S3 | Result | Money + drivers + share | Yes |
| S4 | Quote compare (sheet/modal) | Paste thợ total | Yes (light) |
| S5 | Action log (sheet) | Negotiate/postpone/etc. | Yes (light) |
| — | Account / photo AI / compare houses | — | **No** |

---

## 7–8. Screen specs

For every screen: goal · required info · primary · secondary · hypothesis · friction · layout · interactions.

---

### S0 — Landing

**User goal:** Decide in &lt;10s whether this is the tool for “tiền sửa trước cọc.”  
**Required info:** None from user.  
**Primary action:** `Bắt đầu ước tính` → S1.  
**Secondary:** Link to short “không phải báo giá thợ / không thay pháp lý” note (expand).  
**Validation hypothesis:** H2 (interest in pre-cọc money); acquisition → `landing_cta_click`.  
**Friction:** Looks like marketplace or AI chat → copy must be practical decision-aid.

```
[ Brand wordmark ]
Khoảng chi phí sửa
trước khi đặt cọc
HN / HCM · nhà cũ

1–2 câu: checklist ngắn → khoảng tiền →
sao chép gửi người thân / MG

[ Bắt đầu ước tính ]

Không cần tài khoản · ~3–6 phút
Không phải báo giá thợ · Không thay kiểm sổ
```

**Interactions:** Single primary button; no carousel; no hero collage.  
**Empty/error:** Broken `?q=` → banner “Link kết quả không đọc được” + CTA start fresh.

---

### S1 — Context

**User goal:** Enter only what changes the estimate + optional buyer situation.  
**Required info:** `city` (HN|HCM|Đà Nẵng|Hải Phòng|Cần Thơ|khác), `houseType`, `areaM2`, `access` (easy|alley|restricted|unknown); for HN/HCM also `districtId` (label only — **no district price table**).  
**Optional — Hoàn cảnh (max 4, skippable):** purpose (ở/thuê/bán lại), budget band, timeline, deal stage (còn thương lượng / đã cọc / chưa quyết).  
**Primary:** `Tiếp tục` → S2.  
**Secondary:** Back to S0.  
**Hypothesis:** H4 (low effort entry); situation improves negotiate/postpone quality (**Assumption** — validate via 2-week metrics).  
**Friction:** Too many meta fields → keep situation optional chips only.

```
Bước 1/2 · Nhà đang xem
○ HN ○ HCM ○ Đà Nẵng ○ Hải Phòng ○ Cần Thơ ○ Khác
( nếu HN/HCM ) Quận/khu vực gần đúng…
Vị trí có làm khó vận chuyển / giờ thi công?
○ Dễ ○ Hẻm hẹp ○ Hạn chế giờ/nội quy ○ Chưa rõ
○ Nhà phố/thổ cư   ○ Chung cư
Diện tích ~ [___] m²

Hoàn cảnh (tuỳ chọn)
○ Ở / Cho thuê / Bán lại
○ Ngân sách eo hẹp / vừa / linh hoạt
○ Cần xong sớm / vài tháng / linh hoạt
○ Còn thương lượng / Đã cọc / Chưa quyết

[ Tiếp tục ]
```

**Interactions:** Large tap targets; numeric keypad for area; inline validation.  
**Location policy:** See `docs/research/location-price-variance.md` — access factors yes; per-district coefficients **no**.  
**Edge:** area &lt;10 or &gt;500 → warn, allow continue with confirmation (**Assumption**).  

---

### S2 — Inspect (stepped groups)

**User goal:** Mark what they saw; skip unknowns.  
**Required info:** Severity per visible item: `none | light | heavy | skip` (skip ≠ none).  
**Primary:** `Tiếp nhóm` / on last group `Xem khoảng tiền`.  
**Secondary:** `Đánh dấu nhóm: không thấy vấn đề`; Back; progress %.  
**Hypothesis:** H1 (structure helps), H4 (will finish).  
**Friction:** 15+ items → fatigue. **Decision:** ≤12 items across ≤4 groups (kết cấu/thấm, điện nước, hoàn thiện, bếp-WC).

```
Kiểm tra nhanh · 40%
Nhóm 2/4 · Điện & nước
────────────────────
[icon] Aptomat / ổ cắm
       [ Cách chấm ▾ ]   ← optional per-item criteria
( ) Ổn  ( ) Nhẹ  ( ) Nặng  ( ) Chưa rõ
Áp lực / thoát nước ...
[ Đánh dấu cả nhóm: OK ]
[ ← ]  [ Tiếp ]
```

**Interactions:**
- One question row = icon + label + 4 mutually exclusive choices.  
- **Cách chấm** (toggle, default collapsed): shows observable criteria for Ổn / Nhẹ / Nặng / Chưa rõ + “nên nhờ thợ/kỹ sư” threshold.  
- Criteria prefer measurable cues (mm crack width, dry vs damp stain, area, recurrence after rain). Research-backed themes cited; numeric thresholds marked **Assumption** when not in `docs/research`.  
- “Không rõ” counts toward completion as answered for completer math (**Decision** — treats honesty better than forcing fake OK).  
- Completer = ≥80% items have a choice including skip.  
- Soft modal if tapping result early: “Thiếu N hạng mục — tiếp tục hoặc xem tạm (độ tin cậy thấp).” Default prefer continue.

**Severity meaning (copy, not color-only):**
- Ổn = không thấy vấn đề theo tiêu chí mục đó  
- Nhẹ = hư nhỏ / thẩm mỹ, vẫn quan sát được giới hạn  
- Nặng = lan rộng, đang hoạt động, hoặc có dấu hiệu cần thợ/kiểm định  
- Chưa rõ = chưa kiểm tra được  

---

### S3 — Result (Estimate + Share)

**User goal:** Understand cash impact and leave with a shareable artifact.  
**Required info:** Completer answers (from state/`q`).  
**Primary:** `Sao chép link kết quả`.  
**Secondary:** Sửa checklist · So báo giá thợ · Tôi đã làm gì tiếp · Expand drivers/assumptions · Legal reminder expand.  
**Hypothesis:** H2, H3, H6; metrics share + later actions.  
**Friction:** False confidence; wall of text; decorative charts.

```
Khoảng sửa ước tính
[==== low ===== mid ===== high ====]
~ 85 – 160 triệu đ
Độ tin cậy: Trung bình · Dựa trên checklist của bạn

Không phải báo giá thợ. Đơn giá tham khảo thị trường (có nguồn khi implement).

Chi tiết theo nhóm
· Thấm / trần     25–45tr   Nặng
· Điện nước       15–30tr   Nhẹ…
[ Vì sao ra khoảng này? ▾ ]

Nhắc pháp lý (không phải tư vấn)
Trước cọc: tự đối chiếu sổ gốc, chủ sở hữu, thế chấp, quy hoạch.

Gợi ý bước tiếp (bạn tự quyết)
○ Mang số này hỏi thợ khảo sát
○ Dùng để thương lượng nhẹ với chủ/MG
○ Hoãn cọc đến khi rõ pháp lý / báo giá
○ Xem căn khác

[ Sao chép link kết quả ]
[ So với báo giá thợ ]  [ Tôi đã làm gì tiếp ]
```

**Interactions:**
- Share copies absolute URL with encoded state.  
- Clipboard fail → show selectable URL field.  
- No auto-selected “gợi ý”; chips are neutral prompts, not verdicts.  
- First viewport: range + disclaimer + share (money first).

---

### S4 — Quote compare (bottom sheet)

**User goal:** See if thợ quote is in/out of band.  
**Required:** Quote total (VND). Optional: note / date.  
**Primary:** `So sánh`.  
**Secondary:** Close.  
**Hypothesis:** H3; metric `quote_compare`.  
**Friction:** File upload OCR complexity → **Decision:** number entry only for MVP.

```
Báo giá thợ (tổng)
[____________] đ
Ghi chú (tuỳ chọn)
Kết quả: cao hơn khoảng giữa của estimate 20% …
Gợi ý hỏi thợ: đã gồm phá dỡ / chống thấm / xà bần?
[ Đóng ]
```

---

### S5 — Action log (bottom sheet)

**User goal:** Optionally record real next step (validation).  
**Required for counted action:** chip + ≥10 character detail if Thương lượng / Hoãn cọc.  
**Primary:** `Gửi`.  
**Hypothesis:** Pass criteria (≥10 actions).  
**Friction:** Feels like survey → keep optional, one screen, no email.

```
Bạn đã dùng kết quả này để…?
[ Thương lượng ] [ Hoãn cọc ] [ Đặt cọc ] [ Chưa ] [ Khác ]
Mô tả ngắn (bắt buộc nếu thương lượng/hoãn):
[________________]
[ Gửi ]
```

---

## Interaction principles (global)

1. Thumb-zone primary CTAs.  
2. No dead decorative buttons.  
3. Progressive disclosure for drivers/assumptions.  
4. Every destructive/back preserves state.  
5. Accessibility: severity not by color alone; 44px targets; focus order linear.  
6. Reduced motion: no parallax (**Decision** — strip prior decorative motion).
