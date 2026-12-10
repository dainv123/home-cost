import { ITEMS } from "../data/catalog";
import { t, type CopyKey } from "../copy/vi";
import type { EstimateResult } from "../engine/estimate";

function trieu(vnd: number): string {
  const n = vnd / 1_000_000;
  return n.toLocaleString("vi-VN", {
    maximumFractionDigits: 1,
    minimumFractionDigits: n < 10 ? 1 : 0,
  });
}

export function EstimateExplain({ result }: { result: EstimateResult }) {
  const top = [...result.lines]
    .map((line) => ({
      ...line,
      mid: (line.p25 + line.p75) / 2,
      label: t(`item.${line.id}` as CopyKey),
      group: ITEMS.find((i) => i.id === line.id)?.group,
    }))
    .sort((a, b) => b.mid - a.mid)
    .slice(0, 5);

  return (
    <section className="explain-panel" aria-labelledby="why-number">
      <p className="meta-chip">III · {t("result.whyLabel")}</p>
      <h2 id="why-number" className="explain-title">
        {t("result.whyTitle")}
      </h2>
      <p className="muted explain-body">{t("result.whyBody")}</p>
      <ul className="explain-steps">
        <li>{t("result.whyStep1")}</li>
        <li>{t("result.whyStep2")}</li>
        <li>{t("result.whyStep3")}</li>
      </ul>
      {top.length > 0 ? (
        <>
          <p className="meta-chip">{t("result.whyDrivers")}</p>
          <ul className="explain-drivers">
            {top.map((row) => (
              <li key={row.id}>
                <span>
                  #{row.id} {row.label}
                </span>
                <span className="font-mono">
                  {trieu(row.p25)}–{trieu(row.p75)}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="muted">{t("result.whyEmpty")}</p>
      )}
      {result.capped ? <p className="explain-cap">{t("result.whyCapped")}</p> : null}
    </section>
  );
}
