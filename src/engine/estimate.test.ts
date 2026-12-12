import { describe, expect, it } from "vitest";
import { estimate } from "./estimate";
import { emptyAnswers, onHouseTypeChange, unansweredItemIds } from "./formRules";

function base() {
  return {
    city: "hn" as const,
    districtId: "hn-cg",
    access: "easy" as const,
    areaM2: "72",
    wcCount: "2",
  };
}

describe("estimate", () => {
  it("returns a positive range for heavy paint on townhouse", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange({ ...a, ...base() }, "townhouse");
    for (const id of unansweredItemIds(a)) a.severityByItemId[id] = "none";
    a.severityByItemId["17"] = "heavy";
    const r = estimate(a);
    expect(r.p75Vnd).toBeGreaterThan(r.p25Vnd);
    expect(r.p25Vnd).toBeGreaterThan(0);
    expect(r.citationUrl).toContain("http");
    expect(r.location.accessFactor).toBe(1);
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
  });

  it("applies alley access factor without district markup", () => {
    let easy = emptyAnswers();
    easy = onHouseTypeChange({ ...easy, ...base(), access: "easy" }, "townhouse");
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
});
