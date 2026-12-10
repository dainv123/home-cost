# home-cost

Checklist và khoảng chi phí sửa **căn đang xem** tại Hà Nội hoặc TP.HCM, **trước đặt cọc**.

Không báo giá thợ. Không thay kiểm định. Không thu email, số điện thoại, CCCD hay ảnh nhà.

```bash
npm install
npm test
npm run dev   # http://127.0.0.1:5173
npm run build # output → dist/
```

Số trên trang là ước tính thị trường / chào thầu web 2026 (có URL nguồn), không cam kết thi công.

## Deploy Cloudflare (Workers Static Assets)

App là static Vite SPA. Repo có `wrangler.toml` (`assets.directory = ./dist`).

### Cách 1 — Workers Builds + Git (đang dùng)

1. Cloudflare → Workers & Pages → project `uoc-tinh-sua-nha` → Settings → Builds.
2. Build command: `npm run build`
3. Deploy command: `npx wrangler deploy` (mặc định Workers Builds)
4. Production branch: `main`
5. Merge / push → Cloudflare build + deploy.

### Cách 2 — CLI local

```bash
npm run deploy
# hoặc: npm run build && npx wrangler deploy
```

Cần `npx wrangler login` hoặc `CLOUDFLARE_API_TOKEN`.
