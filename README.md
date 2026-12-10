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

## Deploy Cloudflare Pages

App là static Vite (không cần Functions / env).

### Cách 1 — Connect Git (khuyên dùng)

1. Merge PR vào `main` (hoặc chọn branch production bạn muốn).
2. Vào [Cloudflare Dashboard → Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) → **Create** → **Pages** → **Connect to Git**.
3. Authorize GitHub, chọn repo `dainv123/home-cost`.
4. Build settings:

| Field | Value |
| --- | --- |
| Framework preset | React (Vite) hoặc None |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` (để trống) |
| Environment variables | không cần |

5. **Save and Deploy** → URL dạng `https://<project>.pages.dev`.
6. (Tuỳ chọn) Custom domain: Pages project → **Custom domains** → Add.

Sau đó mỗi push `main` = production; branch/PR = preview URL.

### Cách 2 — CLI (một lần / CI)

```bash
npm run build
npx wrangler pages deploy dist --project-name=uoc-tinh-sua-nha
```

Cần đăng nhập Cloudflare (`npx wrangler login`) hoặc token `CLOUDFLARE_API_TOKEN` có quyền Pages.
