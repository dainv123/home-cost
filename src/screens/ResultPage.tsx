import { useEffect, useMemo, useState } from "react";
import { GROUP_LABEL, type ItemGroup } from "../data/catalog";
import { QuoteCompareSheet } from "../components/QuoteCompareSheet";
import { Sheet } from "../components/Sheet";
import { estimate, formatTrieu } from "../engine/estimate";
import { isCompleter, remainingCount, type Answers } from "../engine/formRules";
import { shareUrl } from "../engine/share";
import {
  hasSituation,
  situationSuggestion,
  splitBeforeMoveIn,
} from "../engine/situation";
import { track } from "../analytics/track";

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
  const split = useMemo(() => splitBeforeMoveIn(result, answers), [result, answers]);
  const sitTip = useMemo(() => situationSuggestion(result, answers), [result, answers]);
  const complete = isCompleter(answers);
  const remaining = remainingCount(answers);
  const [copied, setCopied] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [actionOpen, setActionOpen] = useState(false);
  const [action, setAction] = useState<ActionChip | null>(null);
  const [actionDetail, setActionDetail] = useState("");
  const [actionErr, setActionErr] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  async function onCopy() {
    if (!complete) return;
    const url = shareUrl(window.location.origin, window.location.pathname, answers);
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setFallbackUrl(null);
      track("result_share_copy", { method: "clipboard" });
      setToast("Đã sao chép — gửi Zalo hoặc môi giới được");
    } catch {
      setCopied(false);
      setFallbackUrl(url);
      track("result_share_copy", { method: "fallback" });
      setToast("Không sao chép tự động được — dùng ô bên dưới");
    }
  }

  function submitAction() {
    if (!action) return;
    if ((action === "negotiate" || action === "postpone") && actionDetail.trim().length < 10) {
      setActionErr("Với thương lượng hoặc hoãn cọc, hãy viết thêm ít nhất 10 ký tự mô tả cụ thể.");
      return;
    }
    setActionErr(null);
    track("decision_action_submit", {
      action,
      hasDetail: actionDetail.trim().length >= 10,
    });
    setActionOpen(false);
    setToast("Đã ghi nhận bước tiếp theo của bạn");
  }

  return (
    <div className="stack">
      <div className="topbar">
        <span className="brand">Kết quả</span>
        <button type="button" className="btn btn-ghost" onClick={onFresh}>
          Căn mới
        </button>
      </div>

      {!complete ? (
        <div className="banner" role="status">
          Độ tin cậy còn thấp — còn {remaining} hạng mục chưa chọn. Nút sao chép link chỉ bật khi đủ từ 80% checklist.
        </div>
      ) : null}

      <div className="range-box">
        <p className="meta" style={{ color: "rgba(243,255,249,0.78)" }}>
          Khoảng sửa ước tính
        </p>
        <p className="range-num">
          {formatTrieu(result.p25Vnd)} – {formatTrieu(result.p75Vnd)} triệu đồng
        </p>
        <div className="row">
          {result.flags.structural ? <span className="pill">Nên khảo sát kỹ</span> : null}
          <span className="pill">Tham khảo · {result.location.rateCityLabel}</span>
        </div>
        <p className="assumptions">
          Đây là ước tính, giá thực tế tùy thợ và vật tư. Khoảng theo mức bạn chọn trên checklist và đơn giá tham khảo
          tại {result.location.rateCityLabel}.
        </p>
      </div>

      <div className="card stack-tight">
        <p style={{ margin: 0, fontWeight: 700 }}>Khoảng này gồm gì</p>
        <ul className="ask-list">
          {result.scopeCovered.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p style={{ margin: 0, fontWeight: 700 }}>Chưa gồm</p>
        <ul className="ask-list">
          {result.scopeNotCovered.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>

      {result.location.notes.length > 0 ? (
        <div className="card stack-tight">
          <p style={{ margin: 0, fontWeight: 700 }}>Vị trí đã ảnh hưởng khoảng thế nào</p>
          <ul className="ask-list">
            {result.location.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p className="muted" style={{ margin: 0 }}>
            Tiếp cận: {result.location.accessLabel}
          </p>
        </div>
      ) : null}

      {hasSituation(answers) ? (
        <div className="card stack-tight">
          <p style={{ margin: 0, fontWeight: 700 }}>Gợi ý theo hoàn cảnh của bạn</p>
          <p className="muted" style={{ margin: 0 }}>
            {sitTip}
          </p>
        </div>
      ) : null}

      {result.usedMaintenanceBuffer ? (
        <p className="muted">
          Không thấy hạng mục lớn trên checklist — đang hiện đệm bảo trì nhỏ để bạn vẫn có con số tham khảo.
        </p>
      ) : null}

      {(split.before.length > 0 || split.defer.length > 0) && hasSituation(answers) ? (
        <div className="card stack">
          <p style={{ fontWeight: 700, margin: 0 }}>Cần làm trước khi dọn vào</p>
          {split.before.length === 0 ? (
            <p className="muted" style={{ margin: 0 }}>
              Chưa có hạng mục được đánh dấu ưu tiên gấp.
            </p>
          ) : (
            <ul className="list-quiet">
              {split.before.map((l) => (
                <li key={l.id}>
                  <span>{l.label}</span>
                  <span>
                    {formatTrieu(l.p25)}–{formatTrieu(l.p75)} tr
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p style={{ fontWeight: 700, margin: 0 }}>Có thể hoãn</p>
          {split.defer.length === 0 ? (
            <p className="muted" style={{ margin: 0 }}>
              Không còn hạng mục nhẹ để hoãn.
            </p>
          ) : (
            <ul className="list-quiet">
              {split.defer.map((l) => (
                <li key={l.id}>
                  <span>{l.label}</span>
                  <span>
                    {formatTrieu(l.p25)}–{formatTrieu(l.p75)} tr
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      <div className="actions-col">
        <button
          type="button"
          className="btn btn-primary btn-block"
          disabled={!complete}
          onClick={onCopy}
        >
          Sao chép link kết quả
        </button>
        {!complete ? (
          <p className="muted" style={{ margin: 0 }}>
            Hoàn thành checklist (từ 80% hạng mục) để bật chia sẻ.
          </p>
        ) : null}
        {fallbackUrl ? (
          <div className="field">
            <label htmlFor="share-url">Sao chép thủ công</label>
            <textarea
              id="share-url"
              readOnly
              rows={3}
              value={fallbackUrl}
              onFocus={(e) => e.target.select()}
            />
          </div>
        ) : null}
        {copied && !fallbackUrl ? (
          <p className="muted" style={{ margin: 0 }}>
            Đã sao chép vào bộ nhớ tạm.
          </p>
        ) : null}
      </div>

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
                  {formatTrieu(g.p25)}–{formatTrieu(g.p75)} tr
                </span>
              </li>
            ))}
        </ul>
        <details className="why">
          <summary>Vì sao ra khoảng này?</summary>
          <div className="stack" style={{ marginTop: 10 }}>
            <p className="muted" style={{ margin: 0 }}>
              Cộng các hạng mục bạn chọn Nhẹ/Nặng theo đơn giá tham khảo tại {result.location.rateCityLabel}, kèm phá dỡ,
              vận chuyển phế thải và dự phòng khi có việc nặng. Có điều chỉnh nhẹ theo năm xây, tiếp cận và tầng cao khi
              có. Không đổi giá theo từng quận.
            </p>
            <a href={result.citationUrl} target="_blank" rel="noreferrer">
              Xem bảng đơn giá tham khảo trên web
            </a>
            <ul className="muted" style={{ paddingLeft: 18, margin: 0 }}>
              {result.lines.slice(0, 8).map((l) => (
                <li key={l.id}>
                  {l.label}: {formatTrieu(l.p25)}–{formatTrieu(l.p75)} tr
                </li>
              ))}
            </ul>
            {result.proInspectIds.length > 0 ? (
              <p className="banner" role="status">
                Có dấu hiệu nặng (thấm / kết cấu). Nên thuê thợ hoặc kiểm định khảo sát trước khi đặt cọc.
              </p>
            ) : null}
          </div>
        </details>
      </div>

      <div className="card stack">
        <p style={{ fontWeight: 700, margin: 0 }}>Nhắc pháp lý (không phải tư vấn)</p>
        <p className="muted" style={{ margin: 0 }}>
          Trước cọc: tự đối chiếu sổ gốc, chủ sở hữu, thế chấp và quy hoạch với nguồn đáng tin — công cụ này không thay luật sư.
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
              onClick={() => {
                setPrompt(p);
                if (p === "Xem căn khác") onFresh();
              }}
            >
              {p}
            </button>
          ))}
        </div>
        {prompt?.includes("thương lượng") ? (
          <p className="muted" style={{ margin: 0 }}>
            Gợi ý cách nói: “Phần sửa chữa ước khoảng {formatTrieu(result.p25Vnd)}–
            {formatTrieu(result.p75Vnd)} triệu, em muốn thương lượng lại giá cho khớp hiện trạng.”
          </p>
        ) : prompt?.includes("khảo sát") ? (
          <p className="muted" style={{ margin: 0 }}>
            Mang khoảng {formatTrieu(result.p25Vnd)}–{formatTrieu(result.p75Vnd)} triệu hỏi thợ khảo sát để đối chiếu hiện trạng thật.
          </p>
        ) : prompt?.includes("Hoãn cọc") ? (
          <p className="muted" style={{ margin: 0 }}>
            Giữ số này làm mốc; chỉ đặt cọc khi đã rõ pháp lý và có báo giá khảo sát.
          </p>
        ) : null}
      </div>

      <div className="actions-col">
        <button type="button" className="btn btn-ghost btn-block" onClick={onEdit}>
          Sửa checklist
        </button>
        <button type="button" className="btn btn-ghost btn-block" onClick={() => setQuoteOpen(true)}>
          So với báo giá thợ
        </button>
        <button type="button" className="btn btn-ghost btn-block" onClick={() => setActionOpen(true)}>
          Tôi đã làm gì tiếp
        </button>
      </div>

      <p className="footer-note">
        Đây là ước tính tham khảo — giá thực tế tùy thợ và vật tư. Không cam kết thi công.
      </p>

      {quoteOpen ? (
        <QuoteCompareSheet
          result={result}
          onClose={() => setQuoteOpen(false)}
          onToast={setToast}
        />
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
            <label htmlFor="adetail">
              Mô tả ngắn{" "}
              {action === "negotiate" || action === "postpone" ? "(bắt buộc)" : "(không bắt buộc)"}
            </label>
            <textarea
              id="adetail"
              rows={3}
              value={actionDetail}
              onChange={(e) => setActionDetail(e.target.value)}
              placeholder="Ví dụ: Đã gửi số cho chủ nhà qua Zalo và xin giảm 80 triệu"
            />
          </div>
          {actionErr ? (
            <p className="err" role="alert">
              {actionErr}
            </p>
          ) : null}
          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={!action}
            onClick={submitAction}
          >
            Gửi
          </button>
        </Sheet>
      ) : null}

      {toast ? (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
