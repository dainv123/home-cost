# Price calibration audit — market scan → catalog

**Date:** 2026-12-12 (Asia/Saigon)  
**Branch work:** systematic web scan → `price-scan.json` → median/IQR calibration → engine rebuild  
**Question:** Are checklist rates and cost categories close to what Vietnamese contractors actually quote?

**Labels (docs only — never shown in app UI):** Evidence · Assumption · sát / thấp / cao / không đủ nguồn

---

## 1. Method

1. **Web scan** of contractor price lists, material/labor pages, marketplaces, forums, news/property sites, plus the existing Reddit corpus (no usable VN unit rates).
2. Store raw rows in [`price-scan.json`](./price-scan.json): itemKey, unit, low/high, includes/excludes, city, sourceUrl, fetchDate, sourceType, quality.
3. **Dedupe** by `sourceUrl|unit|low|high`. Skip `exclude`, `outlier`, `marketing` for rate calibration (packages kept for context only).
4. **Calibrate** with [`scripts/calibrate-rates.mjs`](../../scripts/calibrate-rates.mjs) → [`price-calibration.json`](./price-calibration.json):
   - n ≥ 4: p25 = Q1 of lows, p75 = Q3 of highs  
   - 2 ≤ n < 4: median of lows / median of highs  
   - n = 1: mid ± 20%, `thinEvidence: true`  
   - n = 0: keep prior or omit (flag không đủ nguồn)
5. Replace `src/data/catalog.ts` rates; rebuild `estimate.ts` cost stack; buyer scope copy in Result UI (plain language only).

---

## 2. Scan coverage

| Metric | Count |
|---|---|
| Observations in `price-scan.json` | 70+ |
| Distinct source URLs (usable) | ~12 contractor/list sites + marketplace/forum/news rows |
| Cities | HN, HCM, both |
| Units | đồng/m², /m dài, /điểm, /bộ, /chuyến |
| Reddit corpus usable VN rates | 0 (flagged `exclude`) |

**Primary contractor lists:** Thái Sơn Hải, Ngôi Nhà Việt Xanh, Hoàng Gia, Lê Nguyễn, KrongPa, 1Fix, Minh Duy, Nhân Thủy, Đại Báu.  
**Also scanned:** Webxaydung (material+labor — often outlier), Tinhte/Otofun anecdotes (outlier/marketing), Batdongsan editorial packages, Facebook public groups (thin/unstable — not relied on for bands).

---

## 3. Per-item verdict (after calibration)

| Catalog id | itemKey | Verdict | n (HN / HCM usable) | Notes |
|---|---|---|---|---|
| 17 Sơn | paint_wall_m2 | **sát** | 3 / 4 | Band matches multi-contractor sơn tables; qty now ×2.2 wall factor |
| 4 Thấm WC | waterproof_wc_m2 | **sát** | 3 / 3 | Was overstated HN (450–650); now 180–350 / 200–380 |
| 8 Mái/sân | waterproof_roof_m2 | **sát** | 3 / 3 | Roof fraction 0.45 of floor (Assumption) |
| 6 Tường ẩm | waterproof_wall_m2 | **sát** | 3 / 2 | HCM only 2 sources — OK (≥2) |
| 19 Gạch | tile_labor_m2 | **sát** | 3 / 3 | Labor+keo; gạch mặt ngoài scope |
| 18 Trần | ceiling_gypsum_m2 | **sát** | 3 / 3 | Wall-area factor applied |
| 9 Điện | elec_floor_m2 | **sát–thấp** | 2 / 3 | Partial rewire band; full âm tường packages higher |
| 13/14 Nước | water_floor_m2 | **thấp / mỏng** | 2 / 2 | Rarely sold as WC×4 m² — widened bands; weakest checklist pair |
| 1 Nứt | crack_m2 | **sát** (localized) | 2 / 2 | Qty = 12%/35% floor; full structural rehab still outside |
| 20 Cửa | door_set | **sát** | 2 / 2 | Now đ/bộ × estimated door count (was wrong đ/m²) |
| 21 Thiết bị | fixture_wc_set | **sát–mỏng** | 2 / 2 | Per WC set; finish level varies widely |
| — Phá dỡ | demo_tile_m2 | **sát** | 3 / 3 | Added as site line |
| — Xà bần | debris_trip | **sát** | 2 / 3 | Per chuyến |
| — Trọn gói | package_reno_m2 | context only | marketing | 1.2–4.2tr/m² — explains 120tr quotes vs checklist |

**Weakest items:** nước (13/14), thiết bị WC (21), điện full-scope vs panel-only, crack when structural (not cosmetic).

---

## 4. Engine changes (scope realism)

| Before | After |
|---|---|
| RMS mid ± half-ranges (narrowed totals) | **Sum** of line p25 / p75 |
| Paint/ceil × floor m² | × floor × **2.2** wall factor |
| Crack × full floor | × **12% / 35%** floor |
| Door / fixture as đ/m² | **đ/bộ** and **đ/WC** |
| Missing phá dỡ / xà bần / dự phòng | Auto lines when work implies demo + **12–18%** contingency + **3–5%** điều phối |
| Buyer unclear on inclusions | Result card: gồm / chưa gồm (plain VN) |

---

## 5. 120 triệu quote — reconciliation (not a fit target)

Example mid reno HCM ~60 m² (share-link verify 2026-12-12): sơn nặng + gạch nặng + thấm WC + điện/nước/trần/mái nhẹ + site lines → app range **~50–105 triệu**.

- **120 triệu** vs that band: mildly **above** p75 but under package marketing — gap now mostly scope (nội thất / vật tư cao / VAT / xây thêm), not “unit rates invented too low.”  
- Package marketing 1.5–3.8tr/m² × 60 m² ≈ **90–228 triệu** — 120tr sits inside that envelope.  
- Heavier full-checklist selections push the app mid toward/through 120tr without fitting to that single quote.

Do **not** tune a single observation; the scan median/IQR is the source of truth for unit rates.

---

## 6. Limits

- Sources are **advertising** lists, not audited invoices.  
- Includes/VAT/phá dỡ poorly disclosed on many pages.  
- Forums/Facebook: anecdotal; flagged outlier/exclude.  
- Reddit corpus: no VN unit rates.  
- Qty factors (wall 2.2, crack %, roof 45%, door count) are **Assumptions** documented here.  
- Thin pairs (n=2) kept with wider bands; internal flag `thinEvidence` / audit “không đủ nguồn” — **never** shown in app UI.

---

## 7. Files

| File | Role |
|---|---|
| `docs/research/price-scan.json` | Raw structured scan |
| `docs/research/price-calibration.json` | Derived p25/p75 per item/city |
| `scripts/calibrate-rates.mjs` | Reproducible calibration |
| `src/data/catalog.ts` | Live rates + scope copy |
| `src/engine/estimate.ts` | Sum stack + site lines |
| `src/data/priceScan.test.ts` | Dataset + catalog lock tests |
