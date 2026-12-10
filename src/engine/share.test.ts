import { describe, expect, it } from "vitest";
import { ITEMS } from "../data/catalog";
import { applyNaForHidden, emptyAnswers, isCompleter, itemVisible, type Answers } from "./formRules";
import {
  answersToPayload,
  decodeShare,
  encodeShare,
  payloadHasPii,
  shareUrl,
} from "./share";

/** F03 AC: share payload must not grow PII-shaped fields. */
const ALLOWED_PAYLOAD_KEYS = [
  "v",
  "houseType",
  "city",
  "districtId",
  "areaM2",
  "wcCount",
  "yearBuilt",
  "alleyUnder3m",
  "floorCount",
  "severityByItemId",
] as const;

function complete(): Answers {
  let a: Answers = {
    ...emptyAnswers(),
    houseType: "apartment",
    city: "hcm",
    districtId: "q1",
    areaM2: "68",
    wcCount: "1",
    yearBuilt: "",
    alleyUnder3m: false,
    floorCount: "12",
  };
  a = applyNaForHidden(a);
  for (const item of ITEMS) {
    if (itemVisible(item, "apartment")) a.severityByItemId[item.id] = "light";
  }
  return a;
}

describe("share", () => {
  it("round-trips a completer payload", () => {
    const a = complete();
    expect(isCompleter(a)).toBe(true);
    const q = encodeShare(a);
    expect(q).toBeTruthy();
    const back = decodeShare(q!);
    expect(back?.city).toBe("hcm");
    expect(back?.houseType).toBe("apartment");
    expect(back?.severityByItemId["1"]).toBe("light");
    expect(isCompleter(back!)).toBe(true);
  });

  it("rejects garbage q", () => {
    expect(decodeShare("%%%")).toBeNull();
    expect(decodeShare("abc")).toBeNull();
  });

  it("rejects objects with PII keys", () => {
    expect(payloadHasPii({ v: 1, email: "a@b.c" })).toBe(true);
    expect(payloadHasPii({ v: 1, city: "hn" })).toBe(false);
  });

  it("payload keys stay on the non-PII allowlist", () => {
    const payload = answersToPayload(complete());
    expect(payload).not.toBeNull();
    const keys = Object.keys(payload!).sort();
    expect(keys).toEqual([...ALLOWED_PAYLOAD_KEYS].sort());
  });

  it("shareUrl embeds only the encoded q param", () => {
    const url = shareUrl("https://example.test", "/", complete());
    expect(url).toMatch(/^https:\/\/example\.test\/\?q=[A-Za-z0-9_-]+$/);
    expect(url!.toLowerCase()).not.toMatch(/email|phone|sdt|cccd|address/);
  });
});
