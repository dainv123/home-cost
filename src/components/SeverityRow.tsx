import type { ItemId, Severity } from "../data/catalog";
import { t, type CopyKey } from "../copy/vi";

const SEVS: Exclude<Severity, "na">[] = ["none", "light", "heavy"];

export function SeverityRow({
  id,
  value,
  legal,
  onChange,
}: {
  id: ItemId;
  value: Severity | undefined;
  legal?: boolean;
  onChange: (id: ItemId, s: Exclude<Severity, "na">) => void;
}) {
  const label = t(`item.${id}` as CopyKey);
  const answered = value === "none" || value === "light" || value === "heavy";

  return (
    <div className={answered ? "severity is-answered" : "severity is-pending"}>
      <div className="severity-copy">
        <span className="severity-label">{label}</span>
        {legal ? <div className="muted legal-note">{t("legal.note")}</div> : null}
        {!answered ? <p className="severity-need">{t("severity.need")}</p> : null}
      </div>
      <div className="seg sev-seg" role="radiogroup" aria-label={label}>
        {SEVS.map((s) => (
          <label
            key={s}
            className={value === s ? `seg-opt on sev-${s}` : `seg-opt sev-${s}`}
          >
            <input
              type="radio"
              name={`sev-${id}`}
              checked={value === s}
              onChange={() => onChange(id, s)}
            />
            <span>{t(`severity.${s}`)}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
