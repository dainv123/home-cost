import { describe, expect, it } from "vitest";
import { NEXT_STEP_OPTIONS } from "../components/NextStepChoices";
import { t } from "./vi";

describe("MVP F05–F07 copy contracts", () => {
  it("legal and structure CTAs require pre-deposit wording", () => {
    expect(t("flag.legal.cta")).toMatch(/trước đặt cọc/i);
    expect(t("flag.structure.cta")).toMatch(/trước đặt cọc/i);
  });

  it("exposes at least three next-step choices without buy/sell advice", () => {
    expect(NEXT_STEP_OPTIONS.length).toBeGreaterThanOrEqual(3);
    for (const opt of NEXT_STEP_OPTIONS) {
      const label = t(opt.labelKey);
      expect(label.length).toBeGreaterThan(0);
      expect(label).not.toMatch(/nên mua|không nên mua|phải mua|bắt buộc mua/i);
    }
    expect(t("next.hint")).toMatch(/không bảo bạn nên mua/i);
  });

  it("cash buffer copy is labeled as assumption and not cash-to-close", () => {
    const note = t("buffer.note", { pct: 15 });
    expect(note).toMatch(/\[assumption\]/i);
    expect(note).not.toMatch(/loan estimate|cash-to-close đầy đủ/i);
  });
});
