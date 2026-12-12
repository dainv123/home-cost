import { metadataErrors, type Answers } from "../engine/formRules";
import { track } from "../analytics/track";
import type { City, HouseType } from "../data/catalog";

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
      <p className="lede">Chỉ vài ô để chọn bảng đơn giá — rồi tới kiểm tra nhanh.</p>
      <p className="muted" style={{ marginTop: -8 }}>
        Đơn giá theo thành phố (HN hoặc TP.HCM). Chưa tách theo quận / phường vì chưa có bảng giá theo khu vực.
      </p>

      <div className="card stack">
        <div>
          <p id="city-label" style={{ fontWeight: 650, margin: "0 0 8px" }}>
            Thành phố
          </p>
          <div
            id="city-group"
            className="choice-grid"
            role="group"
            tabIndex={-1}
            aria-labelledby="city-label"
            aria-describedby={attempted && errors.city ? "city-err" : undefined}
          >
            {(
              [
                ["hn", "Hà Nội"],
                ["hcm", "TP.HCM"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="choice"
                aria-pressed={answers.city === id}
                onClick={() => onChange({ ...answers, city: id as City })}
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
            aria-describedby={attempted && errors.areaM2 ? "area-err" : areaWarn ? "area-warn" : undefined}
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

        {answers.houseType === "townhouse" ? (
          <label className="check-row" htmlFor="alley-narrow">
            <input
              id="alley-narrow"
              type="checkbox"
              checked={answers.alleyUnder3m}
              onChange={(e) => onChange({ ...answers, alleyUnder3m: e.target.checked })}
            />
            <span className="check-label">
              Hẻm hẹp hơn 3 m (có thể làm chi phí vận chuyển cao hơn)
            </span>
          </label>
        ) : null}
      </div>

      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={() => {
          track("context_submit", {
            city: answers.city || null,
            houseType: answers.houseType || null,
          });
          onContinue();
        }}
      >
        Tiếp tục
      </button>
    </div>
  );
}
