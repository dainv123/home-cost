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
    answers.wcCount ? `${answers.wcCount} WC` : null,
    answers.yearBuilt || null,
  ].filter(Boolean) as string[];

  const buffer = cashBufferHint(result.p25Vnd, result.p75Vnd);

  return (
    <PageFrame>
      <header className="topbar">
        <BrandMark size="compact" />
        <InkButton type="button" variant="ghost" onClick={onEdit}>
          {t("result.edit")}
        </InkButton>
      </header>

      <main id="main" className="result-shell">
        <p className="meta-chip">II · {t("result.label")}</p>

        <section className="result-hero" aria-labelledby="range-heading">
          <h1 id="range-heading" className="sr-only">
            {t("result.label")}
          </h1>
          <EstimateRange p25={result.p25Vnd} p75={result.p75Vnd} />
          <ul className="result-chips" aria-label={t("result.summary")}>
            {chips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <CashBufferHint buffer={buffer} />
          <div className="result-actions">
            <InkButton type="button" onClick={onCopy}>
              {t("share.copy")}
            </InkButton>
            <InkButton type="button" variant="ghost" onClick={onEdit}>
              {t("result.edit")}
            </InkButton>
            {copied ? (
              <p className="share-ok" aria-live="polite">
                {t("share.copied")}
              </p>
            ) : null}
          </div>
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

        {(result.flags.structural || result.flags.uncertain || result.flags.legal) && (
          <section className="flag-stack" aria-label={t("result.flags")}>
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
        )}

        {/* Trust (explain) before decision (next steps) — F04 then F06 */}
        <EstimateExplain result={result} answers={answers} />
        <NextStepChoices />
      </main>

      <PageFooter text={t("result.disclaimer")} />
    </PageFrame>
  );
}
