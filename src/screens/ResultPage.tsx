import { useMemo, useState } from "react";
import { GROUP_LABEL, type ItemGroup } from "../data/catalog";
import { Sheet } from "../components/Sheet";
import { estimate, formatTrieu } from "../engine/estimate";
import { isCompleter, remainingCount, type Answers } from "../engine/formRules";
import { shareUrl } from "../engine/share";
import { track } from "../analytics/track";

const CONF_LABEL = { low: "Thấp", medium: "Trung bình", high: "Cao" } as const;

const PROMPTS = [
  "Mang số này hỏi thợ khảo sát",
  "Dùng để thương lượng nhẹ với chủ/MG",
  "Hoãn cọc đến khi rõ pháp lý / báo giá",
  "Xem căn khác",
] as const;

type ActionChip = "negotiate" | "postpone" | "deposit" | "none" | "other";

export function ResultPage({
  answers,
  onEdit,
  onFresh,
}: {
  answers: Answers;
  onEdit: () => void;
  onFresh: () => void;
}) {
  const result = useMemo(() => estimate(answers), [answers]);
  const complete = isCompleter(answers);
  const remaining = remainingCount(answers);
  const [copied, setCopied] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [actionOpen, setActionOpen] = useState(false);
  const [quoteTotal, setQuoteTotal] = useState("");
  const [quoteNote, setQuoteNote] = useState("");
  const [quoteBand, setQuoteBand] = useState<string | null>(null);
  const [action, setAction] = useState<ActionChip | null>(null);
  const [actionDetail, setActionDetail] = useState("");
  const [actionErr, setActionErr] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);

  async function onCopy() {
    if (!complete) return;
    const url = shareUrl(window.location.origin, window.location.pathname, answers);
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setFallbackUrl(null);
      track("result_share_copy", { method: "clipboard" });
      setToast("Đã sao chép — gửi Zalo/MG được");
    } catch {
      setCopied(false);
      setFallbackUrl(url);
      track("result_share_copy", { method: "fallback" });
    }
  }

  function compareQuote() {
    const n = Number(String(quoteTotal).replace(/[^0-9]/g, ""));
    if (!Number.isFinite(n) || n <= 0) return;
    const mid = (result.p25Vnd + result.p75Vnd) / 2;
    let band = "inside";
    if (n < result.p25Vnd) band = "below";
    else if (n > result.p75Vnd) band = "above";
    const pct = mid > 0 ? Math.round(((n - mid) / mid) * 100) : 0;
    setQuoteBand(
      band === "inside"
        ? "Nằm trong khoảng ước tính của checklist."
        : band === "below"
          ? `Thấp hơn khoảng giữa khoảng ${Math.abs(pct)}%. Hỏi thợ đã gồm phá dỡ / chống thấm / xà bần chưa?`
          : `Cao hơn khoảng giữa khoảng ${Math.abs(pct)}%. Hỏi rõ vật tư, bảo hành và hạng mục phát sinh.`,
    );
    track("quote_compare_submit", { quoteTotal: n, vsBand: band });
  }

  function submitAction() {
    if (!action) return;
    if ((action === "negotiate" || action === "postpone") && actionDetail.trim().length < 10) {
      setActionErr("Nhập mô tả ngắn (≥10 ký tự) cho thương lượng / hoãn cọc.");
      return;
    }
    setActionErr(null);
    track("decision_action_submit", { action, hasDetail: actionDetail.trim().length >= 10 });
    setActionOpen(false);
    setToast("Đã ghi nhận bước tiếp theo");
  }

  return (
    <div className="stack">
      <div className="topbar">
        <span className="brand">Kết quả</span>
        <button type="button" className="btn btn-ghost" onClick={onFresh}>Căn mới</button>
      </div>

      {!complete ? (
        <div className="banner" role="status">
          Độ tin cậy thấp — còn {remaining} hạng mục. Sao chép link chỉ mở khi đủ ≥80%.
        </div>
      ) : null}

      <div className="range-box">
        <p className="meta" style={{ color: "rgba(244,255,249,0.75)" }}>Khoảng sửa ước tính</p>
        <p className="range-num">
          {formatTrieu(result.p25Vnd)} – {formatTrieu(result.p75Vnd)} triệu đ
        </p>
        <div className="row">
          <span className="pill">Độ tin cậy: {CONF_LABEL[result.confidence]}</span>
          {result.flags.structural ? <span className="pill">Cần khảo sát kỹ</span> : null}
        </div>
        <p className="muted" style={{ color: "rgba(244,255,249,0.85)", marginTop: 12 }}>
          Không phải báo giá thợ. Đơn giá tham khảo thị trường web.
        </p>
      </div>

      {result.usedMaintenanceBuffer ? (
        <p className="muted">Không thấy hạng mục lớn trên checklist — đang hiện đệm bảo trì nhỏ.</p>
      ) : null}

      <div className="card stack">
        <p style={{ fontWeight: 700, margin: 0 }}>Chi tiết theo nhóm</p>
        <ul className="list-quiet">
          {result.groupTotals
            .slice()
            .sort((a, b) => b.p75 - a.p75)
            .map((g) => (
              <li key={g.group}>
                <span>{GROUP_LABEL[g.group as ItemGroup]}</span>
                <span>
                  {formatTrieu(g.p25)}–{formatTrieu(g.p75)}tr
                </span>
              </li>
            ))}
        </ul>
        <details className="why">
          <summary>Vì sao ra khoảng này?</summary>
          <div className="stack" style={{ marginTop: 10 }}>
            <p className="muted">
              Cộng các hạng mục bạn chọn Nhẹ/Nặng × đơn giá P25–P75 theo thành phố, có hệ số năm/hẻm/tầng khi có.
              Trần tỉ lệ khoảng ≤ 2,5. “Không rõ” không cộng tiền nhưng làm giảm độ tin cậy.
            </p>
            <a href={result.citationUrl} target="_blank" rel="noreferrer">
              Nguồn đơn giá tham khảo
            </a>
            <ul className="muted">
              {result.lines.slice(0, 8).map((l) => (
                <li key={l.id}>
                  {l.label}: {formatTrieu(l.p25)}–{formatTrieu(l.p75)}tr
                </li>
              ))}
            </ul>
            {result.proInspectIds.length > 0 ? (
              <p className="banner">
                Có dấu hiệu nặng (thấm/kết cấu) — nên thuê thợ/kiểm định khảo sát trước khi cọc.
              </p>
            ) : null}
          </div>
        </details>
      </div>

      <div className="card stack">
        <p style={{ fontWeight: 700, margin: 0 }}>Nhắc pháp lý (không phải tư vấn)</p>
        <p className="muted" style={{ margin: 0 }}>
          Trước cọc: tự đối chiếu sổ gốc, chủ sở hữu, thế chấp, quy hoạch với nguồn đáng tin — không thay luật sư.
        </p>
      </div>

      <div className="card stack">
        <p style={{ fontWeight: 700, margin: 0 }}>Gợi ý bước tiếp (bạn tự quyết)</p>
        <div className="chip-row">
          {PROMPTS.map((p) => (
            <button
              key={p}
              type="button"
              className="chip"
              aria-pressed={prompt === p}
              onClick={() => setPrompt(p)}
            >
              {p}
            </button>
          ))}
        </div>
        {prompt?.includes("thương lượng") ? (
          <p className="muted">
            Gợi ý cách nói: “Phần chống thấm/điện ước khoảng {formatTrieu(result.p25Vnd)}–{formatTrieu(result.p75Vnd)} triệu, em muốn thương lượng lại giá cho khớp hiện trạng.”
          </p>
        ) : null}
      </div>

      <button
        type="button"
        className="btn btn-primary btn-block"
        disabled={!complete}
        onClick={onCopy}
      >
        Sao chép link kết quả
      </button>
      {!complete ? <p className="muted">Hoàn thành checklist (≥80%) để bật chia sẻ.</p> : null}
      {fallbackUrl ? (
        <div className="field">
          <label htmlFor="share-url">Sao chép thủ công</label>
          <textarea id="share-url" readOnly rows={3} value={fallbackUrl} onFocus={(e) => e.target.select()} />
        </div>
      ) : null}
      {copied && !fallbackUrl ? <p className="muted">Đã sao chép.</p> : null}

      <div className="row">
        <button type="button" className="btn btn-ghost" onClick={() => { track("assessment_edit_reopen"); onEdit(); }}>
          Sửa checklist
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setQuoteOpen(true)}>
          So với báo giá thợ
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setActionOpen(true)}>
          Tôi đã làm gì tiếp
        </button>
      </div>

      <p className="footer-note">
        Ước thị trường / chào thầu web — sai số lớn. Không cam kết thi công.
      </p>

      {quoteOpen ? (
        <Sheet title="So với báo giá thợ" onClose={() => setQuoteOpen(false)}>
          <div className="field">
            <label htmlFor="quote">Báo giá thợ (tổng, đ)</label>
            <input id="quote" inputMode="numeric" value={quoteTotal} onChange={(e) => setQuoteTotal(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="qnote">Ghi chú (tuỳ chọn)</label>
            <input id="qnote" value={quoteNote} onChange={(e) => setQuoteNote(e.target.value)} />
          </div>
          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={!quoteTotal || Number(String(quoteTotal).replace(/[^0-9]/g, "")) <= 0}
            onClick={compareQuote}
          >
            So sánh
          </button>
          {quoteBand ? <p className="card muted">{quoteBand}</p> : null}
        </Sheet>
      ) : null}

      {actionOpen ? (
        <Sheet title="Bạn đã dùng kết quả này để…" onClose={() => setActionOpen(false)}>
          <div className="chip-row">
            {(
              [
                ["negotiate", "Thương lượng"],
                ["postpone", "Hoãn cọc"],
                ["deposit", "Đặt cọc"],
                ["none", "Chưa"],
                ["other", "Khác"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="chip"
                aria-pressed={action === id}
                onClick={() => setAction(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="field">
            <label htmlFor="adetail">Mô tả ngắn {action === "negotiate" || action === "postpone" ? "(bắt buộc)" : "(tuỳ chọn)"}</label>
            <textarea id="adetail" rows={3} value={actionDetail} onChange={(e) => setActionDetail(e.target.value)} />
          </div>
          {actionErr ? <p className="err">{actionErr}</p> : null}
          <button type="button" className="btn btn-primary btn-block" disabled={!action} onClick={submitAction}>
            Gửi
          </button>
        </Sheet>
      ) : null}

      {toast ? (
        <div className="toast" role="status">{toast}</div>
      ) : null}
    </div>
  );
}
