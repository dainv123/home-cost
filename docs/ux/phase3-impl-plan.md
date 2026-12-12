# Phase 3 implementation plan (short)

**Branch:** `feature/phase3-validation-mvp-55b7`  
**Role:** FE only — follow `docs/ux/*`; no product-scope expansion.

## Restore / adapt
1. Keep Vite + React + Vitest + Wrangler from `package.json` (no new deps).
2. Reuse cited unit rates from pre-removal `catalog.ts` (Hai Phát HN / Ngôi Nhà Hoàn Hảo HCM URLs).
3. Slim to **≤12 items / 4 groups** per UX Decision.
4. Context required fields: city, houseType, areaM2. WC/floor defaulted (**Assumption**).
5. Vertical screens: Landing → Context → Inspect → Result (+ quote sheet, action sheet).
6. Analytics: console + `window` queue first-party events (no third-party SDK).
7. Tests: estimate, formRules, share, analytics helpers.

## Out of scope
Photo AI, accounts, multi-house compare, paywall, marketplace, decorative motion.
