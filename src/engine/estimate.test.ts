import { describe, expect, it } from "vitest";
import { estimate } from "./estimate";
import { emptyAnswers, onHouseTypeChange, unansweredItemIds } from "./formRules";

describe("estimate", () => {
  it("returns a positive range for heavy paint on townhouse", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange({ ...a, city: "hn", areaM2: "72", wcCount: "2" }, "townhouse");
    for (const id of unansweredItemIds(a)) a.severityByItemId[id] = "none";
    a.severityByItemId["17"] = "heavy";
    const r = estimate(a);
    expect(r.p75Vnd).toBeGreaterThan(r.p25Vnd);
    expect(r.p25Vnd).toBeGreaterThan(0);
    expect(r.citationUrl).toContain("http");
  });

  it("uses maintenance buffer when all OK", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange({ ...a, city: "hcm", areaM2: "55" }, "apartment");
    for (const id of unansweredItemIds(a)) a.severityByItemId[id] = "none";
    const r = estimate(a);
    expect(r.usedMaintenanceBuffer).toBe(true);
    expect(r.p75Vnd).toBeGreaterThan(0);
  });
});
