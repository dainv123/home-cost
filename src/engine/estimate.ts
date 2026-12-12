import {
  CITATION,
  CONTINGENCY,
  CRACK_AREA_FRACTION,
  DOOR_PER_M2,
  ITEMS,
  MAINTENANCE_BUFFER_FACTOR,
  ROOF_AREA_FRACTION,
  SCOPE_COVERED,
  SCOPE_NOT_COVERED,
  SEVERITY_FACTOR,
  SITE_RATES,
  SUPERVISION,
  WALL_AREA_FACTOR,
  WC_M2,
  type ItemGroup,
  type ItemId,
  type LineId,
  type Severity,
} from "../data/catalog";
import { accessCoeff, cityLabel, districtLabel } from "../data/locations";
import type { City } from "../data/catalog";
import {
  parseArea,
  parseFloor,
  parseWc,
  parseYear,
  type Answers,
} from "./formRules";

const CAP_RATIO = 2.5;

export type LineRange = {
  id: LineId;
  group: ItemGroup;
  label: string;
  p25: number;
  p75: number;
};

export type Confidence = "low" | "medium" | "high";

export type LocationEffect = {
  rateCityLabel: string;
  accessLabel: string;
  accessFactor: number;
  notes: string[];
};

export type EstimateResult = {
  p25Vnd: number;
  p75Vnd: number;
  ratioBeforeCap: number;
  capped: boolean;
  citationUrl: string;
  confidence: Confidence;
  flags: { structural: boolean; uncertain: boolean; legal: boolean };
  lines: LineRange[];
  groupTotals: { group: ItemGroup; p25: number; p75: number }[];
  usedMaintenanceBuffer: boolean;
  proInspectIds: ItemId[];
  location: LocationEffect;
  scopeCovered: readonly string[];
  scopeNotCovered: readonly string[];
};

function yearCoeff(year: number | "empty"): number {
  if (year === "empty") return 1;
  if (year < 1980) return 1.12;
  if (year <= 1999) return 1.06;
  if (year <= 2015) return 1.02;
  return 1;
}

function floorCoeff(answers: Answers, itemId: ItemId): number {
  const floor = parseFloor(answers.floorCount) ?? 1;
  if (answers.houseType === "apartment" && floor >= 8) {
    if (["9", "13", "14", "17", "18", "19", "20", "21"].includes(itemId)) return 1.04;
  }
  return 1;
}

function qtyFor(itemId: ItemId, answers: Answers, severity: "light" | "heavy"): number {
  const item = ITEMS.find((row) => row.id === itemId);
  if (!item) return 0;
  const area = parseArea(answers.areaM2) ?? 0;
  const wc = parseWc(answers.wcCount) ?? 1;
  switch (item.qty) {
    case "area": {
      const mode = item.areaMode ?? "floor";
      switch (mode) {
        case "wall":
          return area * WALL_AREA_FACTOR;
        case "crack":
          return area * CRACK_AREA_FRACTION[severity];
        case "roof":
          return area * ROOF_AREA_FRACTION;
        case "floor":
          return area;
        default: {
          const _never: never = mode;
          return _never;
        }
      }
    }
    case "wc":
      return wc * WC_M2;
    case "door":
      return Math.max(2, Math.round(area / DOOR_PER_M2));
    case "fixture":
      return Math.max(1, wc);
    case "none":
      return 0;
    default: {
      const _never: never = item.qty;
      return _never;
    }
  }
}

function moneySeverity(sev: Severity | undefined): "none" | "light" | "heavy" | "skip" | null {
  if (sev === "none" || sev === "light" || sev === "heavy" || sev === "skip") return sev;
  return null;
}

function accessLabel(answers: Answers): string {
  switch (answers.access) {
    case "easy":
      return "Dễ tiếp cận";
    case "alley":
      return "Hẻm hẹp / khó xe (ước tăng khoảng 10%)";
    case "restricted":
      return "Hạn chế giờ xe / nội quy (ước tăng khoảng 6%)";
    case "unknown":
      return "Chưa rõ điều kiện tiếp cận";
    case "":
      return "Chưa chọn";
    default: {
      const _n: never = answers.access;
      return _n;
    }
  }
}

