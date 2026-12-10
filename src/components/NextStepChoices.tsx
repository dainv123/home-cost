import { useState } from "react";
import { t, type CopyKey } from "../copy/vi";

export type NextStepId = "negotiate" | "delay" | "walk" | "keep_checking";

const OPTIONS: { id: NextStepId; labelKey: CopyKey }[] = [
  { id: "negotiate", labelKey: "next.negotiate" },
  { id: "delay", labelKey: "next.delay" },
  { id: "walk", labelKey: "next.walk" },
  { id: "keep_checking", labelKey: "next.keep" },
];

export function NextStepChoices() {
  const [selected, setSelected] = useState<NextStepId | null>(null);

  return (
    <section className="next-steps" aria-labelledby="next-steps-heading">
      <h2 id="next-steps-heading" className="next-steps-title">
        {t("next.title")}
      </h2>
      <p className="next-steps-hint">{t("next.hint")}</p>
      <div className="next-steps-list" role="group" aria-label={t("next.title")}>
        {OPTIONS.map((opt) => {
          const on = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={on ? "next-step-btn on" : "next-step-btn"}
              aria-pressed={on}
              onClick={() => setSelected(opt.id)}
            >
              {t(opt.labelKey)}
            </button>
          );
        })}
      </div>
      {selected ? (
        <p className="next-steps-ack" aria-live="polite">
          {t("next.ack")}
        </p>
      ) : null}
    </section>
  );
}
