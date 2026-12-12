import { writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import {
  SITE_DESCRIPTION,
  SITE_LOCALE,
  SITE_NAME,
  SITE_OG_IMAGE_PATH,
  SITE_TAGLINE,
  SITE_THEME_COLOR,
  SITE_URL,
  absoluteUrl,
} from "./site.config";

function escapeAttr(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function writeSeoFiles() {
  const base = SITE_URL.replace(/\/$/, "");
  const lastmod = new Date().toISOString().slice(0, 10);
  const pub = join(process.cwd(), "public");
  writeFileSync(
    join(pub, "robots.txt"),
    `User-agent: *
Allow: /
Allow: /huong-dan-checklist.html
Disallow: /*?q=
Disallow: /*&q=

Sitemap: ${base}/sitemap.xml
`,
  );
  writeFileSync(
    join(pub, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${base}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${base}/huong-dan-checklist.html</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
`,
  );
  writeFileSync(
    join(pub, "site.webmanifest"),
    `${JSON.stringify(
      {
        name: SITE_NAME,
        short_name: SITE_NAME,
        description: SITE_DESCRIPTION,
        start_url: "/",
        display: "standalone",
        background_color: "#f2eee5",
        theme_color: SITE_THEME_COLOR,
        lang: "vi",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
        ],
      },
      null,
      2,
    )}\n`,
  );
  writeFileSync(
    join(pub, "huong-dan-checklist.html"),
    buildGuideHtml(SITE_URL, SITE_NAME),
  );
}

function buildGuideHtml(siteUrl: string, siteName: string): string {
  const base = siteUrl.replace(/\/$/, "");
  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hướng dẫn checklist xem nhà cũ trước đặt cọc — ${escapeAttr(siteName)}</title>
    <meta name="description" content="Gợi ý checklist xem nhà cũ (nứt, thấm, điện nước, hoàn thiện) trước đặt cọc tại Hà Nội / TP.HCM — bổ sung cho công cụ ước khoảng chi phí sửa." />
    <link rel="canonical" href="${escapeAttr(base)}/huong-dan-checklist.html" />
    <meta name="theme-color" content="${escapeAttr(SITE_THEME_COLOR)}" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&family=Fraunces:opsz,wght@9..144,700&display=swap" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&family=Fraunces:opsz,wght@9..144,700&display=swap" media="print" onload="this.media='all'" />
    <style>
      :root { --bg:#f2eee5; --ink:#1a1712; --muted:#4f4a42; --accent:#0d5244; --card:#fffdf8; --line:#c8bdaa; }
      *{box-sizing:border-box} body{margin:0;font-family:"Be Vietnam Pro",system-ui,sans-serif;color:var(--ink);background:linear-gradient(180deg,var(--bg),#e6ddd0);line-height:1.55}
      main{width:min(720px,100%);margin:0 auto;padding:28px 16px 64px}
      h1,h2{font-family:Fraunces,Georgia,serif;letter-spacing:-0.02em;line-height:1.25}
      h1{font-size:clamp(1.6rem,4vw,2rem)} h2{font-size:1.25rem;margin-top:1.75rem}
      p,li{color:var(--muted)} a{color:var(--accent)}
      .card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px 16px;margin:16px 0}
      .brand{font-family:Fraunces,Georgia,serif;font-weight:700;color:var(--accent)}
      .meta{text-transform:uppercase;letter-spacing:0.06em;font-size:0.75rem;color:var(--muted)}
      .note{font-size:0.92rem;border-left:3px solid var(--accent);padding-left:12px}
    </style>
  </head>
  <body>
    <main>
      <p class="meta">Hướng dẫn · Hà Nội / TP.HCM</p>
      <p class="brand"><a href="/">${escapeAttr(siteName)}</a></p>
      <h1>Checklist xem nhà cũ trước đặt cọc</h1>
      <p>Trang này tóm các điểm thường được nhắc khi xem nhà cũ trước đặt cọc (nứt, thấm, điện nước, hoàn thiện). Dùng cùng <a href="/">công cụ ước khoảng chi phí sửa</a> — không thay khảo sát thợ hay kiểm tra pháp lý.</p>
      <div class="card note">Hướng dẫn công khai khi mua nhà cũ thường nhấn kiểm tra pháp lý (sổ, chủ sở hữu, thế chấp, quy hoạch) <strong>trước</strong> đặt cọc; checklist sửa chữa chỉ là một phần quyết định.</div>
      <h2>Trước và trong lúc xem</h2>
      <ul>
        <li>Nên xem đủ điều kiện ánh sáng; nếu được, xem thêm sau mưa để dễ nhận thấm / dột.</li>
        <li>Ghi lại vị trí hẻm, khả năng xe vào, nội quy giờ thi công — ảnh hưởng chi phí vận chuyển.</li>
        <li>Chụp ảnh / ghi chú từng vấn đề để hỏi thợ hoặc thương lượng sau.</li>
      </ul>
      <h2>Kết cấu và thấm</h2>
      <ul>
        <li>Nứt chéo qua tường/cột, sàn võng, cửa lệch, nghiêng — dấu hiệu nên nhờ kiểm định / thợ khảo sát.</li>
        <li>Trần loang, chân tường ẩm, mùi ẩm; thấm tái diễn sau mưa.</li>
        <li>Mái / sân thượng đọng nước hoặc nhỏ giọt xuống tầng dưới (nhà phố).</li>
        <li>Thấm khu vực dưới WC xuống tầng dưới.</li>
      </ul>
      <h2>Điện và nước</h2>
      <ul>
        <li>Tủ điện, aptomat tụt, ổ cháy xém, dây nóng / lộ.</li>
        <li>Áp lực nước yếu ở nhiều điểm; thoát chậm hoặc nghi rò.</li>
      </ul>
      <h2>Hoàn thiện và khu ướt</h2>
      <ul>
        <li>Sơn bong / phồng (đặc biệt kèm tường ẩm).</li>
        <li>Trần võng thẩm mỹ, gạch sàn bong, cửa mối / hỏng khóa.</li>
        <li>Thiết bị bếp / WC hỏng, rò nước hoặc nghi rò gas.</li>
      </ul>
      <h2>Sau khi xem</h2>
      <ol>
        <li>Đánh dấu mức Ổn / Nhẹ / Nặng / Chưa rõ trên <a href="/">checklist ước tính</a>.</li>
        <li>Dùng khoảng tiền tham khảo để hỏi thợ khảo sát hoặc thương lượng nhẹ — không coi là báo giá thi công.</li>
        <li>Chỉ đặt cọc khi đã rõ pháp lý và chấp nhận rủi ro sửa chữa còn lại.</li>
      </ol>
      <p><a href="/">Quay lại trang ước tính</a></p>
    </main>
  </body>
</html>`;
}

function buildJsonLd(): string {
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    description: SITE_DESCRIPTION,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    inLanguage: "vi",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "VND",
    },
    areaServed: [
      { "@type": "City", name: "Hà Nội" },
      { "@type": "City", name: "Hồ Chí Minh" },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Đây có phải báo giá thợ không?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Không. Đây là khoảng tham khảo từ checklist bạn chọn và đơn giá công bố trên web — không cam kết thi công.",
        },
      },
      {
        "@type": "Question",
        name: "Ứng dụng hỗ trợ những thành phố nào?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hiện có bảng đơn giá tham khảo cho Hà Nội và TP.HCM. Các thành phố chưa có bảng đơn giá dẫn nguồn chưa mở trong ứng dụng.",
        },
      },
      {
        "@type": "Question",
        name: "Có cần tạo tài khoản không?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Không. Bạn làm checklist trên trình duyệt, khoảng 3–6 phút, không cần đăng ký.",
        },
      },
      {
        "@type": "Question",
        name: "Ứng dụng có thay kiểm sổ / kiểm định không?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Không. Trước đặt cọc bạn vẫn cần tự đối chiếu sổ, chủ sở hữu, thế chấp, quy hoạch và thuê khảo sát khi có dấu hiệu nặng.",
        },
      },
    ],
  };

  return `${JSON.stringify(app)}\n${JSON.stringify(faq)}`;
}

