import { metadataErrors, withAccess, type Answers } from "../engine/formRules";
import { track } from "../analytics/track";
import type { City, HouseType } from "../data/catalog";
import {
  ACCESS_OPTIONS,
  CITY_OPTIONS,
  DISTRICTS,
  isProxyCity,
  type AccessKind,
} from "../data/locations";

export function ContextPage({
  answers,
  attempted,
  onBack,
  onChange,
  onContinue,
}: {
  answers: Answers;
  attempted: boolean;
  onBack: () => void;
  onChange: (next: Answers) => void;
  onContinue: () => void;
}) {
  const errors = metadataErrors(answers);
  const areaNum = Number(String(answers.areaM2).replace(",", "."));
  const areaWarn = Number.isFinite(areaNum) && ((areaNum > 0 && areaNum < 10) || areaNum > 500);
  const districts =
    answers.city === "hn" || answers.city === "hcm" ? DISTRICTS[answers.city] : [];

  function setCity(city: City) {
    const next: Answers = {
      ...answers,
      city,
      districtId: "",
      access: answers.access,
    };
    onChange(next);
  }

  function setDistrict(districtId: string) {
    const d = districts.find((x) => x.id === districtId);
    let next = { ...answers, districtId };
    if (d?.accessHint && !answers.access) {
      next = withAccess(next, d.accessHint);
    }
    onChange(next);
  }

  return (
    <div className="stack">
      <div className="topbar">
        <span className="brand">Ước tính sửa nhà</span>
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          Về trang đầu
        </button>
      </div>
      <p className="meta">Bước 1/2 · Nhà đang xem</p>
      <h1 className="display" style={{ fontSize: "1.55rem" }}>
        Thông tin căn
      </h1>
      <p className="lede">Chọn chỗ ở và điều kiện tiếp cận — rồi tới kiểm tra nhanh.</p>
      <p className="muted" style={{ marginTop: -8 }}>
        Đơn giá gốc chỉ có HN / TP.HCM (đã dẫn nguồn). Quận không gắn hệ số giá riêng; Đà Nẵng / Hải Phòng /
        Cần Thơ / khác dùng proxy + nới khoảng (Assumption).
      </p>

      <div className="card stack">
        <div>
          <p id="city-label" style={{ fontWeight: 650, margin: "0 0 8px" }}>
            Thành phố / khu vực
          </p>
          <div
            id="city-group"
            className="choice-grid choice-grid-3"
            role="group"
            tabIndex={-1}
            aria-labelledby="city-label"
            aria-describedby={attempted && errors.city ? "city-err" : undefined}
          >
            {CITY_OPTIONS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className="choice"
                aria-pressed={answers.city === id}
                onClick={() => setCity(id)}
              >
                {label}
              </button>
            ))}
          </div>
          {attempted && errors.city ? (
            <p id="city-err" className="err" role="alert">
              {errors.city}
            </p>
          ) : null}
          {isProxyCity(answers.city) ? (
            <p className="muted" style={{ marginTop: 8 }}>
              Khu vực này chưa có bảng đơn giá đã dẫn nguồn — sẽ dùng proxy HN/HCM và nới khoảng ước tính.
            </p>
          ) : null}
        </div>

        {districts.length > 0 ? (
          <div>
            <p id="district-label" style={{ fontWeight: 650, margin: "0 0 8px" }}>
              Quận / khu vực (gần đúng)
            </p>
            <div className="choice-grid" role="group" aria-labelledby="district-label">
              {districts.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className="choice"
                  aria-pressed={answers.districtId === d.id}
                  onClick={() => setDistrict(d.id)}
                >
                  {d.label}
                </button>
              ))}
            </div>
            {attempted && errors.districtId ? (
              <p className="err" role="alert">
                {errors.districtId}
              </p>
            ) : null}
            <p className="muted" style={{ marginTop: 8 }}>
              Ví dụ Quận 1 vs Thủ Đức: có thể khác vì tiếp cận/vận chuyển, không phải vì app có bảng giá quận.
            </p>
          </div>
        ) : null}

        <div>
          <p id="access-label" style={{ fontWeight: 650, margin: "0 0 8px" }}>
            Vị trí có làm khó vận chuyển / giờ thi công không?
          </p>
          <div className="choice-grid" role="group" aria-labelledby="access-label">
            {ACCESS_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="choice"
                aria-pressed={answers.access === opt.id}
                onClick={() => onChange(withAccess(answers, opt.id as AccessKind))}
              >
                <span style={{ display: "block", fontWeight: 650 }}>{opt.label}</span>
                <span className="muted" style={{ display: "block", fontSize: "0.85rem", marginTop: 4 }}>
                  {opt.hint}
                </span>
              </button>
            ))}
          </div>
          {attempted && errors.access ? (
            <p className="err" role="alert">
              {errors.access}
            </p>
          ) : null}
        </div>

        <div>
          <p id="type-label" style={{ fontWeight: 650, margin: "0 0 8px" }}>
            Loại nhà
          </p>
          <div className="choice-grid" role="group" aria-labelledby="type-label">
            {(
              [
                ["townhouse", "Nhà phố / thổ cư"],
                ["apartment", "Chung cư"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="choice"
                aria-pressed={answers.houseType === id}
                onClick={() => onChange({ ...answers, houseType: id as HouseType })}
              >
                {label}
              </button>
            ))}
          </div>
          {attempted && errors.houseType ? (
            <p className="err" role="alert">
              {errors.houseType}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="area">Diện tích sử dụng ước tính (m²)</label>
          <input
            id="area"
            inputMode="decimal"
            value={answers.areaM2}
            onChange={(e) => onChange({ ...answers, areaM2: e.target.value })}
            aria-invalid={attempted && !!errors.areaM2}
            aria-describedby={
              attempted && errors.areaM2 ? "area-err" : areaWarn ? "area-warn" : undefined
            }
          />
          {attempted && errors.areaM2 ? (
            <p id="area-err" className="err" role="alert">
              {errors.areaM2}
            </p>
          ) : null}
          {areaWarn && !errors.areaM2 ? (
            <p id="area-warn" className="muted">
              Diện tích hơi bất thường. Nếu đúng thực tế thì bạn vẫn có thể tiếp tục.
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="note">Ghi chú căn (không bắt buộc)</label>
          <input
            id="note"
            value={answers.note}
            maxLength={80}
            placeholder="Ví dụ: Nhà hẻm Quận 3"
            onChange={(e) => onChange({ ...answers, note: e.target.value })}
          />
        </div>
      </div>

      <div className="card stack">
        <p style={{ fontWeight: 700, margin: 0 }}>Hoàn cảnh của bạn (tuỳ chọn)</p>
        <p className="muted" style={{ margin: 0 }}>
          Tối đa 4 câu — bỏ qua được. Dùng để sắp hạng mục ưu tiên và gợi ý thương lượng (Assumption — đo bằng
          completion / negotiate trong 2 tuần).
        </p>

        <div>
          <p style={{ fontWeight: 650, margin: "0 0 8px" }}>Mục đích</p>
          <div className="chip-row">
            {(
              [
                ["live", "Ở"],
                ["rent", "Cho thuê"],
                ["resell", "Bán lại"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={answers.purpose === id}
                onClick={() =>
                  onChange({ ...answers, purpose: answers.purpose === id ? "" : id })
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p style={{ fontWeight: 650, margin: "0 0 8px" }}>Ngân sách còn lại sau mua</p>
          <div className="chip-row">
            {(
              [
                ["tight", "Eo hẹp"],
                ["ok", "Vừa đủ"],
                ["flex", "Linh hoạt"],
                ["unknown", "Chưa rõ"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={answers.budgetBand === id}
                onClick={() =>
                  onChange({ ...answers, budgetBand: answers.budgetBand === id ? "" : id })
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p style={{ fontWeight: 650, margin: "0 0 8px" }}>Khi cần xong / dọn vào</p>
          <div className="chip-row">
            {(
              [
                ["asap", "Sớm (vài tuần)"],
                ["months", "Vài tháng"],
                ["flexible", "Linh hoạt"],
                ["unknown", "Chưa rõ"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={answers.timeline === id}
                onClick={() =>
                  onChange({ ...answers, timeline: answers.timeline === id ? "" : id })
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p style={{ fontWeight: 650, margin: "0 0 8px" }}>Thế thương lượng</p>
          <div className="chip-row">
            {(
              [
                ["negotiating", "Còn thương lượng"],
                ["deposited", "Đã đặt cọc"],
                ["undecided", "Chưa quyết"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={answers.dealStage === id}
                onClick={() =>
                  onChange({ ...answers, dealStage: answers.dealStage === id ? "" : id })
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={() => {
          track("context_submit", {
            city: answers.city || null,
            houseType: answers.houseType || null,
            districtId: answers.districtId || null,
            access: answers.access || null,
            purpose: answers.purpose || null,
          });
          onContinue();
        }}
      >
        Tiếp tục
      </button>
    </div>
  );
}
