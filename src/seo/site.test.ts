import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE_PATH,
  SITE_TAGLINE,
  SITE_URL,
  absoluteUrl,
} from "../../site.config";

describe("site config + SEO artifacts", () => {
  it("keeps rename knobs as single-line constants", () => {
    expect(SITE_NAME.length).toBeGreaterThan(3);
    expect(SITE_URL).toMatch(/^https:\/\//);
    expect(SITE_DESCRIPTION).toMatch(/Hà Nội/);
    expect(SITE_TAGLINE.length).toBeGreaterThan(3);
    expect(absoluteUrl(SITE_OG_IMAGE_PATH)).toBe(`${SITE_URL.replace(/\/$/, "")}${SITE_OG_IMAGE_PATH}`);
  });

  it("ships favicon, OG image, robots and sitemap in public/", () => {
    const pub = join(process.cwd(), "public");
    for (const file of [
      "favicon.svg",
      "favicon-32.png",
      "favicon-16.png",
      "apple-touch-icon.png",
      "icon-192.png",
      "icon-512.png",
      "og.png",
      "robots.txt",
      "sitemap.xml",
      "site.webmanifest",
      "huong-dan-checklist.html",
    ]) {
      const body = readFileSync(join(pub, file), "utf8");
      expect(body.length).toBeGreaterThan(10);
    }
    const robots = readFileSync(join(pub, "robots.txt"), "utf8");
    expect(robots).toContain("Disallow: /*?q=");
    expect(robots).toContain("Sitemap:");
    const sitemap = readFileSync(join(pub, "sitemap.xml"), "utf8");
    expect(sitemap).toContain(`${SITE_URL.replace(/\/$/, "")}/`);
    expect(sitemap).toContain("huong-dan-checklist.html");
  });
});
