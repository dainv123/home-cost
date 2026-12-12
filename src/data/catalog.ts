/**
 * Unit rates calibrated from docs/research/price-scan.json
 * (median/IQR of independent contractor lists — see price-calibration.json).
 * Do not invent bands; thinEvidence items keep wider ranges in the scan notes.
 */

export type HouseType = "apartment" | "townhouse";
/** Cities with cited unit-rate tables only. */
export type City = "hn" | "hcm";
/** User-facing severity. `skip` = Không rõ (counts as answered). Hidden items use engine `na`. */
export type Severity = "none" | "light" | "heavy" | "skip" | "na";
export type QtyKind = "area" | "wc" | "door" | "fixture" | "none";

export type ItemGroup = "structure_leak" | "electric_water" | "finish" | "wet" | "site_extra";

export type ItemId =
  | "1"
  | "4"
  | "6"
  | "8"
  | "9"
  | "13"
  | "14"
  | "17"
  | "18"
  | "19"
  | "20"
  | "21";

/** Synthetic money lines added by the engine (not checklist rows). */
export type AddonLineId = "demo" | "debris" | "contingency" | "supervision";

export type LineId = ItemId | AddonLineId;

export const CITATION = {
  hn: "https://thaisonhai.vn/bang-gia-sua-nha-tron-goi/",
  hcm: "https://lenguyen.vn/bang-gia-sua-chua-nha/",
} as const;

export const SEVERITY_FACTOR: Record<"none" | "light" | "heavy" | "skip", number> = {
  none: 0,
  light: 0.4,
  heavy: 1,
  skip: 0,
};

export const WC_M2 = 4;

/** Wall/ceiling work uses floor × factor (typical room wall+ceil vs floor). Assumption. */
export const WALL_AREA_FACTOR = 2.2;

/** Localized crack treatment as fraction of floor area. Assumption. */
export const CRACK_AREA_FRACTION = { light: 0.12, heavy: 0.35 } as const;

/** Roof / terrace waterproofing as fraction of floor. Assumption. */
export const ROOF_AREA_FRACTION = 0.45;

/** Approx doors from floor area when user did not count doors. Assumption. */
export const DOOR_PER_M2 = 28;

export type CityRate = { p25: number; p75: number };

export type CatalogItem = {
  id: ItemId;
  group: ItemGroup;
  label: string;
  qty: QtyKind;
  money: boolean;
  hideIfApartment?: boolean;
  structuralFlag?: boolean;
  /** When set, qty uses wall/crack/roof factors in the engine. */
  areaMode?: "floor" | "wall" | "crack" | "roof";
  rates: Record<City, CityRate>;
};

/** Calibrated 2026-12-12 from docs/research/price-calibration.json */
const hnCrack: CityRate = { p25: 300_000, p75: 425_000 };
const hcmCrack: CityRate = { p25: 290_000, p75: 490_000 };
const hnWcLeak: CityRate = { p25: 180_000, p75: 350_000 };
const hcmWcLeak: CityRate = { p25: 200_000, p75: 380_000 };
const hnWallLeak: CityRate = { p25: 100_000, p75: 220_000 };
const hcmWallLeak: CityRate = { p25: 105_000, p75: 220_000 };
const hnRoof: CityRate = { p25: 120_000, p75: 280_000 };
const hcmRoof: CityRate = { p25: 140_000, p75: 300_000 };
const hnElec: CityRate = { p25: 135_000, p75: 265_000 };
const hcmElec: CityRate = { p25: 160_000, p75: 300_000 };
const hnWater: CityRate = { p25: 75_000, p75: 170_000 };
const hcmWater: CityRate = { p25: 87_500, p75: 195_000 };
const hnPaint: CityRate = { p25: 70_000, p75: 120_000 };
const hcmPaint: CityRate = { p25: 77_500, p75: 152_500 };
const hnCeil: CityRate = { p25: 170_000, p75: 300_000 };
const hcmCeil: CityRate = { p25: 190_000, p75: 340_000 };
const hnTile: CityRate = { p25: 120_000, p75: 220_000 };
const hcmTile: CityRate = { p25: 130_000, p75: 240_000 };
const hnDoor: CityRate = { p25: 3_000_000, p75: 6_000_000 };
const hcmDoor: CityRate = { p25: 2_900_000, p75: 6_500_000 };
const hnFixture: CityRate = { p25: 2_250_000, p75: 7_000_000 };
const hcmFixture: CityRate = { p25: 2_350_000, p75: 8_250_000 };

/** Site extras — calibrated separately; not checklist items. */
export const SITE_RATES = {
  demo: {
    hn: { p25: 50_000, p75: 120_000 } satisfies CityRate,
    hcm: { p25: 60_000, p75: 150_000 } satisfies CityRate,
  },
  debris: {
    hn: { p25: 750_000, p75: 1_450_000 } satisfies CityRate,
    hcm: { p25: 900_000, p75: 1_800_000 } satisfies CityRate,
  },
} as const;

