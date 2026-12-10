import {
  CITATION,
  ITEMS,
  SEVERITY_FACTOR,
  WC_M2,
  type City,
  type ItemId,
} from "../data/catalog";
import { WORK_SCOPE, qtyLabel } from "../data/workScope";
import { t, type CopyKey } from "../copy/vi";
import type { EstimateResult } from "../engine/estimate";
import {
  parseArea,
  parseFloor,
  parseWc,
  parseYear,
  type Answers,
} from "../engine/formRules";

function trieu(vnd: number): string {
  const n = vnd / 1_000_000;
  return n.toLocaleString("vi-VN", {
    maximumFractionDigits: 1,
    minimumFractionDigits: n < 10 ? 1 : 0,
  });
}

function vnd(n: number): string {
  return n.toLocaleString("vi-VN");
}

function hostLabel(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function yearFactor(year: number | "empty"): number {
  if (year === "empty") return 1;
  if (year < 1980) return 1.12;
  if (year <= 1999) return 1.06;
  if (year <= 2015) return 1.02;
  return 1;
}

export function EstimateExplain({
  result,
  answers,
  filterQuery = "",
}: {
  result: EstimateResult;
  answers: Answers;
  filterQuery?: string;
}) {
  const city = (answers.city || "hn") as City;
  const cityLabel = city === "hcm" ? t("meta.city.hcm") : t("meta.city.hn");
  const cite = result.citationUrl || CITATION[city];
  const area = parseArea(answers.areaM2);
  const wc = parseWc(answers.wcCount);
  const year = parseYear(answers.yearBuilt) ?? "empty";
  const floor = parseFloor(answers.floorCount);
  const yf = yearFactor(year);
  const alley =
    answers.houseType === "townhouse" && answers.alleyUnder3m ? 1.08 : 1;

  const needle = filterQuery.trim().toLowerCase();

  const drivers = [...result.lines]
    .map((line) => {
      const item = ITEMS.find((i) => i.id === line.id);
      const sev = answers.severityByItemId[line.id];
      const scope = WORK_SCOPE[line.id as ItemId];
      const rate = item?.rates[city];
      const factor = sev && sev !== "na" ? SEVERITY_FACTOR[sev] : 0;
      let qty = 0;
      if (item?.qty === "area") qty = area ?? 0;
      if (item?.qty === "wc") qty = (wc ?? 0) * WC_M2;
      let floorF = 1;
      if (
        answers.houseType === "apartment" &&
        floor !== null &&
        floor >= 8 &&
        ["9", "10", "11", "12", "17", "18", "19", "20", "21"].includes(line.id)
      ) {
        floorF = 1.04;
      }
      return {
        ...line,
        mid: (line.p25 + line.p75) / 2,
        label: t(`item.${line.id}` as CopyKey),
        sev,
        item,
        scope,
        rate,
        factor,
        qty,
        light: yf * alley * floorF,
      };
    })
    .sort((a, b) => b.mid - a.mid)
    .slice(0, 8)
    .filter((row) => {
      if (!needle) return true;
      const hay = [
        row.label,
        row.id,
        row.scope?.work ?? "",
        row.scope?.materials ?? "",
        cite,
        hostLabel(cite),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(needle);
    });

  return (
    <details
      key={needle || "all"}
      className="explain-panel lumina-why"
      open={needle ? true : undefined}
    >
      <summary className="explain-summary">
        <span className="explain-summary-title">{t("result.whyTitle")}</span>
        <span className="explain-summary-hint muted">{t("result.whyToggle")}</span>
      </summary>

      <div className="explain-body-wrap">
        <p className="muted explain-body">{t("result.whyBody")}</p>

        <div className="explain-facts">
          <div>
            <span className="meta-chip">{t("result.whyCity")}</span>
            <p>{cityLabel}</p>
          </div>
          <div>
            <span className="meta-chip">{t("result.whyQty")}</span>
            <p>
              {area != null ? `${area} m²` : "—"}
              {wc != null ? ` · ${wc} WC` : ""}
              {answers.yearBuilt ? ` · ${answers.yearBuilt}` : ""}
            </p>
          </div>
          <div>
            <span className="meta-chip">{t("result.whyCoeffs")}</span>
            <p>
              năm ×{yf.toFixed(2)}
              {alley !== 1 ? ` · hẻm ×${alley.toFixed(2)}` : ""}
            </p>
          </div>
        </div>

        <div className="explain-ref">
          <p className="meta-chip">{t("result.whyRef")}</p>
          <a href={cite} target="_blank" rel="noopener noreferrer">
            {hostLabel(cite)}
            <span className="explain-ref-arrow">↗</span>
          </a>
          <p className="muted explain-ref-note">{t("result.whyRefNote")}</p>
          <p className="explain-ref-url">
            <a href={cite} target="_blank" rel="noopener noreferrer">
              {cite}
            </a>
          </p>
        </div>

        {drivers.length > 0 ? (
          <>
            <p className="meta-chip">{t("result.whyDrivers")}</p>
            <ul className="explain-drivers detail">
              {drivers.map((row) => (
                <li key={row.id}>
                  <div className="driver-head">
                    <div>
                      <p className="driver-title">
                        #{row.id} {row.label}
                      </p>
                      <p className="driver-sev muted">
                        {row.sev === "heavy"
                          ? t("severity.heavy")
                          : row.sev === "light"
                            ? t("severity.light")
                            : "—"}
                        {row.item ? ` · ${qtyLabel(row.item.qty)}` : ""}
                        {row.factor ? ` · ×${row.factor}` : ""}
                      </p>
                    </div>
                    <p className="driver-range font-mono">
                      {trieu(row.p25)}–{trieu(row.p75)}{" "}
                      <span className="muted">{t("result.unit")}</span>
                    </p>
                  </div>
                  {row.scope ? (
                    <dl className="driver-meta">
                      <div>
                        <dt>{t("result.whyWork")}</dt>
                        <dd>{row.scope.work}</dd>
                      </div>
                      <div>
                        <dt>{t("result.whyMaterials")}</dt>
                        <dd>{row.scope.materials}</dd>
                      </div>
                      {row.rate && row.item && row.item.qty !== "none" ? (
                        <div>
                          <dt>{t("result.whyRate")}</dt>
                          <dd>
                            {vnd(row.rate.p25)}–{vnd(row.rate.p75)}{" "}
                            {t("result.whyRateUnit")} · qty {row.qty}
                            {row.light !== 1 ? ` · hệ số ×${row.light.toFixed(2)}` : ""}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  ) : null}
                </li>
              ))}
            </ul>
          </>
        ) : needle ? (
          <p className="muted">{t("result.whyEmptyFilter")}</p>
        ) : (
          <p className="muted">{t("result.whyEmpty")}</p>
        )}
        {result.capped ? <p className="explain-cap">{t("result.whyCapped")}</p> : null}
      </div>
    </details>
  );
}
