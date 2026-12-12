/**
 * Generates favicon PNGs + Open Graph share image (1200×630) from the brand mark.
 * Run: node scripts/generate-seo-assets.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = join(root, "public");
mkdirSync(pub, { recursive: true });

const ACCENT = "#0d5244";
const BG = "#f2eee5";
const CARD = "#fffdf8";
const INK = "#1a1712";

const faviconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Ước tính sửa nhà">
  <rect width="64" height="64" rx="14" fill="${BG}"/>
  <path fill="${ACCENT}" d="M32 10
    C33.1 21.2 42.8 30.9 54 32
    C42.8 33.1 33.1 42.8 32 54
    C30.9 42.8 21.2 33.1 10 32
    C21.2 30.9 30.9 21.2 32 10Z"/>
</svg>`;

writeFileSync(join(pub, "favicon.svg"), faviconSvg);

async function raster(size, out) {
  const buf = await sharp(Buffer.from(faviconSvg)).resize(size, size).png().toBuffer();
  writeFileSync(join(pub, out), buf);
}

await raster(32, "favicon-32.png");
await raster(16, "favicon-16.png");
await raster(180, "apple-touch-icon.png");
await raster(192, "icon-192.png");
await raster(512, "icon-512.png");

const siteName = "Ước tính sửa nhà";
const tagline = "Khoảng chi phí sửa trước khi đặt cọc";
const cities = "Hà Nội · TP.HCM";

const ogSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff7e8"/>
      <stop offset="55%" stop-color="${BG}"/>
      <stop offset="100%" stop-color="#e6ddd0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="64" y="64" width="1072" height="502" rx="28" fill="${CARD}" stroke="#c8bdaa" stroke-width="2"/>
  <circle cx="160" cy="200" r="48" fill="${BG}"/>
  <path fill="${ACCENT}" transform="translate(128 168) scale(1)" d="M32 10
    C33.1 21.2 42.8 30.9 54 32
    C42.8 33.1 33.1 42.8 32 54
    C30.9 42.8 21.2 33.1 10 32
    C21.2 30.9 30.9 21.2 32 10Z"/>
  <text x="240" y="190" font-family="Georgia, 'Times New Roman', serif" font-size="42" font-weight="700" fill="${ACCENT}">${siteName}</text>
  <text x="240" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="48" font-weight="700" fill="${INK}">${tagline}</text>
  <text x="240" y="310" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#4f4a42">${cities} · checklist ngắn · khoảng tiền tham khảo</text>
  <text x="240" y="420" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#4f4a42">Không báo giá thợ · không thay kiểm định / kiểm sổ</text>
  <rect x="240" y="460" width="280" height="56" rx="14" fill="${ACCENT}"/>
  <text x="380" y="496" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#f3fff9">Bắt đầu ước tính</text>
</svg>`;

const ogBuf = await sharp(Buffer.from(ogSvg)).png().toBuffer();
writeFileSync(join(pub, "og.png"), ogBuf);

const meta = await sharp(ogBuf).metadata();
if (meta.width !== 1200 || meta.height !== 630) {
  throw new Error(`og.png must be 1200x630, got ${meta.width}x${meta.height}`);
}

console.log("Wrote favicon set + og.png (1200x630) to public/");
