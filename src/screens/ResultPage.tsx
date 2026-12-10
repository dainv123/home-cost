import { DISTRICTS } from "../data/catalog";
import { BrandMark } from "../components/BrandMark";
import { CashBufferHint } from "../components/CashBufferHint";
import { EstimateExplain } from "../components/EstimateExplain";
import { EstimateRange } from "../components/EstimateRange";
import { FlagNotice } from "../components/FlagNotice";
import { InkButton } from "../components/InkButton";
import { NextStepChoices } from "../components/NextStepChoices";
import { PageFooter } from "../components/PageFooter";
import { PageFrame } from "../components/PageFrame";
import { t } from "../copy/vi";
import { cashBufferHint, type EstimateResult } from "../engine/estimate";
import type { Answers } from "../engine/formRules";

export function ResultPage({
  answers,
  result,
  copied,
  fallbackUrl,
  onEdit,
  onCopy,
}: {
  answers: Answers;
  result: EstimateResult;
  copied: boolean;
  fallbackUrl: string | null;
  onEdit: () => void;
  onCopy: () => void;
}) {
  const cityLabel = answers.city === "hcm" ? t("meta.city.hcm") : t("meta.city.hn");
  const typeLabel =
    answers.houseType === "apartment" ? t("meta.houseType.apartment") : t("meta.houseType.townhouse");
  const district =
    answers.city && answers.districtId
      ? DISTRICTS[answers.city].find((d) => d.id === answers.districtId)?.label
      : "";

  const chips = [
    typeLabel,
    answers.areaM2 ? `${answers.areaM2} ${t("meta.area.suffix")}` : null,
    district,
    cityLabel,
  ].filter(Boolean) as string[];

  const buffer = cashBufferHint(result.p25Vnd, result.p75Vnd);
  const hasFlags = result.flags.structural || result.flags.uncertain || result.flags.legal;

  return (
    <PageFrame>
      <header className="topbar">
        <BrandMark size="compact" />
        <InkButton type="button" variant="ghost" onClick={onEdit}>
          {t("result.edit")}
        </InkButton>
      </header>

      <main id="main" className="result-shell ux-shell">
        <section className="ux-result-hero" aria-labelledby="range-heading">
          <h1 id="range-heading" className="ux-h1">
            {t("result.heading")}
          </h1>
          <EstimateRange p25={result.p25Vnd} p75={result.p75Vnd} />
          <p className="ux-result-note muted">{t("result.lede")}</p>
          <ul className="result-chips" aria-label={t("result.summary")}>
            {chips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <CashBufferHint buffer={buffer} />
        </section>

        {hasFlags ? (
          <section className="flag-stack ux-flags" aria-label={t("result.flags")}>
            {result.flags.structural ? (
              <FlagNotice
                title={t("flag.structure.title")}
                body={t("flag.structure.body")}
                cta={t("flag.structure.cta")}
              />
            ) : null}
            {result.flags.uncertain ? (
              <FlagNotice title={t("flag.uncertain.title")} body={t("flag.uncertain.body")} />
            ) : null}
            {result.flags.legal ? (
              <FlagNotice
                tone="warn"
                title={t("flag.legal.title")}
                body={t("flag.legal.body")}
                cta={t("flag.legal.cta")}
              />
            ) : null}
          </section>
        ) : null}

        <NextStepChoices />

        <section className="ux-share" aria-label={t("share.copy")}>
          <div className="ux-share-row">
            <InkButton type="button" variant="primary" className="ink-btn-icon" onClick={onCopy}>
              <svg
                className="ink-btn__icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6.4 9.6a3.2 3.2 0 0 0 4.53.15l1.6-1.6a3.2 3.2 0 0 0-4.53-4.53L7.2 4.4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.6 6.4a3.2 3.2 0 0 0-4.53-.15l-1.6 1.6a3.2 3.2 0 1 0 4.53 4.53L8.8 11.6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {t("share.copy")}
            </InkButton>
            <button type="button" className="ux-text-btn" onClick={onEdit}>
              {t("result.edit")}
            </button>
          </div>
          {copied ? (
            <p className="share-ok" aria-live="polite">
              {t("share.copied")}
            </p>
          ) : null}
          {fallbackUrl ? (
            <div className="field share-fallback">
              <label htmlFor="share-url">{t("share.urlLabel")}</label>
              <p className="field-error">{t("share.copyFail")}</p>
              <input
                id="share-url"
                readOnly
                value={fallbackUrl}
                onFocus={(e) => e.target.select()}
              />
            </div>
          ) : null}
        </section>

        <EstimateExplain result={result} answers={answers} />
      </main>

      <PageFooter text={t("result.disclaimer")} />
    </PageFrame>
  );
}