/** Static landing markup for crawlers (React replaces #root after JS loads). */
export function landingPrerenderHtml(): string {
  return `
<a class="skip" href="#main">Bỏ qua nội dung</a>
<p class="meta">Hà Nội / TP.HCM · nhà cũ</p>
<p class="brand">${escapeAttr(SITE_NAME)}</p>
<h1 id="main" class="display">${escapeAttr(SITE_TAGLINE)}</h1>
<p class="lede">Checklist ngắn → khoảng tiền tham khảo → sao chép gửi người thân hoặc môi giới.</p>
<p class="muted">Không cần tài khoản · khoảng 3–6 phút</p>
<section aria-labelledby="seo-how">
  <h2 id="seo-how">Cách ước khoảng chi phí sửa nhà cũ trước đặt cọc</h2>
  <p>Sau khi xem nhà, nhiều người còn phân vân tiền sửa trước khi đặt cọc. Công cụ này giúp bạn đánh dấu những gì đã thấy (nứt, thấm, điện nước, hoàn thiện), rồi nhận <strong>khoảng thấp–cao</strong> theo đơn giá tham khảo công bố cho Hà Nội / TP.HCM — không phải báo giá thợ.</p>
  <ol>
    <li>Chọn thành phố, quận gần đúng, điều kiện vào nhà và diện tích.</li>
    <li>Chấm nhanh các hạng mục: Ổn / Nhẹ / Nặng / Chưa rõ.</li>
    <li>Xem khoảng tiền, sao chép link gửi người thân hoặc môi giới.</li>
  </ol>
</section>
<section aria-labelledby="seo-check">
  <h2 id="seo-check">Checklist xem nhà cũ nên để ý</h2>
  <p>Nội dung gợi ý từ các checklist công khai khi xem nhà trước đặt cọc: xem đủ ánh sáng / sau mưa nếu được; chú ý nứt chéo, thấm trần–chân tường, mái dột, tủ điện–ổ cắm, áp lực và thoát nước, sơn–sàn–cửa, khu bếp/WC.</p>
  <p><a href="/huong-dan-checklist.html">Đọc hướng dẫn checklist chi tiết</a></p>
</section>
<section aria-labelledby="seo-faq">
  <h2 id="seo-faq">Câu hỏi thường gặp</h2>
  <h3>Đây có phải báo giá thợ không?</h3>
  <p>Không. Đây là khoảng tham khảo từ checklist và đơn giá công bố trên web.</p>
  <h3>Ứng dụng hỗ trợ những thành phố nào?</h3>
  <p>Hà Nội và TP.HCM — nơi đang có bảng đơn giá tham khảo trong ứng dụng.</p>
  <h3>Có cần tạo tài khoản không?</h3>
  <p>Không. Làm trên trình duyệt, không thu email hay số điện thoại để dùng checklist.</p>
  <h3>Có thay kiểm sổ / kiểm định không?</h3>
  <p>Không. Pháp lý và khảo sát kỹ thuật vẫn do bạn tự làm hoặc thuê chuyên môn.</p>
</section>
`.trim();
}

