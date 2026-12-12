# 9–10. Cost estimation presentation · Sharing & negotiation

## 9. Repair cost estimation UX

### Principles
1. Always **low–high**, never a single fake-precise number as truth.  
2. Show **assumptions** and **confidence**.  
3. Never label as báo giá thi công / cam kết.  
4. Separate **DIY-observable** vs **needs professional**.  
5. Cite unit-rate sources at implement time (Phase 3); Phase 2 does not invent prices.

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
| Confidence | Thấp / Trung bình / Cao from % answered + # heavy + # structural flags |
| Drivers | Top 3 cost groups with sub-ranges |
| Assumptions | e.g. vật tư trung bình; chưa gồm nội thất cao cấp; chưa gồm phá dỡ nặng nếu không chọn |
| Extra risk | Buffer hint +10–20% copy (**Assumption** buffer %) |
| Pro inspection | List items marked heavy in cấu trúc/thấm with “nên thuê kiểm định/thợ khảo sát” |

### Comparing to contractor quotes (S4)
- Input: thợ total.  
- Output: below / inside / above our range + checklist of questions (phá dỡ, xà bần, chống thấm, bảo hành).  
- Do **not** accuse thợ of overcharging.

### Uncertainty copy (required)
> Đây là khoảng tham khảo từ checklist của bạn và đơn giá công bố trên web, không thay khảo sát hiện trạng.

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
