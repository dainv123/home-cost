# 9–10. Cost estimation presentation · Sharing & negotiation

## 9. Repair cost estimation UX

### Principles
1. Always **low–high**, never a single fake-precise number as truth.  
2. Show a short **buyer-facing uncertainty note** (not team Assumption / Evidence labels). Confidence tiers stay internal/analytics — not shown as “Độ tin cậy” in product UI.  
3. Never label as báo giá thi công / cam kết.  
4. Separate **DIY-observable** vs **needs professional**.  
5. Optional link to public unit-rate web pages for trust; do not surface research paths, decision ids, or “chưa có bằng chứng” meta in the app.

### Categories in MVP inspect (≤12 items)

| Group | Buyer can self-check? | Estimate from checklist? | Needs pro? |
|---|---|---|---|
| Kết cấu / nứt / nghiêng | Visual only | Flag + wide range or “không ước” if heavy | Yes if heavy |
| Thấm / trần / chống thấm | Stains, mold, smell | Range by severity × area proxy | Often |
| Điện | Try switches, scorched outlets | Light/heavy bands | Yes if heavy |
| Nước / thoát | Pressure, slow drain | Bands | Yes if heavy |
| Sơn / tường / trần thẩm mỹ | Visual | Tighter ranges | Rarely |
| Sàn / gạch | Visual | Bands | Sometimes |
| Bếp / WC | Visual + fixtures | Higher variance | Often |
| Mái / sân thượng (nhà phố) | If accessible | Wide range | Often |

**Assumption:** Area m² + severity is enough for a directional band; real variance is high (hẻm, vật tư, phá dỡ).

### Result presentation anatomy

| Element | Spec |
|---|---|
| Total range | `low – high` VND, rounded to triệu |
| Mid marker | Optional visual only; do not emphasize as “đúng” |
| Confidence | Internal only (analytics); UI uses incomplete-checklist banner instead of Thấp/TB/Cao pills |
| Drivers | Top cost groups with sub-ranges |
| Uncertainty | “Đây là ước tính, giá thực tế tùy thợ và vật tư…” + chưa gồm nội thất cao cấp / phá dỡ nặng nếu không chọn |
| Pro inspection | List items marked heavy in cấu trúc/thấm with “nên thuê kiểm định/thợ khảo sát” |

### Comparing to contractor quotes (S4)
- Input: thợ total.  
- Output: below / inside / above our range + checklist of questions (phá dỡ, xà bần, chống thấm, bảo hành).  
- Do **not** accuse thợ of overcharging.

### Uncertainty copy (required — buyer-facing Vietnamese)
> Đây là ước tính, giá thực tế tùy thợ và vật tư. Không thay khảo sát hiện trạng hay kiểm soát pháp lý.

### UI copy removed from product (kept in docs only)
Research citations / `docs/research` paths · “Assumption” / “giả định” team labels · decision ids (D-11, S4) · “chưa có bằng chứng” · Evidence confidence pills · 2-week validation / hypothesis wording · proxy-city meta · English chrome (`Context` / `Inspect` / `Result` / `Share` / `Estimate`).

---

## 10. Sharing & negotiation UX

### Share
| Aspect | Spec |
|---|---|
| Mechanism | URL with encoded answers (no account) |
| CTA copy | `Sao chép link kết quả` |
| Success | Toast “Đã sao chép — gửi Zalo/MG được” |
| Fail | Show full URL + Select all |
| Recipient view | Same Result + disclaimer; cannot silently edit without “Sửa & tạo bản của bạn” |

### Negotiation support (without auto-verdict)

**Evidence:** Guides recommend soft, cost-based language.  
**Decision:** Provide **optional talk tracks**, user picks; product does not declare “must negotiate.”

Example tracks (editable in Phase 3 copy):
- “Phần chống thấm/điện ước ~X–Y triệu, em muốn thương lượng lại giá cho khớp hiện trạng.”  
- “Em muốn thuê thợ khảo sát trước khi cọc.”  

### Walk / delay
- Prompt chip only; no red “WALK AWAY” dramatization.  
- Tie delay to pháp lý reminder when relevant.

### What we will not ship
- Fake “AI negotiation score.”  
- Auto message to seller.  
- Guaranteed savings claims.
