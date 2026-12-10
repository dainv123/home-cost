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
    <section className="mt-10 border border-line bg-panel/80 p-5 md:p-6" aria-labelledby="why-number">
      <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-mute uppercase">
        III · {t("result.whyLabel")}
      </p>
      <h2 id="why-number" className="mb-3 text-lg font-semibold tracking-tight text-ink">
        {t("result.whyTitle")}
      </h2>
      <p className="mb-4 text-sm leading-relaxed text-mute">{t("result.whyBody")}</p>
      <ul className="mb-5 space-y-2 text-sm text-mute">
        <li>· {t("result.whyStep1")}</li>
        <li>· {t("result.whyStep2")}</li>
        <li>· {t("result.whyStep3")}</li>
      </ul>
      {top.length > 0 ? (
        <>
          <p className="mb-3 text-xs font-semibold tracking-wide text-mute uppercase">
            {t("result.whyDrivers")}
          </p>
          <ul className="divide-y divide-line border border-line">
            {top.map((row) => (
              <li
                key={row.id}
                className="flex items-baseline justify-between gap-4 px-3 py-2.5 font-mono text-sm"
              >
                <span className="text-ink/90">
                  #{row.id} {row.label}
                </span>
                <span className="shrink-0 text-mute">
                  {trieu(row.p25)}–{trieu(row.p75)}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="text-sm text-mute">{t("result.whyEmpty")}</p>
      )}
      {result.capped ? (
        <p className="mt-4 text-sm text-ember">{t("result.whyCapped")}</p>
      ) : null}
    </section>
  );
}
