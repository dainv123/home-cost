import { DISTRICTS } from "../data/catalog";
import { BrandMark } from "../components/BrandMark";
import { EstimateExplain } from "../components/EstimateExplain";
import { EstimateRange } from "../components/EstimateRange";
import { FlagNotice } from "../components/FlagNotice";
import { InkButton } from "../components/InkButton";
import { PageFooter } from "../components/PageFooter";
import { PageFrame } from "../components/PageFrame";
import { SectionRail } from "../components/SectionRail";
import { SourceCite } from "../components/SourceCite";
import { t } from "../copy/vi";
import type { EstimateResult } from "../engine/estimate";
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

  return (
    <PageFrame>
      <div className="topbar">
        <BrandMark size="compact" />
        <InkButton type="button" variant="ghost" onClick={onEdit}>
          {t("result.edit")}
        </InkButton>
      </div>
      <SectionRail />
      <main id="main" className="result-panel">
        <p className="mb-2 font-mono text-[11px] tracking-[0.22em] text-mute uppercase">
          II · Estimate
        </p>
        <p className="group-h">{t("result.label")}</p>
        <div className="range-block">
          <EstimateRange p25={result.p25Vnd} p75={result.p75Vnd} />
        </div>
        <p className="result-meta">
          {typeLabel} {answers.areaM2} {t("meta.area.suffix")}, {district}, {cityLabel} ·{" "}
          {answers.wcCount} WC
          {answers.yearBuilt ? ` · ${answers.yearBuilt}` : ""}
        </p>
        <SourceCite href={result.citationUrl} />
        <div className="flag-stack">
          {result.flags.structural ? (
            <FlagNotice title={t("flag.structure.title")} body={t("flag.structure.body")} />
          ) : null}
          {result.flags.uncertain ? (
            <FlagNotice title={t("flag.uncertain.title")} body={t("flag.uncertain.body")} />
          ) : null}
          {result.flags.legal ? (
            <FlagNotice tone="note" title={t("flag.legal.title")} body={t("flag.legal.body")} />
          ) : null}
        </div>
        <EstimateExplain result={result} />
        <div className="result-actions">
          <InkButton type="button" onClick={onCopy}>
            {t("share.copy")}
          </InkButton>
          {copied ? (
            <p className="share-ok" aria-live="polite">
              {t("share.copied")}
            </p>
          ) : null}
        </div>
        {fallbackUrl ? (
          <div className="field">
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
      </main>
      <PageFooter text={t("result.disclaimer")} />
    </PageFrame>
  );
}
