/**
 * Derive catalog p25/p75 from docs/research/price-scan.json.
 * Method: for each (itemKey, city), take independent sources' midpoints;
 * p25 = Q1 of observation lows (or median of lows if n<4);
 * p75 = Q3 of observation highs (or median of highs if n<4).
 * If n < 2: flag thinEvidence and widen ±20% around the single mid.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const scan = JSON.parse(readFileSync(join(root, "docs/research/price-scan.json"), "utf8"));

function quantile(sorted, q) {
  if (sorted.length === 0) return null;
  if (sorted.length === 1) return sorted[0];
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return sorted[lo];
  return sorted[lo] * (hi - pos) + sorted[hi] * (pos - lo);
}

function calibrate(itemKey, city) {
  const rows = scan.observations.filter(
    (o) =>
      o.itemKey === itemKey &&
      (o.city === city || o.city === "both") &&
      o.quality !== "exclude" &&
      o.quality !== "outlier" &&
      o.quality !== "marketing" &&
      typeof o.low === "number" &&
      typeof o.high === "number",
  );
  // Dedupe by sourceUrl
  const seen = new Set();
  const uniq = [];
  for (const r of rows) {
    const k = `${r.sourceUrl}|${r.unit}|${r.low}|${r.high}`;
    if (seen.has(k)) continue;
    seen.add(k);
    uniq.push(r);
  }
  const lows = uniq.map((r) => r.low).sort((a, b) => a - b);
  const highs = uniq.map((r) => r.high).sort((a, b) => a - b);
  const n = uniq.length;
  let p25;
  let p75;
  let thinEvidence = n < 2;
  if (n === 0) {
    return { p25: null, p75: null, n: 0, thinEvidence: true, sources: [] };
  }
  if (n === 1) {
    const mid = (lows[0] + highs[0]) / 2;
    p25 = Math.round(mid * 0.8);
    p75 = Math.round(mid * 1.2);
    thinEvidence = true;
  } else if (n < 4) {
    p25 = Math.round(quantile(lows, 0.5));
    p75 = Math.round(quantile(highs, 0.5));
  } else {
    p25 = Math.round(quantile(lows, 0.25));
    p75 = Math.round(quantile(highs, 0.75));
  }
  if (p75 < p25) [p25, p75] = [p75, p25];
  return {
    p25,
    p75,
    n,
    thinEvidence,
    sources: uniq.map((r) => r.sourceUrl),
  };
}

const ITEM_KEYS = [
  "paint_wall_m2",
  "waterproof_wc_m2",
  "waterproof_roof_m2",
  "waterproof_wall_m2",
  "tile_labor_m2",
  "ceiling_gypsum_m2",
  "elec_floor_m2",
  "water_floor_m2",
  "crack_m2",
  "demo_tile_m2",
  "debris_trip",
  "door_set",
  "fixture_wc_set",
];

const out = { method: scan.calibrationMethod, fetchedAt: scan.fetchedAt, cities: {} };
for (const city of ["hn", "hcm"]) {
  out.cities[city] = {};
  for (const key of ITEM_KEYS) {
    out.cities[city][key] = calibrate(key, city);
  }
}

writeFileSync(join(root, "docs/research/price-calibration.json"), `${JSON.stringify(out, null, 2)}\n`);
console.log(JSON.stringify(out, null, 2));
