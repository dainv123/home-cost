import { t } from "../copy/vi";
import type { CashBuffer } from "../engine/estimate";

function trieu(vnd: number): string {
  const n = vnd / 1_000_000;
  return n.toLocaleString("vi-VN", {
    maximumFractionDigits: 1,
    minimumFractionDigits: n > 0 && n < 10 ? 1 : 0,
  });
}

export function CashBufferHint({ buffer }: { buffer: CashBuffer }) {
  if (buffer.midVnd <= 0) return null;

  return (
    <aside className="cash-buffer" aria-labelledby="cash-buffer-heading">
      <h2 id="cash-buffer-heading" className="cash-buffer-title">
        {t("buffer.title")}
      </h2>
      <p className="cash-buffer-range">
        {trieu(buffer.lowVnd)} – {trieu(buffer.highVnd)}
        <span className="unit">{t("result.unit")}</span>
      </p>
      <p className="cash-buffer-note">{t("buffer.note", { pct: buffer.pctOfRepairMid })}</p>
    </aside>
  );
}
