<!-- feature-kit -->
# QA steps — mvp-f05-f07-next-steps

## Setup
1. `npm run dev` → http://127.0.0.1:5173
2. Start checklist from landing.

## Happy path (townhouse HN)
1. Meta: Nhà phố, Hà Nội, Cầu Giấy, 72 m², 2 WC, năm 2012, 4 tầng.
2. Set all severities `Không` except: #17 Sơn bong = Nặng; #24 Cơi nới = Nhẹ.
3. CTA enabled → Xem ước tính.

### Expect
- Range p25–p75 triệu hiện.
- Cash buffer dưới chips, có `[assumption]`, tách khỏi khoảng sửa.
- Flag pháp lý + CTA chứa **trước đặt cọc**.
- Explain panel có drivers / citation.
- **Sau** explain: 4 next-step; chọn một → ack; `sessionStorage['home-cost:next-step']` = id.
- Copy link → paste new tab → cùng answers/result; URL không có email/SĐT.

## Structural path
1. Set #1 Nứt chéo = Nặng → result.
2. Expect structure flag + CTA “trước đặt cọc”.

## Negative
1. Incomplete checklist → CTA label blocked; click vẫn báo còn mục (attempted).
2. Legal items alone → range ~0, legal flag on, buffer hidden (mid 0).
