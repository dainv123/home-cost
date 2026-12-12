# Location & district renovation price variance (HN / HCMC)

**Date:** 2026-12-12  
**Question:** Does renovation / labor cost differ by district (e.g. Quận 1 vs Thủ Đức)? Should the app apply per-district coefficients?

## Verdict (short)

**Có thể khác**, nhưng chủ yếu vì **tiếp cận thi công** (hẻm hẹp, cấm tải, giờ làm) và **chi phí vận chuyển vật tư**, không phải vì đã có bảng đơn giá hạng mục độc lập, kiểm chứng được theo từng quận.  
**Không đủ bằng chứng** để gắn hệ số chính xác “Quận 1 = +X%, Thủ Đức = +Y%” trong engine. App nên hỏi **điều kiện tiếp cận**, ghi Assumption rõ, và **nới khoảng** thay vì bịa hệ số quận.

## Evidence

### A. Contractor marketing tables by district (HCMC)

| Source | Claim | Confidence |
|---|---|---|
| [Phú Toàn — đơn giá theo quận TPHCM](https://phutoan.vn/don-gia-sua-chua-nha-tphcm/) | Q1 trọn gói ~5,5–7,5 tr/m² vs Thủ Đức ~4,9–6,2 tr/m²; trung tâm nhân công cao hơn ~5–15%; lý do vận chuyển / hẻm | **Low–medium** — one contractor’s compiled table; overlaps large; not third-party audited |
| [Nhân Thủy — sửa nhà Q1](https://xaydungnhanthuy.com/sua-nha/tphcm/quan-1/) / [Thủ Đức](https://xaydungnhanthuy.com/sua-nha/tphcm/thu-duc/) | Q1 đặc thù hẻm, hạn chế giờ xe, nội quy; đơn giá hạng mục theo khảo sát, không chứng minh Q1 luôn đắt hơn Thủ Đức cùng hạng mục | **Medium** for *access frictions*; **Low** for fixed district markup |

**Interpretation:** Directional story “trung tâm khó thi công hơn” is plausible and repeated, but published m² bands are marketing aggregates with wide ranges — **not** a defensible per-district coefficient for our cited unit-rate catalog.

### B. Access / alley premiums (stronger mechanism)

| Source | Claim | Confidence |
|---|---|---|
| [Alô Nhà Xinh — hẻm nhỏ HCM](https://alonhaxinh.vn/sua-chua-nha-trong-hem-nho-tp-hcm-4-luu-y-tiet-kiem-15-phi-van-chuyen-va-nhan-cong) | Nhân công vận chuyển hẻm nhỏ cao hơn ~8–15% vs mặt tiền | **Medium** — contractor content, mechanism concrete |
| [Xây dựng Kim Anh — hệ số hẻm](https://www.xaydungkimanh.com/sua-nha-hem-nho.html) | Hẻm có thể +15–25% vs mặt tiền (vận chuyển / tăng bo) | **Low–medium** — wide band, marketing |
| [Công Cải Tạo — ngõ HN](https://congcaitao.com/chi-phi-cai-tao-nha-trong-ngo-tai-ha-noi-cap-nhat-moi-nhat/) | Nhà trong ngõ thường +~10–20% do trung chuyển | **Medium** — consistent with HCM alley claims |

### C. Material price geography (Hanoi)

| Source | Claim | Confidence |
|---|---|---|
| [Kinh tế & Đô thị — VLXD nội vs ngoại thành](https://kinhtedothi.vn/ap-luc-voi-nha-thau-nguoi-dan.758067.html) citing Sở Xây dựng HN | Cát/đá nội thành có thể cao hơn vùng ven ~10–21% (công bố giá VLXD) | **Medium** for *materials by zone*, not full repair package by quận |

### D. Prior product research & Reddit corpus

| Source | Finding | Confidence |
|---|---|---|
| `docs/features/T0-thin-web/analysis.md` **D-11** | **Decision:** rate table by **city**, not district | Product decision |
| `docs/research/market-research.md` | Public unit-price pages are references, not verified averages | High (methodology) |
| `data/fthb_*.json` (Reddit FTHB) | US school-district / neighborhood talk; **no** VN Quận 1 vs Thủ Đức repair pricing | N/A for this question |

## What we will encode in the product

1. **Keep cited unit rates at city level** (HN / HCMC only in catalog).  
2. **Do not invent Quận 1 vs Thủ Đức coefficients.**  
3. **Ask access conditions** (hẻm hẹp / hạn chế xe–giờ / dễ tiếp cận) and apply a **small access factor** only where mechanism is evidenced (alley / restricted logistics). Exact % stays an internal Assumption in docs — product UI uses plain buyer wording (e.g. “ước tăng khoảng 10%”), not “Assumption”.  
4. **Other cities** (Đà Nẵng, Hải Phòng, Cần Thơ, khác): **omitted from the product city picker** until cited unit-rate tables exist (no proxy / widen path in the shipped app).  
5. District/area picker is for **context + defaulting access hints**, not a silent price table.

## Assumptions (explicit)

- Access factor for narrow alley ≈ **1.10** on item money lines (within published 8–15% / 10–20% bands; prior app used 1.08).  
- Restricted truck hours / central logistics ≈ **1.06** (**Assumption** — direction from contractor Q1 writeups, magnitude not independently measured).  
- ~~Proxy cities widen P25↓ / P75↑ by 12%~~ — **removed from product** (cities without data are not offered).

## Answer to “Giá sửa ở Quận 1 có khác Thủ Đức?”

**Có thể khác**, thường vì Quận 1 khó vận chuyển / giờ xe / mặt bằng hơn, không vì app có bảng giá quận đã kiểm chứng. Thủ Đức không tự động rẻ hơn trên mọi hạng mục. Ước lượng đáng tin dựa trên **checklist + điều kiện tiếp cận**, và luôn là **khoảng**, không phải báo giá thợ theo quận.
