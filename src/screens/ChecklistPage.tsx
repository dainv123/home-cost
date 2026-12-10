import { DISTRICTS, GROUP_ORDER, type HouseType, type ItemId, type Severity } from "../data/catalog";
import { BrandMark } from "../components/BrandMark";
import { ChoiceRow } from "../components/ChoiceRow";
import { CompleterBar } from "../components/CompleterBar";
import { Field, TextField } from "../components/Field";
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
  const errors = metadataErrors(answers);
  const remaining = remainingCount(answers);
  const districts = answers.city ? DISTRICTS[answers.city] : [];
  const showAlley = answers.houseType === "townhouse";
  const floorLabel =
    answers.houseType === "apartment" ? t("meta.floor.apartment") : t("meta.floor.townhouse");

  function set<K extends keyof Answers>(key: K, value: Answers[K]) {
    onChange({ ...answers, [key]: value });
  }

  const visible = visibleItems(answers.houseType);
  const groups = GROUP_ORDER.map((g) => ({
    g,
    items: visible.filter((i) => i.group === g),
  })).filter((row) => row.items.length > 0);

  const totalItems = visible.length;
  const answeredItems = totalItems - unansweredItemIds(answers).length;
  const progress = totalItems === 0 ? 0 : Math.round((answeredItems / totalItems) * 100);
  const metaReady = Object.keys(errors).length === 0;
  const metaMissing = Object.keys(errors).length;

  function focusFirstGap() {
    if (!metaReady) {
      const el = document.querySelector<HTMLElement>(
        "#city, #district, #area, #wc, #floor, input[name='houseType']",
      );
      el?.focus();
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    const first = unansweredItemIds(answers)[0] as ItemId | undefined;
    const el = first
      ? document.querySelector<HTMLInputElement>(`input[name="sev-${first}"]`)
      : null;
    el?.focus();
    el?.closest(".severity")?.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  return (
    <PageFrame>
      <header className="topbar">
        <BrandMark size="compact" />
        <button type="button" className="ink-btn ghost" onClick={onBack}>
          {t("checklist.back")}
        </button>
      </header>

      <div className="progress-sticky" aria-hidden={false}>
        <div className="progress-sticky-row">
          <p className="progress-sticky-label">
            {metaReady
              ? t("checklist.progressShort", { done: answeredItems, total: totalItems })
              : t("checklist.metaPending")}
          </p>
          <span className="progress-sticky-pct">{progress}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label={t("checklist.progress", {
            done: answeredItems,
            total: totalItems,
            meta: metaReady ? t("checklist.metaReady") : t("checklist.metaPending"),
          })}
        >
          <span className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <main id="main" className="checklist-shell">
        <div className="checklist-head">
          <h1 className="title">{t("checklist.title")}</h1>
          <p className="checklist-lede muted">{t("checklist.lede")}</p>
        </div>

        {attempted && !isCompleter(answers) ? (
          <p className="field-error banner-error" role="alert">
            {t("checklist.incomplete", { n: remaining })}
          </p>
        ) : null}

        <section
          className={metaReady ? "form-block is-ready" : "form-block"}
          aria-labelledby="meta-heading"
        >
          <div className="form-block-head">
            <div>
              <p className="step-kicker">{t("checklist.step1")}</p>
              <h2 id="meta-heading" className="form-block-title">
                {t("meta.section")}
              </h2>
            </div>
            <span className={metaReady ? "step-badge on" : "step-badge"}>
              {metaReady
                ? t("checklist.stepDone")
                : t("checklist.stepLeft", { n: metaMissing })}
            </span>
          </div>
          <p className="muted form-block-hint">{t("meta.hint")}</p>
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
          {attempted && errors.houseType ? (
            <p className="field-error">{t("meta.required", { field: t("meta.houseType") })}</p>
          ) : null}

          <div className="meta-grid">
            <Field
              label={t("meta.city")}
              htmlFor="city"
              error={attempted && errors.city ? t("meta.required", { field: t("meta.city") }) : undefined}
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
                attempted && errors.districtId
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
              error={attempted && errors.areaM2 ? t("meta.area.invalid") : undefined}
            />
            <TextField
              id="wc"
              label={t("meta.wc")}
              inputMode="numeric"
              value={answers.wcCount}
              onChange={(e) => set("wcCount", e.target.value)}
              error={attempted && errors.wcCount ? t("meta.wc.invalid") : undefined}
            />
            <TextField
              id="year"
              label={t("meta.year")}
              hint={t("meta.year.optional")}
              inputMode="numeric"
              value={answers.yearBuilt}
              onChange={(e) => set("yearBuilt", e.target.value)}
              error={attempted && errors.yearBuilt ? t("meta.year.invalid") : undefined}
            />
            <TextField
              id="floor"
              label={floorLabel}
              inputMode="numeric"
              value={answers.floorCount}
              onChange={(e) => set("floorCount", e.target.value)}
              error={attempted && errors.floorCount ? t("meta.floor.invalid") : undefined}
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

        <section className="form-block" aria-labelledby="items-heading">
          <div className="form-block-head">
            <div>
              <p className="step-kicker">{t("checklist.step2")}</p>
              <h2 id="items-heading" className="form-block-title">
                {t("items.section")}
              </h2>
            </div>
            <span className="step-badge">
              {t("checklist.progressShort", { done: answeredItems, total: totalItems })}
            </span>
          </div>
          <p className="muted form-block-hint">{t("items.hint")}</p>
          {groups.map((row) => {
            const done = row.items.filter((i) => {
              const s = answers.severityByItemId[i.id];
              return s === "none" || s === "light" || s === "heavy";
            }).length;
            const complete = done === row.items.length && row.items.length > 0;
            return (
              <section
                key={row.g}
                className={complete ? "item-group is-complete" : "item-group"}
              >
                <div className="item-group-head">
                  <h3 className="group-h">{t(`group.${row.g}` as CopyKey)}</h3>
                  <span className={complete ? "item-group-count on" : "item-group-count muted"}>
                    {complete
                      ? t("checklist.groupDone")
                      : `${done}/${row.items.length}`}
                  </span>
                </div>
                {row.items.map((item) => (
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
              </section>
            );
          })}
        </section>
      </main>

      <CompleterBar
        remaining={remaining}
        progress={progress}
        onSubmit={() => {
          if (!isCompleter(answers)) focusFirstGap();
          onSubmit();
        }}
      />
    </PageFrame>
  );
}
