import { useEffect, useState } from "react";
import { track } from "../analytics/track";

export function LandingPage({
  brokenLink,
  resumeOffer,
  onResume,
  onDiscardResume,
  onStart,
}: {
  brokenLink: boolean;
  resumeOffer: boolean;
  onResume: () => void;
  onDiscardResume: () => void;
  onStart: () => void;
}) {
  const [openTrust, setOpenTrust] = useState(false);

  useEffect(() => {
    track("landing_view", {
      utm: new URLSearchParams(window.location.search).get("utm_source"),
    });
  }, []);

  return (
    <div className="stack">
      <a className="skip" href="#main">
        Bỏ qua nội dung
      </a>
      {brokenLink ? (
        <div className="banner banner-danger" role="alert">
          Không mở được link kết quả. Bắt đầu ước tính mới, hoặc nhờ người gửi lại link.
        </div>
      ) : null}
      {resumeOffer ? (
        <div className="card stack-tight" role="region" aria-label="Tiếp tục bản nháp">
          <p style={{ margin: 0, fontWeight: 700 }}>Bạn còn bản nháp chưa xong</p>
          <p className="muted" style={{ margin: 0 }}>
            Có thể tiếp tục checklist trước đó trên trình duyệt này.
          </p>
          <div className="row">
            <button type="button" className="btn btn-primary" onClick={onResume}>
              Tiếp tục bản nháp
            </button>
            <button type="button" className="btn btn-ghost" onClick={onDiscardResume}>
              Bỏ bản nháp
            </button>
          </div>
        </div>
      ) : null}
      <p className="meta">Hà Nội / TP.HCM · nhà cũ</p>
      <p className="brand">Ước tính sửa nhà</p>
      <h1 id="main" className="display" tabIndex={-1}>
        Khoảng chi phí sửa trước khi đặt cọc
      </h1>
      <p className="lede">
        Checklist ngắn → khoảng tiền tham khảo → sao chép gửi người thân hoặc môi giới.
      </p>
      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={() => {
          track("landing_cta_click");
          onStart();
        }}
      >
        Bắt đầu ước tính
      </button>
      <p className="muted">Không cần tài khoản · khoảng 3–6 phút</p>
      <button
        type="button"
        className="linkish"
        aria-expanded={openTrust}
        onClick={() => setOpenTrust((v) => !v)}
      >
        {openTrust ? "Ẩn lưu ý" : "Không phải báo giá thợ · không thay kiểm sổ"}
      </button>
      {openTrust ? (
        <div className="card muted">
          Số trên trang là khoảng tham khảo từ checklist của bạn và đơn giá công bố trên web.
          Không thay khảo sát thợ, kiểm định kết cấu, hay kiểm tra pháp lý trước đặt cọc.
        </div>
      ) : null}
    </div>
  );
}