export function siteHtmlPlugin(): Plugin {
  return {
    name: "site-html-meta",
    async configResolved() {
      await writeSeoFiles();
    },
    transformIndexHtml(html) {
      const ogImage = absoluteUrl(SITE_OG_IMAGE_PATH);
      const canonical = absoluteUrl("/");
      const title = `${SITE_NAME} — ${SITE_TAGLINE}`;
      const jsonLd = buildJsonLd();
      const [appLd, faqLd] = jsonLd.split("\n");

      const headExtras = `
    <title>${escapeAttr(title)}</title>
    <meta name="description" content="${escapeAttr(SITE_DESCRIPTION)}" />
    <meta name="theme-color" content="${escapeAttr(SITE_THEME_COLOR)}" />
    <link rel="canonical" href="${escapeAttr(canonical)}" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
    <link rel="icon" href="/favicon-16.png" type="image/png" sizes="16x16" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
    <link rel="manifest" href="/site.webmanifest" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${escapeAttr(SITE_LOCALE)}" />
    <meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />
    <meta property="og:title" content="${escapeAttr(title)}" />
    <meta property="og:description" content="${escapeAttr(SITE_DESCRIPTION)}" />
    <meta property="og:url" content="${escapeAttr(canonical)}" />
    <meta property="og:image" content="${escapeAttr(ogImage)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeAttr(`${SITE_NAME} — ${SITE_TAGLINE}`)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(title)}" />
    <meta name="twitter:description" content="${escapeAttr(SITE_DESCRIPTION)}" />
    <meta name="twitter:image" content="${escapeAttr(ogImage)}" />
    <script type="application/ld+json">${appLd}</script>
    <script type="application/ld+json">${faqLd}</script>
`.trim();

      let next = html
        .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
        .replace(/<meta\s+name="description"[^>]*>\s*/i, "")
        .replace("</head>", `    ${headExtras}\n  </head>`);

      // Inject crawlable landing into #root if empty
      next = next.replace(
        /<div id="root"><\/div>/,
        `<div id="root">\n${landingPrerenderHtml()}\n    </div>`,
      );

      return next;
    },
  };
}
