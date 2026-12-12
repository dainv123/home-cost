import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { ITEMS, SITE_RATES, type City } from "./catalog";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const scan = JSON.parse(readFileSync(join(root, "docs/research/price-scan.json"), "utf8"));
const cal = JSON.parse(readFileSync(join(root, "docs/research/price-calibration.json"), "utf8"));

type Obs = {
  itemKey: string;
  city: string;
  low: number | null;
  high: number | null;
  quality: string;
  sourceUrl: string;
  unit: string;
};

const MAJOR_KEYS = [
  "paint_wall_m2",
  "waterproof_wc_m2",
  "waterproof_roof_m2",
  "waterproof_wall_m2",
  "tile_labor_m2",
  "ceiling_gypsum_m2",
  "elec_floor_m2",
  "demo_tile_m2",
  "debris_trip",
] as const;

const CATALOG_MAP: { id: string; key: string; city: City }[] = [
  { id: "17", key: "paint_wall_m2", city: "hn" },
  { id: "17", key: "paint_wall_m2", city: "hcm" },
  { id: "4", key: "waterproof_wc_m2", city: "hn" },
  { id: "4", key: "waterproof_wc_m2", city: "hcm" },
  { id: "8", key: "waterproof_roof_m2", city: "hn" },
  { id: "8", key: "waterproof_roof_m2", city: "hcm" },
  { id: "6", key: "waterproof_wall_m2", city: "hn" },
  { id: "6", key: "waterproof_wall_m2", city: "hcm" },
  { id: "19", key: "tile_labor_m2", city: "hn" },
  { id: "19", key: "tile_labor_m2", city: "hcm" },
  { id: "18", key: "ceiling_gypsum_m2", city: "hn" },
  { id: "18", key: "ceiling_gypsum_m2", city: "hcm" },
  { id: "9", key: "elec_floor_m2", city: "hn" },
  { id: "9", key: "elec_floor_m2", city: "hcm" },
  { id: "1", key: "crack_m2", city: "hn" },
  { id: "1", key: "crack_m2", city: "hcm" },
  { id: "20", key: "door_set", city: "hn" },
  { id: "20", key: "door_set", city: "hcm" },
  { id: "21", key: "fixture_wc_set", city: "hn" },
  { id: "21", key: "fixture_wc_set", city: "hcm" },
];

describe("price-scan dataset", () => {
  it("has schema fields and many observations", () => {
    expect(scan.schemaVersion).toBe(1);
    expect(scan.fetchedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Array.isArray(scan.observations)).toBe(true);
    expect(scan.observations.length).toBeGreaterThanOrEqual(40);
  });

  it("keeps required fields on every observation", () => {
    for (const o of scan.observations as Obs[]) {
      expect(o.itemKey).toBeTruthy();
      expect(o.city).toMatch(/^(hn|hcm|both)$/);
      expect(o.sourceUrl).toBeTruthy();
      expect(o.quality).toMatch(/^(ok|thin|marketing|outlier|exclude)$/);
      expect(o.unit).toBeTruthy();
    }
  });

  it("covers major work types with ≥3 independent usable sources where available", () => {
    const thin: string[] = [];
    for (const key of MAJOR_KEYS) {
      for (const city of ["hn", "hcm"] as const) {
        const rows = (scan.observations as Obs[]).filter(
          (o) =>
            o.itemKey === key &&
            (o.city === city || o.city === "both") &&
            o.quality !== "exclude" &&
            o.quality !== "outlier" &&
            o.quality !== "marketing" &&
            typeof o.low === "number",
        );
        const urls = new Set(rows.map((r) => r.sourceUrl));
        if (urls.size < 3) thin.push(`${key}/${city}=${urls.size}`);
      }
    }
    // Document gaps rather than invent sources — allow a few thin pairs but not most
    expect(thin.length).toBeLessThan(8);
  });

  it("flags Reddit corpus as exclude when empty", () => {
    const reddit = (scan.observations as Obs[]).find((o) =>
      String(o.sourceUrl).includes("reddit"),
    );
    expect(reddit?.quality).toBe("exclude");
  });
});

describe("price-calibration vs catalog", () => {
  it("matches catalog rates to calibrated p25/p75", () => {
    for (const row of CATALOG_MAP) {
      const calRow = cal.cities[row.city][row.key];
      expect(calRow, `${row.key}/${row.city}`).toBeTruthy();
      const item = ITEMS.find((i) => i.id === row.id)!;
      expect(item.rates[row.city].p25).toBe(calRow.p25);
      expect(item.rates[row.city].p75).toBe(calRow.p75);
    }
  });

  it("matches site demo/debris rates to calibration", () => {
    for (const city of ["hn", "hcm"] as const) {
      expect(SITE_RATES.demo[city].p25).toBe(cal.cities[city].demo_tile_m2.p25);
      expect(SITE_RATES.demo[city].p75).toBe(cal.cities[city].demo_tile_m2.p75);
      expect(SITE_RATES.debris[city].p25).toBe(cal.cities[city].debris_trip.p25);
      expect(SITE_RATES.debris[city].p75).toBe(cal.cities[city].debris_trip.p75);
    }
  });

  it("marks thinEvidence when n < 2", () => {
    for (const city of ["hn", "hcm"]) {
      for (const [key, row] of Object.entries(cal.cities[city]) as [
        string,
        { n: number; thinEvidence: boolean },
      ][]) {
        if (row.n < 2) expect(row.thinEvidence, key).toBe(true);
        else expect(row.thinEvidence, key).toBe(false);
      }
    }
  });
});
