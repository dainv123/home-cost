import { useEffect, useState } from "react";
import { DISTRICTS, GROUP_ORDER, type HouseType, type ItemId, type Severity } from "../data/catalog";
import { BrandMark } from "../components/BrandMark";
import { ChoiceRow } from "../components/ChoiceRow";
import { Field, TextField } from "../components/Field";
import { InkButton } from "../components/InkButton";
import { PageFrame } from "../components/PageFrame";
import { SeverityRow } from "../components/SeverityRow";
import { t, type CopyKey } from "../copy/vi";
import {
  isCompleter,
  metadataErrors,
  remainingCount,
  unansweredItemIds,
  visibleItems,
  type Answers,
} from "../engine/formRules";

type Phase = "meta" | "items";

export function ChecklistPage({
  answers,
  attempted,
  onBack,
  onChange,
  onSubmit,
}: {
  answers: Answers;
  attempted: boolean;
  onBack: () => void;
  onChange: (next: Answers) => void;
  onSubmit: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("meta");
  const [groupIndex, setGroupIndex] = useState(0);
  const [metaAttempted, setMetaAttempted] = useState(false);

  const errors = metadataErrors(answers);
  const remaining = remainingCount(answers);
  const districts = answers.city ? DISTRICTS[answers.city] : [];
  const showAlley = answers.houseType === "townhouse";
  const floorLabel =
    answers.houseType === "apartment" ? t("meta.floor.apartment") : t("meta.floor.townhouse");
  const metaReady = Object.keys(errors).length === 0;

  const visible = visibleItems(answers.houseType);
  const groups = GROUP_ORDER.map((g) => ({
    g,
    items: visible.filter((i) => i.group === g),
  })).filter((row) => row.items.length > 0);

  useEffect(() => {
    if (groupIndex >= groups.length && groups.length > 0) {
      setGroupIndex(groups.length - 1);
    }
  }, [groupIndex, groups.length]);

  const totalItems = visible.length;
  const answeredItems = totalItems - unansweredItemIds(answers).length;
  const progress = totalItems === 0 ? 0 : Math.round((answeredItems / totalItems) * 100);
  const current = groups[groupIndex];
  const currentDone = current
    ? current.items.filter((i) => {
        const s = answers.severityByItemId[i.id];
        return s === "none" || s === "light" || s === "heavy";
      }).length
    : 0;
  const currentComplete = !!current && currentDone === current.items.length;
  const allItemsDone = unansweredItemIds(answers).length === 0 && metaReady;

  function set<K extends keyof Answers>(key: K, value: Answers[K]) {
    onChange({ ...answers, [key]: value });
  }

  function goItems() {
    setMetaAttempted(true);
    if (!metaReady) {
      document.querySelector<HTMLElement>("#city, #district, #area, #wc, #floor")?.focus();
      return;
    }
    setPhase("items");
    setGroupIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function markGroupNone() {
    if (!current) return;
    const nextSev = { ...answers.severityByItemId };
    for (const item of current.items) {
      nextSev[item.id] = "none";
    }
    onChange({ ...answers, severityByItemId: nextSev });
  }

  function goNextGroup() {
    if (!currentComplete) return;
    if (groupIndex < groups.length - 1) {
      setGroupIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (allItemsDone) onSubmit();
  }

  function goPrevGroup() {
    if (groupIndex === 0) {
      setPhase("meta");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setGroupIndex((i) => i - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <PageFrame>
      <header className="topbar">
        <BrandMark size="compact" />
        <button type="button" className="ink-btn ghost" onClick={onBack}>
          {t("checklist.back")}
        </button>
      </header>

      <div className="ux-progress" aria-label={t("checklist.progressPct", { pct: progress })}>
        <div className="ux-progress-steps" aria-hidden="true">
          <span className={phase === "meta" ? "ux-dot on" : "ux-dot done"} />
          <span className="ux-progress-line" />
          <span className={phase === "items" ? "ux-dot on" : "ux-dot"} />
        </div>
        <div className="ux-progress-copy">
          <p className="ux-progress-title">
            {phase === "meta"
              ? t("checklist.phaseMeta")
              : t("checklist.phaseItems", {
                  n: groupIndex + 1,
                  total: Math.max(groups.length, 1),
                  group: current ? t(`group.${current.g}` as CopyKey) : "",
                })}
          </p>
          <p className="ux-progress-sub muted">
            {phase === "meta"
              ? t("checklist.phaseMetaHint")
              : t("checklist.progressShort", { done: answeredItems, total: totalItems })}
          </p>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={phase === "meta" ? (metaReady ? 20 : 5) : Math.max(20, progress)}
        >
          <span
            className="progress-fill"
            style={{ width: `${phase === "meta" ? (metaReady ? 20 : 8) : Math.max(20, progress)}%` }}
          />
        </div>
      </div>

      <main id="main" className="checklist-shell ux-shell">
        {phase === "meta" ? (
          <section className="ux-panel" aria-labelledby="meta-heading">
            <h1 id="meta-heading" className="ux-h1">
              {t("meta.section")}
            </h1>
            <p className="ux-lede muted">{t("meta.hint")}</p>

            {(metaAttempted || attempted) && !metaReady ? (
              <p className="field-error banner-error" role="alert">
                {t("checklist.metaIncomplete")}
              </p>
            ) : null}

            <ChoiceRow
              legend={t("meta.houseType")}
              name="houseType"
              value={answers.houseType}
              options={[
                { value: "apartment", label: t("meta.houseType.apartment") },
                { value: "townhouse", label: t("meta.houseType.townhouse") },
              ]}
              onChange={(v) => onChange({ ...answers, houseType: v as HouseType })}
            />
            {(metaAttempted || attempted) && errors.houseType ? (
              <p className="field-error">{t("meta.required", { field: t("meta.houseType") })}</p>
            ) : null}

            <div className="meta-grid">
              <Field
                label={t("meta.city")}
                htmlFor="city"
                error={
                  (metaAttempted || attempted) && errors.city
                    ? t("meta.required", { field: t("meta.city") })
                    : undefined
                }
              >
                <select
                  id="city"
                  value={answers.city}
                  onChange={(e) => set("city", e.target.value as Answers["city"])}
                >
                  <option value="">{t("city.placeholder")}</option>
                  <option value="hn">{t("meta.city.hn")}</option>
                  <option value="hcm">{t("meta.city.hcm")}</option>
                </select>
              </Field>
              <Field
                label={t("meta.district")}
                htmlFor="district"
                error={
                  (metaAttempted || attempted) && errors.districtId
                    ? t("meta.required", { field: t("meta.district") })
                    : undefined
                }
              >
                <select
                  id="district"
                  value={answers.districtId}
                  onChange={(e) => set("districtId", e.target.value)}
                >
                  <option value="">{t("meta.district.placeholder")}</option>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </Field>
              <TextField
                id="area"
                label={t("meta.area")}
                hint={t("meta.area.suffix")}
                inputMode="decimal"
                value={answers.areaM2}
                onChange={(e) => set("areaM2", e.target.value)}
                error={
                  (metaAttempted || attempted) && errors.areaM2 ? t("meta.area.invalid") : undefined
                }
              />
              <TextField
                id="wc"
                label={t("meta.wc")}
                inputMode="numeric"
                value={answers.wcCount}
                onChange={(e) => set("wcCount", e.target.value)}
                error={
                  (metaAttempted || attempted) && errors.wcCount ? t("meta.wc.invalid") : undefined
                }
              />
              <TextField
                id="year"
                label={t("meta.year")}
                hint={t("meta.year.optional")}
                inputMode="numeric"
                value={answers.yearBuilt}
                onChange={(e) => set("yearBuilt", e.target.value)}
                error={
                  (metaAttempted || attempted) && errors.yearBuilt ? t("meta.year.invalid") : undefined
                }
              />
              <TextField
                id="floor"
                label={floorLabel}
                inputMode="numeric"
                value={answers.floorCount}
                onChange={(e) => set("floorCount", e.target.value)}
                error={
                  (metaAttempted || attempted) && errors.floorCount
                    ? t("meta.floor.invalid")
                    : undefined
                }
              />
            </div>
            {showAlley ? (
              <label className="check-line">
                <input
                  type="checkbox"
                  checked={answers.alleyUnder3m}
                  onChange={(e) => set("alleyUnder3m", e.target.checked)}
                />
                <span>
                  {t("meta.alley")} — {t("meta.alley.yes")}
                </span>
              </label>
            ) : null}
          </section>
        ) : current ? (
          <section className="ux-panel" aria-labelledby="items-heading">
            <div className="ux-group-head">
              <div>
                <h1 id="items-heading" className="ux-h1">
                  {t(`group.${current.g}` as CopyKey)}
                </h1>
                <p className="ux-lede muted">
                  {t("checklist.groupHint", { done: currentDone, total: current.items.length })}
                </p>
              </div>
              <button type="button" className="ux-text-btn" onClick={markGroupNone}>
                {t("checklist.markAllNone")}
              </button>
            </div>

            {attempted && !isCompleter(answers) && remaining > 0 ? (
              <p className="field-error banner-error" role="alert">
                {t("checklist.incomplete", { n: remaining })}
              </p>
            ) : null}

            <div className="ux-severity-list">
              {current.items.map((item) => (
                <SeverityRow
                  key={item.id}
                  id={item.id}
                  legal={!item.money}
                  value={answers.severityByItemId[item.id]}
                  onChange={(id, s) =>
                    onChange({
                      ...answers,
                      severityByItemId: { ...answers.severityByItemId, [id]: s as Severity },
                    })
                  }
                />
              ))}
            </div>
          </section>
        ) : null}
      </main>

      <div className="ux-footer">
        {phase === "meta" ? (
          <InkButton type="button" onClick={goItems}>
            {t("checklist.continueItems")}
          </InkButton>
        ) : (
          <div className="ux-footer-row">
            <InkButton type="button" variant="ghost" onClick={goPrevGroup}>
              {t("checklist.prev")}
            </InkButton>
            {groupIndex < groups.length - 1 ? (
              <InkButton type="button" onClick={goNextGroup} disabled={!currentComplete}>
                {currentComplete ? t("checklist.nextGroup") : t("checklist.finishGroup")}
              </InkButton>
            ) : (
              <InkButton
                type="button"
                onClick={() => {
                  if (!isCompleter(answers)) {
                    const first = unansweredItemIds(answers)[0] as ItemId | undefined;
                    if (first) {
                      const gi = groups.findIndex((g) => g.items.some((i) => i.id === first));
                      if (gi >= 0) setGroupIndex(gi);
                    }
                  }
                  onSubmit();
                }}
                disabled={!allItemsDone}
              >
                {allItemsDone ? t("checklist.cta") : t("checklist.ctaBlocked")}
              </InkButton>
            )}
          </div>
        )}
      </div>
    </PageFrame>
  );
}
