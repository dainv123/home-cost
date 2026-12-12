import { useState } from "react";
import { GROUP_LABEL, type ItemId, type Severity } from "../data/catalog";
import { GUIDE_INTRO, SEVERITY_GUIDE } from "../data/severityGuide";
import { ItemIllustration } from "../components/ItemIllustration";
import { answeredPct, groupsFor, type Answers } from "../engine/formRules";
import { urgencyScore } from "../engine/situation";
import { track } from "../analytics/track";

const SEV: { id: Severity; label: string; hint: string }[] = [
  { id: "none", label: "Ổn", hint: "Không thấy vấn đề" },
  { id: "light", label: "Nhẹ", hint: "Sửa nhỏ / thẩm mỹ" },
  { id: "heavy", label: "Nặng", hint: "Có thể tốn kém" },
  { id: "skip", label: "Chưa rõ", hint: "Chưa kiểm tra được" },
];

const LEVEL_COPY: Record<"none" | "light" | "heavy" | "skip", string> = {
  none: "Ổn",
  light: "Nhẹ",
  heavy: "Nặng",
  skip: "Chưa rõ",
};

export function InspectPage({
  answers,
  groupIndex,
  onBack,
  onChange,
  onGroupIndex,
  onFinish,
}: {
  answers: Answers;
  groupIndex: number;
  onBack: () => void;
  onChange: (next: Answers) => void;
  onGroupIndex: (i: number) => void;
  onFinish: () => void;
}) {
  const groups = groupsFor(answers.houseType);
  const current = groups[groupIndex];
  const pct = answeredPct(answers);
  const [openGuideId, setOpenGuideId] = useState<ItemId | null>(null);

  if (!current) {
    return (
      <div className="stack">
        <p className="banner" role="alert">
          Không có hạng mục phù hợp với loại nhà này. Quay lại chọn lại loại nhà.
        </p>
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          Quay lại
        </button>
      </div>
    );
  }

  const currentDone = current.items.filter((i) => {
    const s = answers.severityByItemId[i.id];
    return s === "none" || s === "light" || s === "heavy" || s === "skip";
  }).length;
  const currentComplete = currentDone === current.items.length;

  function setSev(id: ItemId, severity: Severity) {
    track("inspect_item_answer", { itemId: id, severity });
    onChange({
      ...answers,
      severityByItemId: { ...answers.severityByItemId, [id]: severity },
    });
  }

  function markGroupNone() {
    const next = { ...answers.severityByItemId };
    for (const item of current.items) next[item.id] = "none";
    onChange({ ...answers, severityByItemId: next });
  }

  function goNext() {
    if (!currentComplete) return;
    track("inspect_group_complete", { groupId: current.g });
    setOpenGuideId(null);
    if (groupIndex < groups.length - 1) {
      onGroupIndex(groupIndex + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    onFinish();
  }

  function goPrev() {
    setOpenGuideId(null);
    if (groupIndex === 0) {
      onBack();
      return;
    }
    onGroupIndex(groupIndex - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleGuide(id: ItemId) {
    setOpenGuideId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="stack">
      <div className="topbar">
        <span className="brand">Kiểm tra nhanh</span>
        <span className="muted" aria-live="polite">
          {pct}%
        </span>
      </div>
      <div
        className="progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label="Tiến độ checklist"
      >
        <span style={{ width: `${pct}%` }} />
      </div>
      <p className="meta">
        Nhóm {groupIndex + 1}/{groups.length} · {GROUP_LABEL[current.g]}
      </p>
      <h1 className="display" style={{ fontSize: "1.4rem" }}>
        {GROUP_LABEL[current.g]}
      </h1>
      <p className="muted">
        Đã chọn {currentDone}/{current.items.length} mục trong nhóm này. Bấm “Cách chấm” nếu chưa rõ Ổn /
        Nhẹ / Nặng.
      </p>

      <div className="card">
        {[...current.items]
          .sort((a, b) => urgencyScore(b.id, answers) - urgencyScore(a.id, answers))
          .map((item) => {
          const sev = answers.severityByItemId[item.id];
          const guide = SEVERITY_GUIDE[item.id];
          const open = openGuideId === item.id;
          return (
            <div className="item-row" key={item.id}>
              <div className="item-head">
                <ItemIllustration id={item.id} />
                <div className="item-label-col">
                  <div className="item-label" id={`item-${item.id}`}>
                    {item.label}
                  </div>
                  <button
                    type="button"
                    className="guide-toggle"
                    aria-expanded={open}
                    aria-controls={`guide-${item.id}`}
                    onClick={() => toggleGuide(item.id)}
                  >
                    {open ? "Ẩn cách chấm" : "Cách chấm"}
                  </button>
                </div>
              </div>

              {open ? (
                <div
                  className="item-guide"
                  id={`guide-${item.id}`}
                  role="region"
                  aria-label={`Cách chấm: ${item.label}`}
                >
                  <p className="muted" style={{ margin: 0 }}>
                    {GUIDE_INTRO}
                  </p>
                  <ul className="guide-levels">
                    {(["none", "light", "heavy", "skip"] as const).map((level) => (
                      <li key={level}>
                        <strong>{LEVEL_COPY[level]}</strong>
                        <span>{guide[level]}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="banner" role="status" style={{ margin: 0 }}>
                    {guide.proCheck}
                  </p>
                  <p className="guide-source muted">
                    {guide.source === "research"
                      ? `Nguồn định hướng: research (${guide.cite ?? "docs/research"}). Ngưỡng số là Assumption.`
                      : "Tiêu chí chi tiết: Assumption (chưa có ngưỡng đo trong research) — dùng để thống nhất cách chấm."}
                  </p>
                </div>
              ) : null}

              <div className="sev-grid" role="group" aria-labelledby={`item-${item.id}`}>
                {SEV.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="sev"
                    aria-pressed={sev === opt.id}
                    aria-label={`${opt.label}: ${opt.hint}`}
                    title={opt.hint}
                    onClick={() => setSev(item.id, opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <button type="button" className="btn btn-ghost btn-block" onClick={markGroupNone}>
        Đánh dấu cả nhóm: Ổn
      </button>
      <div className="nav-bar">
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          aria-label="Quay lại"
          onClick={goPrev}
        >
          ←
        </button>
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: 1 }}
          disabled={!currentComplete}
          onClick={goNext}
        >
          {groupIndex < groups.length - 1 ? "Tiếp nhóm" : "Xem khoảng tiền"}
        </button>
      </div>
      {!currentComplete ? (
        <p className="muted">
          Chọn hết mục trong nhóm. Nếu chưa xem kỹ, chọn “Chưa rõ”.
        </p>
      ) : null}
    </div>
  );
}
