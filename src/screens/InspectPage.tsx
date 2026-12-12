import { GROUP_LABEL, type ItemId, type Severity } from "../data/catalog";
import {
  answeredPct,
  groupsFor,
  type Answers,
} from "../engine/formRules";
import { track } from "../analytics/track";

const SEV: { id: Severity; label: string }[] = [
  { id: "none", label: "OK" },
  { id: "light", label: "Nhẹ" },
  { id: "heavy", label: "Nặng" },
  { id: "skip", label: "Không rõ" },
];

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
  if (!current) {
    return (
      <div className="stack">
        <p className="banner">Không có hạng mục phù hợp. Quay lại chọn loại nhà.</p>
        <button type="button" className="btn btn-ghost" onClick={onBack}>Quay lại</button>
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
    if (groupIndex < groups.length - 1) {
      onGroupIndex(groupIndex + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    onFinish();
  }

  function goPrev() {
    if (groupIndex === 0) {
      onBack();
      return;
    }
    onGroupIndex(groupIndex - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="stack">
      <div className="topbar">
        <span className="brand">Kiểm tra nhanh</span>
        <span className="muted">{pct}%</span>
      </div>
      <div className="progress" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
      <p className="meta">
        Nhóm {groupIndex + 1}/{groups.length} · {GROUP_LABEL[current.g]}
      </p>
      <h1 className="display" style={{ fontSize: "1.45rem" }}>{GROUP_LABEL[current.g]}</h1>
      <p className="muted">Đã chọn {currentDone}/{current.items.length} mục trong nhóm này</p>

      <div className="card">
        {current.items.map((item) => {
          const sev = answers.severityByItemId[item.id];
          return (
            <div className="item-row" key={item.id}>
              <div style={{ fontWeight: 600 }}>{item.label}</div>
              <div className="sev-grid" role="group" aria-label={item.label}>
                {SEV.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="sev"
                    aria-pressed={sev === opt.id}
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
        Đánh dấu cả nhóm: OK
      </button>
      <div className="row space-between">
        <button type="button" className="btn btn-ghost" onClick={goPrev}>←</button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!currentComplete}
          onClick={goNext}
        >
          {groupIndex < groups.length - 1 ? "Tiếp" : "Xem khoảng tiền"}
        </button>
      </div>
      {!currentComplete ? (
        <p className="muted">Chọn hết mục trong nhóm (có thể chọn “Không rõ”).</p>
      ) : null}
    </div>
  );
}
