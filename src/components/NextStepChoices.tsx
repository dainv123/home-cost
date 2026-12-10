import { useEffect, useState } from "react";
import { t, type CopyKey } from "../copy/vi";

export type NextStepId = "negotiate" | "delay" | "walk" | "keep_checking";

export const NEXT_STEP_OPTIONS: { id: NextStepId; labelKey: CopyKey }[] = [
  { id: "negotiate", labelKey: "next.negotiate" },
  { id: "delay", labelKey: "next.delay" },
  { id: "walk", labelKey: "next.walk" },
  { id: "keep_checking", labelKey: "next.keep" },
];

const STORAGE_KEY = "home-cost:next-step";

const VALID_IDS = new Set<string>(NEXT_STEP_OPTIONS.map((o) => o.id));

function readStored(): NextStepId | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw && VALID_IDS.has(raw)) return raw as NextStepId;
  } catch {
    /* private mode / blocked storage */
  }
  return null;
}

function writeStored(id: NextStepId) {
  try {
    sessionStorage.setItem(STORAGE_KEY, id);
  } catch {
    /* ignore */
  }
}

export function NextStepChoices() {
  const [selected, setSelected] = useState<NextStepId | null>(null);

  useEffect(() => {
    setSelected(readStored());
  }, []);

  function handleSelect(id: NextStepId) {
    setSelected(id);
    writeStored(id);
  }

  return (
    <section className="next-steps" aria-labelledby="next-steps-heading">
      <h2 id="next-steps-heading" className="next-steps-title">
        {t("next.title")}
      </h2>
      <p className="next-steps-hint">{t("next.hint")}</p>
      <div className="next-steps-list" role="group" aria-label={t("next.title")}>
        {NEXT_STEP_OPTIONS.map((opt) => {
          const on = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={on ? "next-step-btn on" : "next-step-btn"}
              aria-pressed={on}
              onClick={() => handleSelect(opt.id)}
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
