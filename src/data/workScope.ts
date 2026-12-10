import type { ItemId, QtyKind } from "./catalog";

/** Typical work + materials behind each priced checklist item (market estimate, not a quote). */
export const WORK_SCOPE: Record<
  ItemId,
  { work: string; materials: string; unit: "m2" | "wc" | "note" }
> = {
  "1": {
    work: "Khảo sát nứt chéo, trám/ép keo, hoàn thiện lại góc cửa",
    materials: "Vữa chống nứt / epoxy, lưới, primer, sơn tường",
    unit: "m2",
  },
  "2": {
    work: "Theo dõi lún/nghiêng; gia cố nền hoặc tường nếu nặng (ước thị trường)",
    materials: "Bê tông cốt thép / micromole (tùy hiện trạng)",
    unit: "m2",
  },
  "3": {
    work: "Gia cố / thay đoạn sàn võng, cân lại mặt sàn",
    materials: "Thép, bê tông nhẹ, ván khuôn, lớp hoàn thiện sàn",
    unit: "m2",
  },
  "4": {
    work: "Đục lớp WC, chống thấm lại, lát lại khu vực thấm xuống dưới",
    materials: "Màng/chống thấm gốc xi măng, keo chít mạch, gạch WC",
    unit: "wc",
  },
  "5": {
    work: "Chống thấm ban công / sân thượng, xử lý cổ ống",
    materials: "Màng chống thấm, sơn PU/acrylic, keo silicone",
    unit: "m2",
  },
  "6": {
    work: "Cạo lớp loang trần, xử lý ẩm, sơn lại",
    materials: "Sơn chống ẩm, bột bả, sơn trần",
    unit: "m2",
  },
  "7": {
    work: "Xử lý chân tường ẩm, quét chống thấm chân tường",
    materials: "Chống thấm tinh thể / gốc bitum, vữa, sơn",
    unit: "m2",
  },
  "8": {
    work: "Lợp / chống dột mái, xử lý khe giáp tường",
    materials: "Tôn/ngói, keo silicone, màng chống thấm",
    unit: "m2",
  },
  "9": {
    work: "Thay tủ điện / aptomat cũ, kiểm tra tiếp địa",
    materials: "Aptomat, thanh cái, tủ nhựa/kim loại",
    unit: "m2",
  },
  "10": {
    work: "Đi lại đoạn dây nổi vào ống/âm tường (ước)",
    materials: "Dây CV, ống gen, hộp nối",
    unit: "m2",
  },
  "11": {
    work: "Cân tải lại, tách mạch, thay aptomat phù hợp",
    materials: "Aptomat, dây nhánh, đầu cos",
    unit: "m2",
  },
  "12": {
    work: "Đi lại hệ dây cũ (>15 năm) theo hiện trạng",
    materials: "Dây điện, ống gen, ổ cắm/công tắc",
    unit: "m2",
  },
  "13": {
    work: "Tăng áp / thông đường ống yếu",
    materials: "Bơm tăng áp hoặc đoạn ống PPR/PVC",
    unit: "wc",
  },
  "14": {
    work: "Thông tắc / thay đoạn thoát chậm",
    materials: "Ống thoát, keo ống, gioăng",
    unit: "wc",
  },
  "15": {
    work: "Thay đoạn ống rò, siết khớp",
    materials: "Ống nước, van, keo/seal",
    unit: "wc",
  },
  "16": {
    work: "Thay bình nóng lạnh cũ / kiểm tra an toàn",
    materials: "Bình NL, van xả, dây cấp",
    unit: "wc",
  },
  "17": {
    work: "Cạo sơn bong, sơn lại tường/trần",
    materials: "Bột bả, sơn lót, sơn phủ",
    unit: "m2",
  },
  "18": {
    work: "Xử lý trần ố/võng, thay tấm hoặc gia cố khung",
    materials: "Tấm thạch cao/nhôm, khung, sơn",
    unit: "m2",
  },
  "19": {
    work: "Đục gạch bong, cán nền, lát lại",
    materials: "Gạch ốp/lát, keo ốp, chít mạch",
    unit: "m2",
  },
  "20": {
    work: "Thay/sửa cửa mối mọt, sơn lại",
    materials: "Gỗ/nhôm kính, bản lề, sơn PU",
    unit: "m2",
  },
  "21": {
    work: "Sửa/thay thiết bị WC hỏng",
    materials: "Bệt/lavabo/vòi, keo silicone",
    unit: "wc",
  },
  "22": {
    work: "Nâng cốt / thoát nước chống ngập hẻm (ước)",
    materials: "Bê tông, ống thoát, ga thu",
    unit: "m2",
  },
  "23": {
    work: "Nâng nền thấp hơn hẻm",
    materials: "Đất/cát đắp, bê tông, lớp hoàn thiện",
    unit: "m2",
  },
  "24": {
    work: "Không cộng tiền — chỉ nhắc kiểm hồ sơ cơi nới/nâng tầng",
    materials: "—",
    unit: "note",
  },
  "25": {
    work: "Không cộng tiền — chỉ nhắc kiểm lộ giới",
    materials: "—",
    unit: "note",
  },
  cc1: {
    work: "Bổ sung PCCC trong căn (ước)",
    materials: "Bình chữa cháy, cảm biến/báo cháy (tùy)",
    unit: "m2",
  },
  cc2: {
    work: "Không cộng tiền — ghi nhận thang máy/hành lang",
    materials: "—",
    unit: "note",
  },
  cc3: {
    work: "Không cộng tiền — ghi nhận phí quản lý",
    materials: "—",
    unit: "note",
  },
  cc4: {
    work: "Không cộng tiền — ghi nhận quỹ bảo trì 2%",
    materials: "—",
    unit: "note",
  },
  cc5: {
    work: "Chống thấm WC/ban công căn hộ",
    materials: "Chống thấm, keo chít, gạch",
    unit: "wc",
  },
};

export function qtyLabel(kind: QtyKind): string {
  switch (kind) {
    case "area":
      return "theo m² sàn";
    case "wc":
      return "theo số WC × 4 m²";
    case "none":
      return "không tính khối lượng";
    default: {
      const _never: never = kind;
      return _never;
    }
  }
}
