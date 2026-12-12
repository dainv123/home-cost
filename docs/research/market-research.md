# Market research — HN / HCM second-hand home buying (desk research)

**Phase:** 1 — Product Discovery only  
**Date:** 2026-12-12 (Asia/Saigon)  
**Method:** Desk research (Vietnamese + English web sources). **Not** user interviews.  
**Hypothesis under test (not fact):** Post-viewing / pre-deposit repair-cost range + negotiate-or-walk helper for HN/HCM.

Labels used throughout:
- **Evidence** — claim tied to a cited source
- **Assumption** — logical inference, not measured
- **Unknown** — not established by available sources
- **Recommendation** — product implication for later phases

---

## 1. Scope & limits

| Item | Status |
|---|---|
| Geography | Hà Nội, TP.HCM (second-hand / nhà cũ, nhà phố, thổ cư, chung cư cũ) |
| Focus window | After viewing → before đặt cọc |
| What this is | Secondary desk research |
| What this is not | Primary interviews, diary studies, or paid usage data |

**Unknown:** Size of the addressable market for a *software* estimator (no reliable public figure found for “% of buyers who would pay for / use a repair estimate app before deposit”).

---

## 2. Market context (with sources)

### 2.1 Legal / deposit risk dominates pre-cọc decisions

**Evidence:** Law-firm guidance for TP.HCM states buyers should finish legal checks *before* đặt cọc, because once deposit money moves, recovery is hard if thế chấp / tranh chấp / quy hoạch appears later (Bộ luật Dân sự 2015 Đ.328 context).  
Source: https://luatsukhaclong.vn/kiem-tra-phap-ly-truoc-khi-mua-nha-tphcm/

**Evidence:** Hà Nội thổ cư checklists emphasize sổ gốc, ODT, sổ chung, quy hoạch, ngõ/lối đi *before* talking price.  
Source: https://ctybatdongsan.com/checklist-kiem-tra-nha-tho-cu-ha-noi-tranh-rui-ro-truoc-khi-dat-coc/

**Interpretation (Assumption):** For many Vietnamese buyers, “should I deposit?” is often a **legal + liquidity** decision first, repair cost second. A repair-only product that ignores pháp lý may feel incomplete or create false confidence.

**Recommendation:** Any MVP must keep legal red-flag awareness visible and **not** claim structural/legal guarantees. Repair estimate is a *slice*, not a full buying OS.

### 2.2 Physical inspection culture exists as content + broker advice, not as a dominant consumer app

**Evidence:** Multiple local content sites publish “checklist xem nhà trước đặt cọc” (xem ≥2 lần, ngày/tối/sau mưa; nứt, thấm, điện nước, hỏi hàng xóm).  
Sources:  
- https://reviewnhasaigon.com/checklist-kiem-tra-nha/  
- https://happylandrealty.com/cam-nang/mua-nha-cu-da-qua-su-dung-luu-y/  
- https://www.maile.vn/kien-thuc/kiem-tra-nha-pho-truoc-khi-dat-coc  

**Evidence:** Professional kiểm định xây dựng is positioned as a paid technical service when red flags appear (nứt bất thường, lún, cơi nới, nhà cũ nhiều năm)—and is explicitly *not* the same as legal check.  
Source: https://kiemdinhxaydung.com/kiem-dinh-nha-truoc-mua-ban/

**Interpretation (Assumption):** Buyers already have free checklist *content*. Differentiator cannot be “another blog checklist”; it must be speed-to-money-range + shareable artifact for negotiation, *or* it loses to PDF/articles + thợ.

### 2.3 Renovation cost shock is real (post-decision / during renovation)

**Evidence:** Kinh tế & Đô thị (Jul 2025) reports Hà Nội households whose cải tạo budgets roughly doubled vs plan (e.g. planned ~450tr → >750tr) after hidden structural/electrical issues; experts urge khảo sát kỹ trước khi quyết định sửa; note if cải tạo approaches 70–80% of xây mới, consider rebuild.  
Source: https://kinhtedothi.vn/soc-chi-phi-cai-tao-nha-cu-vi-dau-nen-noi.783837.html

**Evidence:** Contractor/marketing sites publish 2025 unit-price tables for sửa nhà (sơn, chống thấm, điện nước, ốp lát, trọn gói triệu/m² ranges)—useful as public price references, not as verified “true market averages.”  
Sources:  
- https://hoanggiaric.net/cam-nang-nha-dep/bao-gia-sua-nha-tron-goi-moi-nhat-2025/  
- https://saigontowercons.com/du-toan-chi-phi-sua-nha-tphcm-2025-huong-dan-chi-tiet-tu-a-z  
- https://renohome.vn/bao-gia-cai-tao-sua-chua-nha-tron-goi-2025/  

