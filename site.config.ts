/**
 * Single place to rename the product and production origin.
 * Change SITE_NAME / SITE_URL when the public brand or domain is final.
 */
export const SITE_NAME = "Ước tính sửa nhà";
export const SITE_URL = "https://uoc-tinh-sua-nha.workers.dev";

export const SITE_TAGLINE = "Khoảng chi phí sửa trước khi đặt cọc";
export const SITE_DESCRIPTION =
  "Checklist ngắn và khoảng chi phí sửa nhà cũ tại Hà Nội / TP.HCM trước đặt cọc. Không báo giá thợ, không thay kiểm định hay kiểm sổ.";
export const SITE_LOCALE = "vi_VN";
export const SITE_THEME_COLOR = "#0d5244";
export const SITE_BACKGROUND_COLOR = "#f2eee5";
export const SITE_OG_IMAGE_PATH = "/og.png";
export const SITE_TWITTER_HANDLE = ""; // optional @handle when available

export function absoluteUrl(path = "/"): string {
  const base = SITE_URL.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}
