import { useEffect, useState } from "react";
import { t, type CopyKey } from "../copy/vi";

export type NextStepId = "negotiate" | "delay" | "walk" | "keep_checking";

export const NEXT_STEP_OPTIONS: {
  id: NextStepId;
  labelKey: CopyKey;
  shortKey: CopyKey;
  image: string;
}[] = [
  {
    id: "negotiate",
    labelKey: "next.negotiate",
    shortKey: "next.negotiateShort",
    image: "/next-up/negotiate.jpg",
  },
  {
    id: "delay",
    labelKey: "next.delay",
    shortKey: "next.delayShort",
    image: "/next-up/delay.jpg",
  },
  {
    id: "keep_checking",
    labelKey: "next.keep",
    shortKey: "next.keepShort",
    image: "/next-up/keep.jpg",
  },
  {
    id: "walk",
    labelKey: "next.walk",
    shortKey: "next.walk",
    image: "/next-up/delay.jpg",
  },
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

const CAROUSEL = NEXT_STEP_OPTIONS.filter((o) => o.id !== "walk");

export function NextStepChoices() {
  const [selected, setSelected] = useState<NextStepId | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setSelected(readStored());
  }, []);

  function handleSelect(id: NextStepId, i: number) {
    setSelected(id);
    setIndex(i);
    writeStored(id);
  }

  function goPrev() {
    setIndex((i) => {
      const next = Math.max(0, i - 1);
      const opt = CAROUSEL[next];
      if (opt) {
        setSelected(opt.id);
        writeStored(opt.id);
      }
      return next;
    });
  }

  function goNext() {
    setIndex((i) => {
      const next = Math.min(CAROUSEL.length - 1, i + 1);
      const opt = CAROUSEL[next];
      if (opt) {
        setSelected(opt.id);
        writeStored(opt.id);
      }
      return next;
    });
  }

  const page = String(index + 1).padStart(2, "0");
  const total = String(CAROUSEL.length).padStart(2, "0");

  return (
    <section className="next-up" aria-labelledby="next-up-heading">
      <div className="next-up-head">
        <h2 id="next-up-heading" className="next-up-title">
          {t("next.up")}
        </h2>
        <div className="next-up-arrows">
          <button
            type="button"
            className="next-up-arrow"
            aria-label={t("checklist.prev")}
            onClick={goPrev}
            disabled={index === 0}
          >
            ←
          </button>
          <button
            type="button"
            className="next-up-arrow on"
            aria-label={t("checklist.nextGroup")}
            onClick={goNext}
            disabled={index >= CAROUSEL.length - 1}
          >
            →
          </button>
        </div>
      </div>

      <div className="next-up-track" role="group" aria-label={t("next.title")}>
        {CAROUSEL.map((opt, i) => {
          const on = selected === opt.id || (!selected && i === index);
          return (
            <button
              key={opt.id}
              type="button"
              className={on ? "next-up-card on" : "next-up-card"}
              aria-pressed={selected === opt.id}
              onClick={() => handleSelect(opt.id, i)}
            >
              <img src={opt.image} alt="" className="next-up-photo" />
              <span className="next-up-label">{t(opt.shortKey)}</span>
            </button>
          );
        })}
      </div>

      <div className="next-up-progress" aria-hidden="true">
        <span>{page}</span>
        <span className="next-up-bar">
          <span style={{ width: `${((index + 1) / CAROUSEL.length) * 100}%` }} />
        </span>
        <span>
          {page}/{total}
        </span>
      </div>

      {selected ? (
        <p className="next-steps-ack" aria-live="polite">
          {t("next.ack")}
        </p>
      ) : null}
    </section>
  );
}
