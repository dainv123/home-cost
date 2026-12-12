import { useEffect, useState } from "react";
import { track } from "../analytics/track";

export function LandingPage({
  brokenLink,
  onStart,
}: {
  brokenLink: boolean;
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
      <a className="skip" href="#main">Bỏ qua nội dung</a>
      {brokenLink ? (
        <div className="banner-danger banner" role="alert">
          Link kết quả không đọc được. Bắt đầu ước tính mới, hoặc nhờ người gửi lại link.
        </div>
      ) : null}
      <p className="meta">HN / HCM · nhà cũ</p>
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
        className="btn btn-ghost btn-block"
        aria-expanded={openTrust}
        onClick={() => setOpenTrust((v) => !v)}
      >
        Không phải báo giá thợ / không thay kiểm sổ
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
