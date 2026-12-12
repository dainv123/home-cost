import { describe, expect, it } from "vitest";
import {
  answeredPct,
  contextReady,
  emptyAnswers,
  isCompleter,
  onHouseTypeChange,
  unansweredItemIds,
} from "./formRules";

describe("formRules", () => {
  it("requires city, houseType, area for context", () => {
    const a = emptyAnswers();
    expect(contextReady(a)).toBe(false);
    a.city = "hn";
    a.houseType = "townhouse";
    a.areaM2 = "72";
    expect(contextReady(a)).toBe(true);
  });

  it("counts skip toward completion", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange({ ...a, city: "hcm", areaM2: "60" }, "apartment");
    for (const id of unansweredItemIds(a)) {
      a.severityByItemId[id] = "skip";
    }
    expect(answeredPct(a)).toBe(100);
    expect(isCompleter(a)).toBe(true);
  });

  it("hides roof item for apartment", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange({ ...a, city: "hn", areaM2: "50" }, "apartment");
    expect(unansweredItemIds(a).includes("8")).toBe(false);
  });
});
