# home-cost

Checklist ngắn và **khoảng chi phí sửa** căn đang xem tại Hà Nội / TP.HCM, **trước đặt cọc**.

Không báo giá thợ. Không thay kiểm định / kiểm sổ. Không thu email, SĐT, CCCD.

## Docs

- Research: `docs/research/`
- UX: `docs/ux/`
- Agent rules: `.cursor/rules/product-discovery.mdc`

## Develop

```bash
npm install
npm test
npm run typecheck
npm run build
npm run dev   # http://127.0.0.1:5173
```

Đơn giá tái sử dụng từ catalog có URL nguồn (HN/HCM). Sai số lớn.

## Site name / domain

Rename in one place: `site.config.ts` (`SITE_NAME`, `SITE_URL`). Build injects title, meta, Open Graph, JSON-LD, `robots.txt`, and `sitemap.xml` from those values.

```bash
npm run generate:seo-assets   # favicon PNGs + og.png 1200×630
npm run build
```

Share links with `?q=` are `noindex` (personal checklist state).

## Deploy

Cloudflare Worker static assets (`wrangler.toml` → `dist/`).

```bash
npm run deploy
```

