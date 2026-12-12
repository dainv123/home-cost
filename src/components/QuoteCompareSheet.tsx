import { useMemo, useState } from "react";
import { Sheet } from "./Sheet";
import { formatTrieu, type EstimateResult } from "../engine/estimate";
import {
  compareQuote,
  digitsOnly,
  formatDong,
  formatInputDisplay,
  type QuoteBand,
  type QuoteUnit,
} from "../engine/quoteCompare";
import { track } from "../analytics/track";

const BAND_LABEL: Record<QuoteBand, string> = {
  below: "Thấp hơn khoảng ước",
  inside: "Nằm trong khoảng ước",
  above: "Cao hơn khoảng ước",
  far_above: "Cao hơn nhiều so với khoảng ước",
};

type LineQuote = { id: string; amount: string };

export function QuoteCompareSheet({
  result,
  onClose,
  onToast,
}: {
  result: EstimateResult;
  onClose: () => void;
  onToast: (msg: string) => void;
}) {
  const [unit, setUnit] = useState<QuoteUnit>("dong");
  const [rawDigits, setRawDigits] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [lineQuotes, setLineQuotes] = useState<LineQuote[]>([]);
  const [copied, setCopied] = useState(false);

  const topLines = useMemo(
    () => [...result.lines].sort((a, b) => b.p75 - a.p75).slice(0, 3),
    [result.lines],
  );

  const comparison = useMemo(() => {
    if (!submitted) return null;
    return compareQuote({
      raw: rawDigits,
      unit,
      rangeP25Vnd: result.p25Vnd,
      rangeP75Vnd: result.p75Vnd,
      lines: result.lines,
    });
  }, [submitted, rawDigits, unit, result]);

  const displayValue = formatInputDisplay(rawDigits);
  const previewVnd =
    rawDigits.length > 0
      ? unit === "trieu"
        ? Number(rawDigits) * 1_000_000
        : Number(rawDigits)
      : null;

  function onRawChange(value: string) {
    setSubmitted(false);
    setCopied(false);
    setRawDigits(digitsOnly(value));
  }

  function onCompare() {
    setSubmitted(true);
    const r = compareQuote({
      raw: rawDigits,
      unit,
      rangeP25Vnd: result.p25Vnd,
      rangeP75Vnd: result.p75Vnd,
      lines: result.lines,
    });
    if (r.error) return;
    track("quote_compare_submit", { quoteTotal: r.quoteVnd, vsBand: r.band });
  }

  function ensureLineRows() {
    if (lineQuotes.length > 0) return;
    setLineQuotes(topLines.map((l) => ({ id: l.id, amount: "" })));
  }

  async function copySummary() {
    if (!comparison || comparison.error) return;
    const extra =
      lineQuotes.filter((l) => digitsOnly(l.amount)).length > 0
        ? "\nChi tiết dòng (bạn nhập):\n" +
          lineQuotes
            .filter((l) => digitsOnly(l.amount))
            .map((l) => {
              const label = topLines.find((t) => t.id === l.id)?.label ?? l.id;
              const v =
                unit === "trieu"
                  ? Number(digitsOnly(l.amount)) * 1_000_000
                  : Number(digitsOnly(l.amount));
              return `- ${label}: ${formatDong(v)} đ`;
            })
            .join("\n")
        : "";
    const text = comparison.summary + (note ? `\nGhi chú: ${note}` : "") + extra;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onToast("Đã sao chép tóm tắt so sánh");
    } catch {
      onToast("Không sao chép được — chọn và copy thủ công trong ô tóm tắt");
    }
  }

  return (
    <Sheet title="So với báo giá thợ" onClose={onClose}>
      <p className="muted" style={{ margin: 0 }}>
        Khoảng checklist của bạn:{" "}
        <strong>
          {formatTrieu(result.p25Vnd)}–{formatTrieu(result.p75Vnd)} triệu đồng
        </strong>
        . Mọi phép so sánh dùng đơn vị đồng.
      </p>

      <div className="field">
        <label htmlFor="quote">Tổng báo giá thợ</label>
        <div className="unit-toggle" role="group" aria-label="Đơn vị nhập">
          <button
            type="button"
            className="chip"
            aria-pressed={unit === "dong"}
            onClick={() => {
              setUnit("dong");
              setSubmitted(false);
            }}
          >
            Đồng
          </button>
          <button
            type="button"
            className="chip"
            aria-pressed={unit === "trieu"}
            onClick={() => {
              setUnit("trieu");
              setSubmitted(false);
            }}
          >
            Triệu
          </button>
        </div>
        <input
          id="quote"
          inputMode="numeric"
          value={displayValue}
          onChange={(e) => onRawChange(e.target.value)}
          placeholder={unit === "trieu" ? "Ví dụ: 120" : "Ví dụ: 120.000.000"}
          aria-describedby="quote-hint"
        />
        <p id="quote-hint" className="muted" style={{ margin: "8px 0 0" }}>
          {previewVnd && Number.isFinite(previewVnd) && previewVnd > 0
            ? `Đang hiểu là ${formatDong(previewVnd)} đồng`
            : unit === "trieu"
              ? "Nhập số triệu (ví dụ 120 = 120.000.000 đồng)."
              : "Nhập số đồng; có thể gõ có hoặc không dấu chấm ngăn cách."}
        </p>
      </div>

      <div className="field">
        <label htmlFor="qnote">Ghi chú (không bắt buộc)</label>
        <input id="qnote" value={note} onChange={(e) => setNote(e.target.value)} />
      </div>

      <button
        type="button"
        className="btn btn-primary btn-block"
        disabled={!rawDigits || Number(rawDigits) <= 0}
        onClick={onCompare}
      >
        So sánh
      </button>

      {comparison?.error ? (
        <p className="err" role="alert">
          {comparison.error}
        </p>
      ) : null}

      {comparison && !comparison.error ? (
        <div className="stack quote-result">
          {comparison.warning ? (
            <p className="banner" role="status">
              {comparison.warning}
            </p>
          ) : null}

          <div className="card stack-tight">
            <p style={{ margin: 0, fontWeight: 700 }}>{BAND_LABEL[comparison.band]}</p>
            <p className="muted" style={{ margin: 0 }}>
              Báo giá {formatDong(comparison.quoteVnd)} đ · lệch mức giữa{" "}
              {comparison.pctOfMid > 0 ? "+" : ""}
              {comparison.pctOfMid}% ({formatDong(comparison.gapVnd)} đ)
            </p>
            <div
              className="range-track"
              role="img"
              aria-label={`Thanh khoảng: thấp ${formatTrieu(result.p25Vnd)} triệu, cao ${formatTrieu(result.p75Vnd)} triệu, báo giá tại ${formatDong(comparison.quoteVnd)} đồng`}
            >
              <div
                className="range-band"
                style={{
                  left: `${comparison.p25MarkerPct}%`,
                  width: `${Math.max(2, comparison.p75MarkerPct - comparison.p25MarkerPct)}%`,
                }}
              />
              <div className="range-marker" style={{ left: `${comparison.markerPct}%` }} />
            </div>
            <div className="range-legend muted">
              <span>Thấp {formatTrieu(result.p25Vnd)}tr</span>
              <span>Cao {formatTrieu(result.p75Vnd)}tr</span>
            </div>
          </div>

          {comparison.drivers.length > 0 ? (
            <div className="card stack-tight">
              <p style={{ margin: 0, fontWeight: 700 }}>Hạng mục checklist dễ giải thích chênh</p>
              <ul className="list-quiet">
                {comparison.drivers.map((d) => (
                  <li key={d.label}>
                    <span>{d.label}</span>
                    <span>
                      {formatTrieu(d.p25)}–{formatTrieu(d.p75)} tr
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="card stack-tight">
            <p style={{ margin: 0, fontWeight: 700 }}>Nên hỏi thợ</p>
            <ul className="ask-list">
              {comparison.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>

          <div className="card stack-tight">
            <p style={{ margin: 0, fontWeight: 700 }}>Gợi ý (bạn tự quyết)</p>
            <p className="muted" style={{ margin: 0 }}>
              {comparison.suggestion}
            </p>
          </div>

          <details
            className="why"
            onToggle={(e) => {
              if ((e.target as HTMLDetailsElement).open) ensureLineRows();
            }}
          >
            <summary>Nhập thêm theo hạng mục lớn (tuỳ chọn)</summary>
            <p className="muted">
              Chỉ để đối chiếu nhanh — không thay báo giá thợ chi tiết. Dùng cùng đơn vị đang chọn.
            </p>
            <div className="stack-tight">
              {topLines.map((line) => {
                const row = lineQuotes.find((l) => l.id === line.id);
                return (
                  <div className="field" key={line.id}>
                    <label htmlFor={`lq-${line.id}`}>
                      {line.label}{" "}
                      <span className="muted">
                        (checklist ~{formatTrieu(line.p25)}–{formatTrieu(line.p75)} tr)
                      </span>
                    </label>
                    <input
                      id={`lq-${line.id}`}
                      inputMode="numeric"
                      value={row ? formatInputDisplay(row.amount) : ""}
                      onChange={(e) => {
                        const amount = digitsOnly(e.target.value);
                        setLineQuotes((prev) => {
                          const base =
                            prev.length > 0
                              ? prev
                              : topLines.map((t) => ({ id: t.id, amount: "" }));
                          return base.map((l) => (l.id === line.id ? { ...l, amount } : l));
                        });
                      }}
                      placeholder={unit === "trieu" ? "Số triệu" : "Số đồng"}
                    />
                  </div>
                );
              })}
            </div>
          </details>

          <div className="field">
            <label htmlFor="quote-summary">Tóm tắt gửi MG / thợ</label>
            <textarea
              id="quote-summary"
              readOnly
              rows={6}
              value={
                comparison.summary +
                (note ? `\nGhi chú: ${note}` : "")
              }
              onFocus={(e) => e.target.select()}
            />
          </div>
          <button type="button" className="btn btn-primary btn-block" onClick={copySummary}>
            Sao chép tóm tắt
          </button>
          {copied ? <p className="muted">Đã sao chép vào bộ nhớ tạm.</p> : null}
        </div>
      ) : null}
    </Sheet>
  );
}
