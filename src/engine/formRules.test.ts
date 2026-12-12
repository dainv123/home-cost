import { describe, expect, it } from "vitest";
import {
  answeredPct,
  contextReady,
  emptyAnswers,
  isCompleter,
  onHouseTypeChange,
  unansweredItemIds,
} from "./formRules";

function readyMeta() {
  return {
    city: "hn" as const,
    districtId: "hn-cg",
    access: "easy" as const,
    areaM2: "72",
  };
}

describe("formRules", () => {
  it("requires city, district (HN/HCM), access, houseType, area for context", () => {
    const a = emptyAnswers();
    expect(contextReady(a)).toBe(false);
    a.city = "hn";
    a.houseType = "townhouse";
    a.areaM2 = "72";
    expect(contextReady(a)).toBe(false);
    a.districtId = "hn-cg";
    a.access = "easy";
    expect(contextReady(a)).toBe(true);
  });

  it("counts skip toward completion", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange(
      { ...a, ...readyMeta(), city: "hcm", districtId: "hcm-td", areaM2: "60" },
      "apartment",
    );
    for (const id of unansweredItemIds(a)) {
      a.severityByItemId[id] = "skip";
    }
    expect(answeredPct(a)).toBe(100);
    expect(isCompleter(a)).toBe(true);
  });

  it("hides roof item for apartment", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange({ ...a, ...readyMeta(), areaM2: "50" }, "apartment");
    expect(unansweredItemIds(a).includes("8")).toBe(false);
  });
});
