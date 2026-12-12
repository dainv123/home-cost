import { describe, expect, it } from "vitest";
import { decodeShare, encodeShare, shareUrl } from "./share";
import { emptyAnswers, onHouseTypeChange, unansweredItemIds } from "./formRules";

describe("share", () => {
  it("round-trips completer payload", () => {
    let a = emptyAnswers();
    a = onHouseTypeChange(
      {
        ...a,
        city: "hn",
        districtId: "hn-hk",
        access: "restricted",
        areaM2: "80",
        note: "test",
      },
      "townhouse",
    );
    for (const id of unansweredItemIds(a)) a.severityByItemId[id] = "light";
    const q = encodeShare(a);
    expect(q).toBeTruthy();
    const back = decodeShare(q!);
    expect(back?.city).toBe("hn");
    expect(back?.districtId).toBe("hn-hk");
    expect(back?.access).toBe("restricted");
    expect(back?.areaM2).toBe("80");
    const url = shareUrl("https://example.com", "/", a);
    expect(url).toContain("?q=");
  });
});
