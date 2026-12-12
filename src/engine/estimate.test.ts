import { describe, expect, it } from "vitest";
import { CONTINGENCY, ITEMS, SITE_RATES, SUPERVISION } from "../data/catalog";
import { estimate } from "./estimate";
import { emptyAnswers, onHouseTypeChange, unansweredItemIds } from "./formRules";
import { compareQuote } from "./quoteCompare";

function base() {
  return {
    city: "hn" as const,
    districtId: "hn-cg",
    access: "easy" as const,
    areaM2: "72",
    wcCount: "2",
  };
}

function filledTownhouse(overrides: Partial<ReturnType<typeof base>> = {}) {
  let a = emptyAnswers();
  a = onHouseTypeChange({ ...a, ...base(), ...overrides }, "townhouse");
  for (const id of unansweredItemIds(a)) a.severityByItemId[id] = "none";
  return a;
}

describe("estimate", () => {
  it("returns a positive range for heavy paint on townhouse", () => {
    const a = filledTownhouse();
    a.severityByItemId["17"] = "heavy";
    const r = estimate(a);
    expect(r.p75Vnd).toBeGreaterThan(r.p25Vnd);
    expect(r.p25Vnd).toBeGreaterThan(0);
    expect(r.citationUrl).toContain("http");
    expect(r.location.accessFactor).toBe(1);
    expect(r.lines.some((l) => l.id === "demo")).toBe(true);
    expect(r.lines.some((l) => l.id === "contingency")).toBe(true);
    expect(r.scopeCovered.length).toBeGreaterThan(0);
    expect(r.scopeNotCovered.length).toBeGreaterThan(0);
  });

  it("uses maintenance buffer when all OK", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange(
      { ...a, city: "hcm", districtId: "hcm-td", access: "easy", areaM2: "55" },
      "apartment",
    );
    for (const id of unansweredItemIds(a)) a.severityByItemId[id] = "none";
    const r = estimate(a);
    expect(r.usedMaintenanceBuffer).toBe(true);
    expect(r.p75Vnd).toBeGreaterThan(0);
    expect(r.lines.some((l) => l.id === "contingency")).toBe(false);
  });

  it("applies alley access factor without district markup", () => {
    const easy = filledTownhouse({ access: "easy" });
    for (const id of unansweredItemIds(easy)) easy.severityByItemId[id] = "light";
    let alley = emptyAnswers();
    alley = onHouseTypeChange(
      { ...alley, ...base(), access: "alley", districtId: "hcm-q1", city: "hcm" },
      "townhouse",
    );
    for (const id of unansweredItemIds(alley)) alley.severityByItemId[id] = "light";
    const e = estimate(easy);
    const a = estimate(alley);
    expect(a.location.accessFactor).toBe(1.1);
    expect(a.p75Vnd).toBeGreaterThan(e.p75Vnd);
  });

  it("sums line ranges instead of RMS-narrowing", () => {
    const a = filledTownhouse();
    a.severityByItemId["17"] = "heavy";
    a.severityByItemId["19"] = "heavy";
    const r = estimate(a);
    const sumP25 = r.lines.reduce((s, l) => s + l.p25, 0);
    const sumP75 = r.lines.reduce((s, l) => s + l.p75, 0);
    expect(r.p25Vnd).toBe(Math.round(sumP25));
    // Cap may shrink p75 but never below sum when ratio ok
    expect(r.p75Vnd).toBeLessThanOrEqual(Math.round(sumP75) + 1);
    expect(r.p75Vnd).toBeGreaterThanOrEqual(Math.round(sumP25));
  });

  it("prices doors per set and fixtures per WC, not floor m²", () => {
    const a = filledTownhouse({ areaM2: "84", wcCount: "2" });
    a.severityByItemId["20"] = "heavy";
    a.severityByItemId["21"] = "heavy";
    const r = estimate(a);
    const door = r.lines.find((l) => l.id === "20")!;
    const fixture = r.lines.find((l) => l.id === "21")!;
    // 84/28 ≈ 3 doors × HN door p25 3tr
    expect(door.p25).toBeGreaterThanOrEqual(3 * 3_000_000 * 0.99);
    expect(door.p25).toBeLessThanOrEqual(3 * 3_000_000 * 1.01);
    // 2 WC sets × fixture p25
    expect(fixture.p25).toBeGreaterThanOrEqual(2 * 2_250_000 * 0.99);
  });

  it("scales paint by wall area factor", () => {
    const a = filledTownhouse({ areaM2: "50" });
    a.severityByItemId["17"] = "heavy";
    const r = estimate(a);
    const paint = r.lines.find((l) => l.id === "17")!;
    const expected = 50 * 2.2 * 70_000;
    expect(paint.p25).toBeCloseTo(expected, -2);
  });

  it("includes site rates constants used by engine", () => {
    expect(SITE_RATES.demo.hn.p25).toBeGreaterThan(0);
    expect(CONTINGENCY.p25).toBeLessThan(CONTINGENCY.p75);
    expect(SUPERVISION.p25).toBeLessThan(SUPERVISION.p75);
    expect(ITEMS.every((i) => i.rates.hn.p25 > 0 && i.rates.hcm.p25 > 0)).toBe(true);
  });

  it("places a 120 triệu contractor quote in context without tuning to it", () => {
    // Multi-item mid reno: paint + tile + WC leak + elec + water — not a single data-point fit.
    let a = emptyAnswers();
    a = onHouseTypeChange(
      {
        ...a,
        city: "hcm",
        districtId: "hcm-q1",
        access: "easy",
        areaM2: "60",
        wcCount: "2",
      },
      "townhouse",
    );
    for (const id of unansweredItemIds(a)) a.severityByItemId[id] = "none";
    a.severityByItemId["17"] = "heavy";
    a.severityByItemId["19"] = "heavy";
    a.severityByItemId["4"] = "heavy";
    a.severityByItemId["9"] = "light";
    a.severityByItemId["14"] = "light";
    a.severityByItemId["18"] = "light";
    const r = estimate(a);
    const mid = (r.p25Vnd + r.p75Vnd) / 2;
    // Checklist+site scope should land in a contractor-plausible band for partial reno
    expect(mid).toBeGreaterThan(40_000_000);
    expect(mid).toBeLessThan(200_000_000);
    const cmp = compareQuote({
      raw: "120",
      unit: "trieu",
      rangeP25Vnd: r.p25Vnd,
      rangeP75Vnd: r.p75Vnd,
      lines: r.lines,
    });
    // 120tr may be inside, above, or far_above depending on scope — never a parse error
    expect(cmp.error).toBeNull();
    expect(["below", "inside", "above", "far_above"]).toContain(cmp.band);
  });
});
