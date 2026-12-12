import { useEffect, useState } from "react";
import { track } from "../analytics/track";
import { SITE_NAME } from "../../site.config";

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
      <p className="brand">{SITE_NAME}</p>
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

      <section className="seo-block" aria-labelledby="seo-how">
        <h2 id="seo-how">Cách ước khoảng chi phí sửa nhà cũ trước đặt cọc</h2>
        <p>
          Sau khi xem nhà, nhiều người còn phân vân tiền sửa trước khi đặt cọc. {SITE_NAME} giúp bạn
          đánh dấu những gì đã thấy (nứt, thấm, điện nước, hoàn thiện), rồi nhận{" "}
          <strong>khoảng thấp–cao</strong> theo đơn giá tham khảo công bố cho Hà Nội / TP.HCM — không
          phải báo giá thợ.
        </p>
        <ol className="seo-steps">
          <li>Chọn thành phố, quận gần đúng, điều kiện vào nhà và diện tích.</li>
          <li>Chấm nhanh các hạng mục: Ổn / Nhẹ / Nặng / Chưa rõ.</li>
          <li>Xem khoảng tiền, sao chép link gửi người thân hoặc môi giới.</li>
        </ol>
      </section>

      <section className="seo-block" aria-labelledby="seo-check">
        <h2 id="seo-check">Checklist xem nhà cũ nên để ý</h2>
        <p>
          Khi xem nhà trước đặt cọc, các checklist công khai thường nhắc: xem đủ ánh sáng (và sau mưa
          nếu được); chú ý nứt chéo / nghiêng; thấm trần–chân tường; mái dột; tủ điện–ổ cắm; áp lực và
          thoát nước; sơn–sàn–cửa; khu bếp/WC. Ứng dụng gom các mục đó thành checklist ngắn để ra khoảng
          tiền tham khảo.
        </p>
        <p>
          <a href="/huong-dan-checklist.html">Đọc hướng dẫn checklist chi tiết</a>
        </p>
      </section>

      <section className="seo-block" aria-labelledby="seo-faq">
        <h2 id="seo-faq">Câu hỏi thường gặp</h2>
        <h3>Đây có phải báo giá thợ không?</h3>
        <p>Không. Đây là khoảng tham khảo từ checklist và đơn giá công bố trên web.</p>
        <h3>Ứng dụng hỗ trợ những thành phố nào?</h3>
        <p>Hà Nội và TP.HCM — nơi đang có bảng đơn giá tham khảo trong ứng dụng.</p>
        <h3>Có cần tạo tài khoản không?</h3>
        <p>Không. Làm trên trình duyệt, không thu email hay số điện thoại để dùng checklist.</p>
        <h3>Có thay kiểm sổ / kiểm định không?</h3>
        <p>Không. Pháp lý và khảo sát kỹ thuật vẫn do bạn tự làm hoặc thuê chuyên môn.</p>
      </section>
    </div>
  );
}
