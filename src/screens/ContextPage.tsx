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
  const areaWarn =
    Number.isFinite(areaNum) && (areaNum < 10 || areaNum > 500) && areaNum > 0;

  return (
    <div className="stack">
      <div className="topbar">
        <span className="brand">Ước tính sửa nhà</span>
        <button type="button" className="btn btn-ghost" onClick={onBack}>Về trang đầu</button>
      </div>
      <p className="meta">Bước 1/2 · Nhà đang xem</p>
      <h1 className="display" style={{ fontSize: "1.6rem" }}>Thông tin căn</h1>
      <p className="lede">Chỉ vài ô để chọn bảng đơn giá — rồi tới kiểm tra nhanh.</p>

      <div className="card stack">
        <div>
          <p style={{ fontWeight: 600, margin: "0 0 8px" }}>Thành phố</p>
          <div className="choice-grid">
            {([
              ["hn", "Hà Nội"],
              ["hcm", "TP.HCM"],
            ] as const).map(([id, label]) => (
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
          {attempted && errors.city ? <p className="err">{errors.city}</p> : null}
        </div>

        <div>
          <p style={{ fontWeight: 600, margin: "0 0 8px" }}>Loại nhà</p>
          <div className="choice-grid">
            {([
              ["townhouse", "Nhà phố / thổ cư"],
              ["apartment", "Chung cư"],
            ] as const).map(([id, label]) => (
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
          {attempted && errors.houseType ? <p className="err">{errors.houseType}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="area">Diện tích sử dụng ~ (m²)</label>
          <input
            id="area"
            inputMode="decimal"
            value={answers.areaM2}
            onChange={(e) => onChange({ ...answers, areaM2: e.target.value })}
            aria-invalid={attempted && !!errors.areaM2}
          />
          {attempted && errors.areaM2 ? <p className="err">{errors.areaM2}</p> : null}
          {areaWarn && !errors.areaM2 ? (
            <p className="muted">Diện tích bất thường — bạn vẫn có thể tiếp tục nếu đúng.</p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="note">Ghi chú căn (tuỳ chọn)</label>
          <input
            id="note"
            value={answers.note}
            maxLength={80}
            placeholder="VD: Nhà hẻm Q.3"
            onChange={(e) => onChange({ ...answers, note: e.target.value })}
          />
        </div>

        {answers.houseType === "townhouse" ? (
          <label className="row" style={{ gap: 10 }}>
            <input
              type="checkbox"
              checked={answers.alleyUnder3m}
              onChange={(e) => onChange({ ...answers, alleyUnder3m: e.target.checked })}
            />
            Hẻm hẹp hơn 3 m (ảnh hưởng vận chuyển vật tư)
          </label>
        ) : null}
      </div>

      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={() => {
          track("context_submit", { city: answers.city || null, houseType: answers.houseType || null });
          onContinue();
        }}
      >
        Tiếp tục
      </button>
    </div>
  );
}