/** Demo area (m²) implied by heavy/light finish & wet work — contractor quotes almost always bill phá dỡ. */
function demoAreaM2(answers: Answers): number {
  const area = parseArea(answers.areaM2) ?? 0;
  const wc = parseWc(answers.wcCount) ?? 1;
  let demo = 0;
  const s = answers.severityByItemId;
  if (s["19"] === "heavy") demo += area * 0.55;
  else if (s["19"] === "light") demo += area * 0.18;
  if (s["17"] === "heavy") demo += area * 0.12;
  else if (s["17"] === "light") demo += area * 0.04;
  if (s["18"] === "heavy") demo += area * 0.2;
  else if (s["18"] === "light") demo += area * 0.06;
  if (s["4"] === "heavy") demo += wc * WC_M2;
  else if (s["4"] === "light") demo += wc * WC_M2 * 0.4;
  if (s["1"] === "heavy") demo += area * 0.08;
  return demo;
}

export function estimate(answers: Answers): EstimateResult {
  const rateCity = (answers.city === "hn" || answers.city === "hcm" ? answers.city : "hcm") as City;
  const aCoeff = accessCoeff(answers.access);
  const y = parseYear(answers.yearBuilt) ?? "empty";
  const lines: LineRange[] = [];
  let skipCount = 0;
  let answered = 0;
  const proInspectIds: ItemId[] = [];
  let structural = false;

  for (const item of ITEMS) {
    const sev = answers.severityByItemId[item.id];
    if (sev === "na" || sev === undefined) continue;
    if (sev === "none" || sev === "light" || sev === "heavy" || sev === "skip") answered += 1;
    if (sev === "skip") skipCount += 1;
    if (sev === "heavy" && item.structuralFlag) {
      structural = true;
      proInspectIds.push(item.id);
    }
    if (sev === "heavy" && (item.group === "structure_leak" || item.group === "wet")) {
      if (!proInspectIds.includes(item.id)) proInspectIds.push(item.id);
    }
    const ms = moneySeverity(sev);
    if (!ms || ms === "none" || ms === "skip") continue;
    if (!item.money) continue;
    // Crack qty already scales by severity band — do not double-discount with 0.4.
    const factor = item.areaMode === "crack" ? 1 : SEVERITY_FACTOR[ms];
    const qty = qtyFor(item.id, answers, ms === "heavy" ? "heavy" : "light");
    const rate = item.rates[rateCity];
    const light = yearCoeff(y) * aCoeff * floorCoeff(answers, item.id);
    let p25 = qty * rate.p25 * factor * light;
    let p75 = qty * rate.p75 * factor * light;
    if (structural && item.structuralFlag && ms === "heavy") {
      p75 *= 1.35;
    }
    lines.push({ id: item.id, group: item.group, label: item.label, p25, p75 });
  }

  let usedMaintenanceBuffer = false;
  if (lines.length === 0) {
    const area = parseArea(answers.areaM2) ?? 0;
    const paint = ITEMS.find((i) => i.id === "17")!;
    const rate = paint.rates[rateCity];
    const p25 = area * rate.p25 * MAINTENANCE_BUFFER_FACTOR * aCoeff;
    const p75 = area * rate.p75 * MAINTENANCE_BUFFER_FACTOR * aCoeff;
    lines.push({
      id: "17",
      group: "finish",
      label: "Đệm bảo trì nhỏ (không thấy hạng mục lớn)",
      p25,
      p75,
    });
    usedMaintenanceBuffer = true;
  } else {
    const demoM2 = demoAreaM2(answers);
    if (demoM2 > 0.5) {
      const demoRate = SITE_RATES.demo[rateCity];
      const light = yearCoeff(y) * aCoeff;
      lines.push({
        id: "demo",
        group: "site_extra",
        label: "Phá dỡ / đục lớp cũ",
        p25: demoM2 * demoRate.p25 * light,
        p75: demoM2 * demoRate.p75 * light,
      });
      const trips = Math.max(1, Math.ceil(demoM2 / 45));
      const debrisRate = SITE_RATES.debris[rateCity];
      lines.push({
        id: "debris",
        group: "site_extra",
        label: "Vận chuyển phế thải",
        p25: trips * debrisRate.p25 * aCoeff,
        p75: trips * debrisRate.p75 * aCoeff,
      });
    }

    const workP25 = lines.reduce((s, l) => s + l.p25, 0);
    const workP75 = lines.reduce((s, l) => s + l.p75, 0);
    lines.push({
      id: "contingency",
      group: "site_extra",
      label: "Dự phòng phát sinh",
      p25: workP25 * CONTINGENCY.p25,
      p75: workP75 * CONTINGENCY.p75,
    });
    const withContP25 = workP25 + workP25 * CONTINGENCY.p25;
    const withContP75 = workP75 + workP75 * CONTINGENCY.p75;
    lines.push({
      id: "supervision",
      group: "site_extra",
      label: "Điều phối / giám sát nhẹ",
      p25: withContP25 * SUPERVISION.p25,
      p75: withContP75 * SUPERVISION.p75,
    });
  }

  // Sum of lines (contractor quotes stack categories; RMS previously understated totals).
  let p25 = lines.reduce((s, l) => s + l.p25, 0);
  let p75 = lines.reduce((s, l) => s + l.p75, 0);
  if (p25 < 0) p25 = 0;

  const ratioBeforeCap = p25 > 0 ? p75 / p25 : 0;
  let capped = false;
  if (p25 > 0 && p75 / p25 > CAP_RATIO) {
    p75 = p25 * CAP_RATIO;
    capped = true;
  }

  const groupMap = new Map<ItemGroup, { p25: number; p75: number }>();
  for (const line of lines) {
    const cur = groupMap.get(line.group) ?? { p25: 0, p75: 0 };
    cur.p25 += line.p25;
    cur.p75 += line.p75;
    groupMap.set(line.group, cur);
  }
  const groupTotals = [...groupMap.entries()].map(([group, v]) => ({ group, ...v }));

  const visibleCount = ITEMS.filter((i) => {
    if (answers.houseType === "apartment" && i.hideIfApartment) return false;
    return true;
  }).length;
  const pct = visibleCount === 0 ? 0 : Math.round((answered / visibleCount) * 100);
  let confidence: Confidence = "medium";
  if (pct < 80 || skipCount >= 3 || structural || answers.access === "unknown") {
    confidence = "low";
  } else if (pct >= 95 && skipCount === 0 && !structural) {
    confidence = "high";
  }

  const notes: string[] = [];
  const dLabel = districtLabel(answers.city, answers.districtId);
  if (dLabel) {
    notes.push(
      `Khu vực bạn chọn: ${dLabel}. Ước tính không đổi giá theo từng quận — chủ yếu theo thành phố và điều kiện vào nhà.`,
    );
  }
  if (aCoeff !== 1) {
    notes.push(`Đã điều chỉnh nhẹ theo điều kiện tiếp cận bạn chọn (×${aCoeff.toLocaleString("vi-VN")}).`);
  }

  return {
    p25Vnd: Math.round(p25),
    p75Vnd: Math.round(p75),
    ratioBeforeCap,
    capped,
    citationUrl: CITATION[rateCity],
    confidence,
    flags: {
      structural,
      uncertain: skipCount > 0 || pct < 100 || answers.access === "unknown",
      legal: true,
    },
    lines,
    groupTotals,
    usedMaintenanceBuffer,
    proInspectIds,
    location: {
      rateCityLabel: cityLabel(rateCity),
      accessLabel: accessLabel(answers),
      accessFactor: aCoeff,
      notes,
    },
    scopeCovered: SCOPE_COVERED,
    scopeNotCovered: SCOPE_NOT_COVERED,
  };
}

export function formatTrieu(vnd: number): string {
  const tr = vnd / 1_000_000;
  if (tr < 10) {
    return tr.toLocaleString("vi-VN", {
      maximumFractionDigits: 1,
      minimumFractionDigits: 0,
    });
  }
  return Math.round(tr).toLocaleString("vi-VN");
}
