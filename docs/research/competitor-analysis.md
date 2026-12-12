# Competitor & alternative analysis

**Phase:** 1 — Product Discovery only  
**Date:** 2026-12-12 (Asia/Saigon)  
**Method:** Desk review of product sites and content. Not a paid feature audit or user-review NLP study.  
**Goal:** Find differentiation for a post-viewing / pre-deposit repair-cost helper—or conclude alternatives already win.

---

## 1. Map of alternatives (by job)

| Job | Who serves it today | Product category |
|---|---|---|
| Find listings | Batdongsan, Chợ Tốt, Meeyland, FB groups | Marketplace |
| Decide if legal is safe enough to cọc | Luật sư, VPĐKĐĐ, công chứng later | Offline / legal |
| Notice defects while viewing | Blog checklists, MG, family | Content / social |
| Get a repair price | Thợ khảo sát, contractor “báo giá” pages | Offline + lead gen |
| Hire a handyman after owning | FixME, Vua Thợ | On-demand services |
| Check an existing contractor quote | CheckNha | AI quote audit (mostly nội thất / after quote exists) |
| Technical structural inspection | Kiểm định xây dựng firms | Paid professional |
| Negotiate price | Self + MG + cost arguments from articles | Informal |

**Evidence gap:** No widely adopted VN consumer app was found whose *primary* job is “estimate repair cost of a house I just viewed, before đặt cọc.” That is **Opportunity (Assumption)**—absence of a product ≠ proven demand.

---

## 2. Direct-ish & adjacent products

### 2.1 FixME — https://fixmeapp.vn/

| | |
|---|---|
| Target | Households needing điện nước, vệ sinh máy lạnh, giúp việc… |
| Core use case | Book verified CTV in ~60s; price shown before work |
| Journey | Choose service → package/time → post job → CTV → pay/rate |
| Pricing | Per service packages (e.g. from ~100–250k stated on site) |
| Strength | Speed, trust process, clear post-ownership jobs |
| Weakness for our JTBD | Wrong moment (after living / already decided), not pre-cọc buying decision |
| Outside product | Still need property purchase decision, legal, multi-trade reno |

### 2.2 Vua Thợ — https://vuatho.com/vi · Play Store listing

| | |
|---|---|
| Target | Broad “need a tradesperson” |
| Core use case | Post job, AI suggests price band, compare thợ quotes |
| Strength | Quote marketplace + AI price hint for *service tickets* |
| Weakness for JTBD | Oriented to hiring work, not buying a house; not legal/deposit workflow |
| Note | AI price estimate exists in ecosystem—users may already associate “ước giá” with calling thợ apps |

### 2.3 CheckNha — https://checknha.vn/

| | |
|---|---|
| Target | Chủ nhà before signing *renovation/interior* contracts |
| Core use case | Upload quote / 3D / contract → AI scores risks & unit prices |
| Journey | Upload file → optional questions → report → ask contractor again |
| Pricing | Preliminary AI free (per site); some Zalo follow-ups may ask contact |
| Strength | No reg for first analysis; stands with homeowner; quote comparison UX is mature |
| Weakness for JTBD | Assumes user **already has a quote**; not optimized for “just left a viewing, no quote yet” |
| Differentiation angle | Complementary later step: our tool → get thợ quote → CheckNha audit. Competing if we pretend to replace quotes. |

### 2.4 Kiểm định xây dựng (example content hub)

Source: https://kiemdinhxaydung.com/kiem-dinh-nha-truoc-mua-ban/

| | |
|---|---|
| Target | Buyers with red flags / high value / old or altered structures |
| Core use case | Engineer survey + technical report |
| Strength | Real expertise, safety |
| Weakness | Cost/time; not used for every viewing; doesn’t produce consumer “negotiation PDF” by default |
| UX pattern | Sales/content → phone booking |

### 2.5 Blog / broker checklists (ReviewNhàSàiGòn, Happyland, Mai Lê, CTY BĐS HN…)

| | |
|---|---|
| Strength | Free, SEO-reachable, culturally localized (ngõ, lộ giới, ngập) |
| Weakness | Static; no priced output; no shareable structured result; no completion analytics |
| What users still do | Copy into Notes; ask humans for money numbers |

### 2.6 Listing / proptech apps (Meeyland, Batdongsan)

| | |
|---|---|
| Strength | Discovery, some quy hoạch / valuation features |
| Weakness | Not a repair inspection workflow for a specific viewed unit’s defects |
| Source example | https://play.google.com/store/apps/details?hl=vi&id=com.meeyland.app |

### 2.7 Informal alternatives (strongest competitors)

1. **Zalo photos → thợ/bạn** — high trust, variable response time.  
2. **Môi giới opinion** — conflict of interest possible (**Assumption** on frequency).  
3. **Facebook group posts** — noisy (Dân Việt evidence on misinformation).  
4. **Mental math from unit-price Google results** — fast, inaccurate.

---

## 3. Global analogues (transfer caution)

US Angi/HomeAdvisor-style match + cost guides serve *homeowners hiring pros*, closer to FixME than to VN pre-cọc.  
US FTHB Reddit coding (prior desk analysis) showed behavioral pay for inspectors, thin stated WTP for apps—**do not** treat as VN proof.

---

## 4. Differentiation opportunities (candidates — not validated)

| Opportunity | Why it might win | Risk |
|---|---|---|
| **Moment:** 0–48h after viewing, before cọc | Underserved vs FixME/CheckNha | Users may not open any app then |
| **Output:** shareable repair range + negotiate talking points | Matches Meeyland-style advice | Seller/MG may dismiss non-thợ numbers |
| **Triage:** urgent vs cosmetic + “needs professional kiểm định” | Bridges DIY checklist and paid engineer | Legal/structural false confidence if poorly worded |
| **Compare 2 houses on same rubric** | Memory is weak across viewings | Requires save/return UX; may be Phase 2+ |
| **Bridge to thợ quote** (export list for quote request) | Complements rather than fights thợ | Becomes lead-gen; trust/brand risk |

**Non-opportunities (do not build as core):**
- Full marketplace for thợ (FixME/Vua Thợ already there)
- Full legal due diligence product (lawyer territory)
- Decorative AI chatbot without priced, shareable artifact

---

## 5. UX patterns worth stealing vs avoiding

| Pattern | From | Steal? |
|---|---|---|
| No login for first value | CheckNha | Yes |
| Upload-first for quotes | CheckNha | Later (H3/quote compare)—not entry MVP unless validating photo path |
| Service grid + package price | FixME | No for buying decision |
| Static long checklist articles | Blogs | Content SEO only; product must be interactive + ranged |
| “AI estimate = real quote” claims | Any hype | **Avoid** |

---

## 6. Conclusion for Phase 1

- **Direct software competitor for pre-cọc repair estimate:** not clearly established in desk scan → space may be open **or** demand is served entirely offline.  
- **Strongest rivals:** informal humans (thợ, bạn, MG) + free checklists + legal fear.  
- **Closest digital cousins:** CheckNha (later in funnel), Vua Thợ AI price hint (different job).  
- **Recommendation:** Position as *decision aid between viewing and deposit*, explicitly **not** a contractor quote and **not** a legal clearance tool. Validate with behavioral metrics before building marketplace features.