**Interpretation (Assumption):** Pain of underestimating repair is documented *after* commitment. That supports a *pre-deposit* estimate hypothesis **only if** buyers will act on ranges *before* cọc—an unproven behavioral link.

### 2.4 Negotiation advice explicitly uses repair cost as leverage

**Evidence:** Meeyland negotiation guide tells buyers to convert observed defects into concrete cost language (examples like sơn 40–80tr, chống thấm 20–50tr, bếp/WC 50–150tr) and use that in price talks.  
Source: https://meeyland.com/tin-tuc/cach-thuong-luong-gia-mua-nha-hieu-qua-kinh-nghiem-tra-gia-chot-gia-va-tranh-rui-ro-177379201126

**Evidence:** Thiên Khôi broker content: if the house needs repairs, estimate cost and use it gently in price talks.  
Source: https://thienkhoi.com/tin-tuc-su-kien/blog/cach-dam-phan-gia-khi-mua-nha

**Interpretation (Evidence → Recommendation):** The *job* “turn defects into a negotiation number” is culturally recognized. A tool that outputs a shareable range + talking points maps to published advice. Whether buyers prefer software vs thợ/bạn/môi giới remains **Unknown**.

### 2.5 Facebook groups are high-reach, low-trust information markets

**Evidence:** Large FB BĐS groups exist for HN/HCM (hundreds of thousands of members listed on aggregator pages).  
Source: https://bdsweb.com.vn/group-bat-dong-san-nd366.html

**Evidence:** Báo Dân Việt (2024) describes noise/scam risk and broker infiltration in “cộng đồng dừng mua nhà” style groups; industry voice warns FB listings are unverified.  
Source: https://danviet.vn/loan-thong-tin-voi-hoi-nhom-mua-ban-nha-tren-facebook-20240810112559074-d119725.html

**Recommendation:** FB groups are a plausible *acquisition* channel for a 2-week validation, not a trusted data source for prices. Expect spam replies; measure behavior (clicks → complete → share), not likes.

### 2.6 Adjacent Reddit signal (US FTHB) — transfer with caution

**Evidence (prior corpus work, US r/FirstTimeHomeBuyer):** Inspection → repair negotiation / unexpected repairs rank among top coded problems; stated WTP for apps is thin; behavioral money goes to inspectors/contractors. See store report `docs/fthb-market-analysis-vi.md` (desk coding of archived threads—not VN interviews).

**Assumption:** US inspection-contingency workflow does **not** map 1:1 to VN đặt cọc. Use US data only as analogy for “people pay for human inspection more than software.”

---

## 3. Price / unit-cost landscape (for later estimation UX — not MVP pricing)

**Evidence:** Public “báo giá sửa nhà” pages show wide ranges by hạng mục and m²; many are lead-gen for contractors.  
**Unknown:** Which published unit prices match actual HN vs HCM paid invoices in 2026.  
**Recommendation:** Estimates must show **low–high**, assumptions, and “not a contractor quote.” Prefer citing source URLs on unit rates when implementing Phase 3.

---

## 4. Challenges to the original product concept

| Original claim | Challenge from desk research |
|---|---|
| Buyers mainly lack a structured checklist | Free checklists already abundant; legal checklists may matter more than paint checklists. |
| Buyers will finish a software checklist before cọc | **Unknown / riskiest assumption.** Time pressure + broker push may kill completion. |
| Software estimate is trusted in negotiation | Advice says use *concrete costs*; does not prove *software* costs are trusted vs thợ quote. |
| Compete with asking a contractor | Thợ / friend / MG are free-ish and trusted socially; product must win on speed, structure, multi-house compare, or shareability—else kill criteria apply. |

---

## 5. Summary table

| Finding | Type | Confidence |
|---|---|---|
| Legal risk is emphasized before đặt cọc | Evidence | High |
| Free viewing checklists exist widely | Evidence | High |
| Renovation cost overruns are documented | Evidence | High |
| Negotiation guides use repair cost as leverage | Evidence | High |
| Buyers will complete a web tool instead of asking thợ | Assumption | Low (unvalidated) |
| Software ranges accepted as negotiation evidence | Unknown | — |
| Optimal entry: checklist vs photo vs quick assessment | Unknown | — |

---

## 6. Next research needed (still Phase 1 gaps — not interviews yet claimed)

Without fabricating interviews, remaining desk/field gaps:

1. Observational or diary evidence of what buyers record in the 0–48h after viewing (photos? notes? Zalo?). **Unknown.**  
2. How often buyers invite a contractor *before* cọc vs after. **Unknown.**  
3. Conversion from FB group posts → tool completion (only measurable in validation sprint).

Phase 2 must not treat these Unknowns as settled.