/** Contingency on sum of work lines (before contingency/supervision). Assumption from contractor practice 10–20%. */
export const CONTINGENCY = { p25: 0.12, p75: 0.18 } as const;

/** Light supervision / điều phối on work+contingency. Assumption. */
export const SUPERVISION = { p25: 0.03, p75: 0.05 } as const;

/** 12 MVP items — rates from price-scan calibration. */
export const ITEMS: CatalogItem[] = [
  {
    id: "1",
    group: "structure_leak",
    label: "Nứt chéo / nghiêng / sàn võng",
    qty: "area",
    areaMode: "crack",
    money: true,
    structuralFlag: true,
    rates: { hn: hnCrack, hcm: hcmCrack },
  },
  {
    id: "6",
    group: "structure_leak",
    label: "Trần loang / chân tường ẩm",
    qty: "area",
    areaMode: "floor",
    money: true,
    rates: { hn: hnWallLeak, hcm: hcmWallLeak },
  },
  {
    id: "8",
    group: "structure_leak",
    label: "Mái dột / sân thượng thấm",
    qty: "area",
    areaMode: "roof",
    money: true,
    hideIfApartment: true,
    rates: { hn: hnRoof, hcm: hcmRoof },
  },
  {
    id: "9",
    group: "electric_water",
    label: "Tủ điện / aptomat / ổ cắm",
    qty: "area",
    areaMode: "floor",
    money: true,
    rates: { hn: hnElec, hcm: hcmElec },
  },
  {
    id: "13",
    group: "electric_water",
    label: "Áp lực nước yếu",
    qty: "wc",
    money: true,
    rates: { hn: hnWater, hcm: hcmWater },
  },
  {
    id: "14",
    group: "electric_water",
    label: "Thoát nước chậm / nghi rò",
    qty: "wc",
    money: true,
    rates: { hn: hnWater, hcm: hcmWater },
  },
  {
    id: "17",
    group: "finish",
    label: "Sơn bong / tường xấu",
    qty: "area",
    areaMode: "wall",
    money: true,
    rates: { hn: hnPaint, hcm: hcmPaint },
  },
  {
    id: "18",
    group: "finish",
    label: "Trần ố / võng (thẩm mỹ)",
    qty: "area",
    areaMode: "wall",
    money: true,
    rates: { hn: hnCeil, hcm: hcmCeil },
  },
  {
    id: "19",
    group: "finish",
    label: "Gạch / sàn bong",
    qty: "area",
    areaMode: "floor",
    money: true,
    rates: { hn: hnTile, hcm: hcmTile },
  },
  {
    id: "20",
    group: "wet",
    label: "Cửa mối / hỏng",
    qty: "door",
    money: true,
    rates: { hn: hnDoor, hcm: hcmDoor },
  },
  {
    id: "4",
    group: "wet",
    label: "Thấm WC xuống dưới",
    qty: "wc",
    money: true,
    rates: { hn: hnWcLeak, hcm: hcmWcLeak },
  },
  {
    id: "21",
    group: "wet",
    label: "Thiết bị WC / bếp hỏng",
    qty: "fixture",
    money: true,
    rates: { hn: hnFixture, hcm: hcmFixture },
  },
];

export const GROUP_ORDER: ItemGroup[] = [
  "structure_leak",
  "electric_water",
  "finish",
  "wet",
  "site_extra",
];

export const GROUP_LABEL: Record<ItemGroup, string> = {
  structure_leak: "Kết cấu & thấm",
  electric_water: "Điện & nước",
  finish: "Hoàn thiện",
  wet: "Bếp & WC",
  site_extra: "Phá dỡ & dự phòng",
};

/** Small buffer when all OK — UX Assumption. Uses lowest paint band × 0.15 × area proxy in engine. */
export const MAINTENANCE_BUFFER_FACTOR = 0.15;

export const SCOPE_COVERED = [
  "Nhân công và vật tư phổ thông cho hạng mục bạn chọn Nhẹ/Nặng",
  "Phá dỡ lớp cũ liên quan (khi có hạng mục nặng như gạch, sơn, WC thấm)",
  "Vận chuyển phế thải cơ bản (theo chuyến ước)",
  "Dự phòng phát sinh thường gặp và phần điều phối nhẹ",
] as const;

export const SCOPE_NOT_COVERED = [
  "Nội thất cao cấp, tủ bếp đóng mới, thiết bị nhập khẩu",
  "Xây mới / cơi nới / thay đổi kết cấu lớn",
  "Giàn giáo cao tầng, xin phép riêng, VAT (nếu thợ kê riêng)",
  "Khảo sát / kiểm định kỹ thuật độc lập",
] as const;
