import { describe, expect, it } from "vitest";
import { compareQuote, parseQuoteToVnd } from "./quoteCompare";

describe("quoteCompare", () => {
  it("treats 120.000.000 đồng against ~tens of triệu as a sensible percentage", () => {
    const r = compareQuote({
      raw: "120.000.000",
      unit: "dong",
      rangeP25Vnd: 49_000_000,
      rangeP75Vnd: 58_000_000,
      lines: [
        { id: "1", group: "structure_leak", label: "Nứt", p25: 20_000_000, p75: 30_000_000 },
        { id: "17", group: "finish", label: "Sơn", p25: 8_000_000, p75: 12_000_000 },
      ],
    });
    expect(r.error).toBeNull();
    expect(r.quoteVnd).toBe(120_000_000);
    // mid = 53.5tr → (120-53.5)/53.5 ≈ 124%
    expect(r.pctOfMid).toBeGreaterThan(100);
    expect(r.pctOfMid).toBeLessThan(160);
    expect(r.band).toBe("far_above");
  });

  it("parses triệu unit into đồng", () => {
    expect(parseQuoteToVnd("120", "trieu")).toBe(120_000_000);
    expect(parseQuoteToVnd("120000000", "dong")).toBe(120_000_000);
  });

  it("rejects absurdly small đồng amounts", () => {
    const r = compareQuote({
      raw: "500000",
      unit: "dong",
      rangeP25Vnd: 49_000_000,
      rangeP75Vnd: 58_000_000,
      lines: [],
    });
    expect(r.error).toMatch(/1 triệu/i);
  });

  it("marks inside band when quote sits in range", () => {
    const r = compareQuote({
      raw: "52",
      unit: "trieu",
      rangeP25Vnd: 49_000_000,
      rangeP75Vnd: 58_000_000,
      lines: [],
    });
    expect(r.band).toBe("inside");
    expect(r.pctOfMid).toBeGreaterThan(-10);
    expect(r.pctOfMid).toBeLessThan(10);
  });
});
