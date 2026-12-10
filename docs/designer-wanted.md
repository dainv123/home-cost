## Tuyển product designer (contract / collab)

Repo công khai: app ước chi phí sửa nhà trước mua (HN / HCM) cho người mua nhà lần đầu.

Mình **không muốn AI iterate thêm skin hiện tại**. Cần một designer thật — own visual direction từ đầu.

### Hiện trạng (đang live trên `main`)

Flow hiện tại: Landing → checklist theo bước (thông tin căn → từng nhóm hiện trạng) → trang kết quả khoảng tiền.

Vấn đề với design hiện tại:

- Cảm giác “tài liệu / form dài”, dù đã tách bước
- Look quen thuộc kiểu AI: giấy kem + serif + accent đỏ đất — không có cá tính sản phẩm
- Checklist vẫn nặng (nhiều nhóm / mục); result vẫn dài dưới fold
- Chưa có hệ thống visual rõ: type scale, spacing, motion, brand mark yếu

Ảnh chụp UI hiện tại đính kèm issue này (meta → nhóm → result).

### Scope cần designer làm

1. **Visual direction mới** (1–2 moodboard / styleframe) — khác hẳn look hiện tại; không purple-gradient, không cream+serif+terracotta default.
2. **3 màn chính** (mobile + desktop):
   - Landing
   - Checklist (có thể giữ stepped flow hoặc đề xuất flow tốt hơn)
   - Result (viewport đầu: khoảng tiền + quyết định tiếp theo phải rõ ngay)
3. **Design tokens** (màu, type, radius, spacing) export được cho Vite/React CSS.
4. Hand-off: Figma (hoặc tương đương) + short notes cho FE implement.

Ngoài scope: backend, pricing engine, copy pháp lý dài — FE đã có; bạn redesign UI/UX.

### Ràng buộc sản phẩm

- Tiếng Việt, mobile-first
- Không thu thập PII; share link chỉ chứa checklist đã chọn
- Kết quả là **ước thị trường**, không phải báo giá thợ
- MVP đã ship F01–F07; đừng thêm feature mới trừ khi UX bắt buộc

### Cách apply

Comment vào issue này với:

- Portfolio / 2–3 case gần (consumer / fintech / marketplace càng tốt)
- 1 đoạn ngắn: bạn sẽ đập look hiện tại theo hướng nào (tone + 1 reference)
- Availability (giờ / tuần) và cách làm việc (Figma link, async)

Mình sẽ reply chọn 1 người và mở nhánh / Figma board riêng.

### Tech note cho designer

Stack: Vite + React + CSS thuần (không Tailwind). Implement do eng; bạn không cần code trừ khi muốn.
