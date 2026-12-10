<!-- feature-kit -->
# UI design — T0-thin-web

**approved:** delegated — user wants designer now, 2026-12-10
**Verdict:** READY
**Source:** designed from scratch
**Reference screens:** none (greenfield; no neighbors)
**Prototype:** ui-prototype.html
**Mode:** Direction
**Self-audit:** SHIP — P0 0 · P1 0 · P2 2 · P3 1

## Plan and critique

**S1 Landing.** Job: tin trang trong một hơi thở, rồi bắt đầu checklist — không đăng ký. Primary: *Bắt đầu checklist miễn phí*. Layout: **một composition full-bleed** — ảnh hành lang căn hộ HN/HCM lúc chạng vạng (`/media/hero-dusk-corridor.jpg`) + scrim, brand **Ước tính sửa nhà** hero-level chữ trắng, một headline, một dòng ngắn, CTA tungsten; trust / ví dụ / footer **dưới nếp gấp**.

Critique (REDESIGN 2): cool-gray CSS-only atmosphere bị user chê “web 2000”. Thay bằng **Dusk corridor** — ảnh thật full-bleed, Be Vietnam Pro 800, accent `#B86A1C` khớp ánh cửa. Không gazette, không flat wash trống.

**S2 Checklist.** Job: điền metadata + mức 1–25 (+ CC) đến completer. Primary: *Xem ước tính*. Layout: một trang form, hai khối (Căn / Hiện trạng), cùng hệ cool-ink — header gọn (brand nhỏ + về trang đầu), không wizard, không pill severity.

Critique: giữ một trang; severity = 3 radio chữ; sticky bar đếm mục thiếu trên `--color-surface`. Không card trang trí.

**S3 Kết quả.** Job: đọc khoảng + cờ trước đặt cọc; copy link. Primary: P25–P75. Layout: số lớn tabular cool display; cờ = khối chữ + thanh trái mực đỏ (không icon tile); share inline.

Critique: bỏ stamp “in báo”; cùng token S1–S2; không biểu đồ / paywall.

## Flow

```mermaid
flowchart TD
  entry[URL cong khai]
  entry -->|khong query / query hong B-48| S1[S1 Landing]
  entry -->|query hop le B-41| S3[S3 Ket qua]
  S1 -->|CTA B-06| S2[S2 Checklist]
  S2 -->|chua completer B-24| S2
  S2 -->|completer B-25| S3
  S3 -->|sua checklist B-47| S2
  S3 -->|copy link B-40 / fail B-49| S3
```

Entry: `https://…/` (Vite `http://127.0.0.1:5173`). Query `?q=` mã hóa answers. Không menu, không tài khoản.

## S1 Landing — page (B-01, B-06, B-48)

Entry: URL không `q` hợp lệ; hoặc URL hỏng (UI-11 rồi cùng landing).

```text
┌──────────── first viewport (100dvh) ────────────┐
│ [bo qua]                                         │
│ ░░ full-bleed sky→concrete atmosphere + grille ░░│
│                                                  │
│  Uoc tinh sua nha          ← brand hero display  │
│                                                  │
│  Biet khoang chi phi sua can dang xem,           │
│  truoc dat coc.                                  │
│                                                  │
│  Checklist → uoc hang muc Ha Noi va TP.HCM.      │
│                                                  │
│  [ Bat dau checklist mien phi ]                  │
└──────────────────────────────────────────────────┘
(banner link hong UI-11: strip tren cung khi B-48)

--- below fold ---
Khong bao gia tho. Khong thay kiem dinh. Khong thu email...
Ha Noi / TP.HCM · 2026
Vi du (so gia): 72 m2 Cau Giay — uoc 82–156 trieu...
Tham khao thi truong 2026. Sai so lon. ...
```

| id | element | component (path) | props / variant | tokens | behaviour |
|----|---------|------------------|-----------------|--------|-----------|
| UI-01 | skip link | native `<a>` | href=#main | `--color-ink` on `--color-surface` | a11y |
| UI-02 | brand name | `BrandMark` (`src/components/BrandMark.tsx`) | size=hero | `--type-brand`, `--font-display` | B-01 hero |
| UI-03 | place line | native | below fold | `--type-small`, `--color-muted` | — |
| UI-04 | hero / below divider | `SectionRail` (`src/components/SectionRail.tsx`) | single cool rule | `--color-rule` | replaces gazette double hairline |
| UI-05 | h1 headline | native | in hero | `--type-display`, `--color-ink` | B-01 |
| UI-06 | subhead | native | one short line in hero | `--type-body`, `--color-ink` | B-01 |
| UI-07 | trust lines | native | **below fold** | `--type-body`, `--color-muted` | B-01 D-01 |
| UI-08 | CTA bắt đầu | `InkButton` (`src/components/InkButton.tsx`) | primary | `--color-action`, `--color-action-ink` | B-06 |
| UI-09 | sample range | native | below fold; labeled ví dụ | `--type-small` | preview only |
| UI-10 | footer thin | `PageFooter` (`src/components/PageFooter.tsx`) | short; below fold | `--type-small`, `--color-muted` | privacy |
| UI-11 | banner link hỏng | `FlagNotice` (`src/components/FlagNotice.tsx`) | tone=warn; top strip | `--color-flag`, `--color-flag-wash` | B-48 |
| UI-12 | atmosphere plane | `Atmosphere` (`src/components/Atmosphere.tsx`) | full-bleed CSS only | `--grad-sky`, `--pattern-grille` | visual; `aria-hidden` |

**States**

| state | what changes | B- id |
|-------|--------------|-------|
| filled | default landing, no banner | B-01 |
| empty | n/a: first paint is filled copy | |
| loading | n/a: static client page, no fetch | B-39 |
| error | UI-11 visible; CTA still works | B-48 |
| no permission | n/a: public page | |
| long text | headline wraps; CTA full width ≤375; brand scales down ≤360 | |

**Interactions**

| trigger | result | validation / message key |
|---------|--------|--------------------------|
| UI-08 click / Enter | navigate S2; scroll top; focus h1 checklist | — |
| UI-01 | focus `#main` | — |
| broken `?q=` on load | S1 + UI-11; strip bad query | `share.linkBroken` |
| first paint | atmosphere + brand settle (once) | — |

## S2 Checklist — page (B-07–B-15, B-18–B-21, B-23–B-25, B-27, D-08, D-09, D-15, D-18)

Entry: CTA from S1; or *Sửa checklist* from S3.

```text
Uoc tinh sua nha                         [Ve trang dau]
────────────────────────────────────────
Checklist can dang xem              Con 4 muc bat buoc

CAN
Loai nha     ( ) Chung cu  (*) Nha pho / nha cu
Thanh pho    [ Ha Noi v ]     Quan/huyen [ Cau Giay v ]
Dien tich    [ 72 ] m2        So WC [ 2 ]
Nam xay      [ 2012 ] tuy chon
Hem < 3m     [ ] Co
Tang         [ 4 ] so tang nha

HIEN TRANG  — chon khong / nhe / nang
Ket cau
  1 Nut cheo goc cua          ( ) Khong  ( ) Nhe  (*) Nang
  ...
Phap ly — khong cong tien
  24 Coi noi/nang tang        ( ) Khong  (*) Nhe  ( ) Nang

sticky: Con 4 muc — dien het moi xem uoc tinh
        [ Xem uoc tinh ]  (enabled when completer; blocked announce if not)
```

| id | element | component (path) | props / variant | tokens | behaviour |
|----|---------|------------------|-----------------|--------|-----------|
| UI-20 | back to landing | native `<a>` / ghost button | — | `--color-ink` | memory kept |
| UI-21 | page title h1 | native | — | `--type-title` | — |
| UI-22 | remaining count | live region | polite | `--type-small` | B-24 |
| UI-23 | loại nhà | `ChoiceRow` (`src/components/ChoiceRow.tsx`) | 2 radios | `--space-3` | B-07 B-10 B-11 D-18 |
| UI-24 | thành phố | native `<select>` | HN / HCM | — | B-07 B-08 B-09 |
| UI-25 | quận/huyện | native `<select>` | from city | — | B-08 B-09 |
| UI-26 | diện tích | `Field` (`src/components/Field.tsx`) | inputmode decimal, suffix m² | — | B-12 |
| UI-27 | số WC | `Field` | inputmode numeric 1–6 | — | B-13 |
| UI-28 | năm xây | `Field` | optional 1950–2026 | — | B-14 B-15 |
| UI-29 | hẻm &lt; 3m | native checkbox | hidden if chung cư | — | B-11 B-10 D-18 |
| UI-30 | tầng | `Field` | integer ≥1; label swaps | — | D-15 B-10 B-11 |
| UI-31 | group headings | native h2 | Kết cấu / … | `--type-label` | B-18 |
| UI-32 | item row 1–25 | `SeverityRow` (`src/components/SeverityRow.tsx`) | 3 radios | `--space-2` | B-18 |
| UI-33 | item 8 mái dột | `SeverityRow` | hidden+na if chung cư | — | B-21 D-08 |
| UI-34 | items 22–23 | `SeverityRow` | hidden+na if chung cư | — | B-21 D-08 |
| UI-35 | items 24–25 | `SeverityRow` | note không cộng tiền | — | B-33 D-06 |
| UI-36 | CC1–CC5 | `SeverityRow` | iff chung cư | — | B-19 B-20 |
| UI-37 | photos | — | not rendered | — | B-23 |
| UI-38 | field error | `FieldError` (`src/components/FieldError.tsx`) | — | `--color-flag` | B-27 |
| UI-39 | form error summary | live region list | on blocked submit | `--color-flag` | B-24 B-27 |
| UI-40 | sticky bar | `CompleterBar` (`src/components/CompleterBar.tsx`) | surface + top rule | `--color-surface`, `--color-rule` | B-24 |
| UI-41 | CTA xem ước tính | `InkButton` | primary; disable while submitting | `--color-action` | B-25 B-24 |

**States**

| state | what changes | B- id |
|-------|--------------|-------|
| empty | radios unchecked; selects “Chọn…”; remaining = all required | B-07 B-24 |
| filled | valid meta + every visible item; CTA ready | B-25 |
| chung cư | hide UI-29, UI-33, UI-34; show UI-36; tầng “tầng căn” | B-10 B-19 B-21 |
| nhà phố | show hẻm + 8 + 22–23; hide CC | B-11 B-20 |
| city change | quận reset | B-09 D-18 |
| invalid fields | errors area/WC/year/floor; focus first | B-12 B-13 B-14 B-27 |
| incomplete submit | UI-39 + UI-22; stay S2 | B-24 |
| loading | n/a no server; “Đang tính…” ≥300ms only if compute &gt;150ms | B-39 D-03 |
| error | inline field errors; values kept | B-27 |
| no permission | n/a | |
| many items | 25+5 rows; group headings; no virtualize | |
| photos | n/a | B-23 |

**Interactions**

| trigger | result | validation / message key |
|---------|--------|--------------------------|
| blur area | ≤0 or &gt;500 → error | `meta.area.invalid` |
| blur WC | not int 1–6 → error | `meta.wc.invalid` |
| blur year | empty OK; else 1950–2026 | `meta.year.invalid` |
| blur floor | not int ≥1 → error | `meta.floor.invalid` |
| change loại nhà | reset hẻm/CC/N/A; keep area/WC/year/visible | D-18 |
| change city | reset district | B-09 |
| UI-41 incomplete | prevent; announce; focus first gap | `checklist.incomplete` |
| UI-41 completer | disable, compute, S3 | B-25 |

District options (fake): same HN / HCM lists as prior design.

## S3 Kết quả — page (B-28–B-33, B-35, B-39, B-40, B-41, B-47, B-49, D-16, D-17)

Entry: completer; or valid share URL (B-41).

```text
Uoc tinh sua nha                    [Sua checklist]
────────────────────────────────────────
Uoc tinh thi truong / chao thau web 2026

82 – 156
trieu dong

Nha pho 72 m2, Cau Giay, Ha Noi · 2 WC · 2012
Nguon: https://example.invalid/...

[!] BAT BUOC KIEM DINH KET CAU
    ...
[!] BAT DINH CAO
    ...
[!] PHAP LY — KHONG CONG TIEN
    ...

[ Sao chep lien ket de gui ban ]
(clipboard fail → readonly URL)
────────────────────────────────────────
disclaimer...
```

| id | element | component (path) | props / variant | tokens | behaviour |
|----|---------|------------------|-----------------|--------|-----------|
| UI-50 | sửa checklist | `InkButton` | ghost | `--color-ink` | B-47 |
| UI-51 | estimate label | native | — | `--type-label` | B-28 |
| UI-52 | range figure | `EstimateRange` (`src/components/EstimateRange.tsx`) | tabular | `--type-display`, `--font-num` | B-29 B-30 |
| UI-53 | meta summary | native | — | `--type-small`, `--color-muted` | — |
| UI-54 | nguồn URL | `SourceCite` (`src/components/SourceCite.tsx`) | `<a rel=noopener>` | `--color-ink` | B-28 |
| UI-55 | structural flag | `FlagNotice` | tone=flag | `--color-flag` | B-32 |
| UI-56 | uncertainty flag | `FlagNotice` | tone=flag | — | B-31 D-16 |
| UI-57 | legal flag | `FlagNotice` | tone=flag; copy on-page | — | B-33 D-17 |
| UI-58 | copy link | `InkButton` | secondary | — | B-40 |
| UI-59 | copied live | `aria-live` polite | — | — | B-40 |
| UI-60 | manual URL | `<input readonly>` | clipboard fail | `--color-rule` | B-49 |
| UI-61 | disclaimer | `PageFooter` | full | `--type-small` | B-35 B-39 |
| UI-62 | legal money | — | never đồng for #24–25 | — | D-06 |

**States**

| state | what changes | B- id |
|-------|--------------|-------|
| filled | range + meta + nguồn; flags if rules | B-28 |
| empty | n/a blocked on S2 | D-09 |
| loading | skeleton range ≥300ms if compute &gt;150ms | |
| error | n/a engine always returns range | |
| no permission | n/a | |
| flags none | hide UI-55/56/57 | |
| flags all | three notices; text + rule | B-31 B-32 B-33 |
| share ok | UI-59 copied | B-40 |
| share fail | UI-60 select URL | B-49 |
| restore | valid q → filled | B-41 |
| long numbers | tabular; unit may wrap on 320 | |

**Interactions**

| trigger | result | validation / message key |
|---------|--------|--------------------------|
| UI-50 | S2 same answers | — |
| UI-58 | clipboard write share URL | `share.copied` |
| clipboard throw | UI-60 focus+select | `share.copyFail` |
| UI-54 | citation new tab | — |

## Copy

Keys for `src/copy/vi.ts`. Locale: vi only. **Keys unchanged** from prior design; placement of some S1 strings moves below fold.

| key | vi | where |
|-----|----|-------|
| skip | Bỏ qua nội dung | S1 UI-01 |
| brand | Ước tính sửa nhà | S1 hero UI-02; S2/S3 compact |
| brand.place | Hà Nội / TP.HCM · 2026 | S1 below fold UI-03 |
| landing.headline | Biết khoảng chi phí sửa căn đang xem, trước đặt cọc. | S1 hero |
| landing.subhead | Checklist → ước hạng mục Hà Nội và TP.HCM. | S1 hero |
| landing.trust | Không báo giá thợ. Không thay kiểm định. Không thu email hay số điện thoại. | S1 below fold |
| landing.cta | Bắt đầu checklist miễn phí | S1 hero |
| landing.sample | Ví dụ (số giả): 72 m² Cầu Giấy — ước 82–156 triệu đồng. Cờ đỏ nếu nứt/lún nặng. | S1 below fold |
| landing.footer | Tham khảo thị trường 2026. Sai số lớn. Không cam kết thi công. Không thu địa chỉ căn, CCCD, ảnh nhà. | S1 below fold |
| share.linkBroken | Không mở được liên kết chia sẻ. Bắt đầu checklist mới, hoặc nhờ người gửi link lại. | S1 |
| checklist.title | Checklist căn đang xem | S2 |
| checklist.back | Về trang đầu | S2 |
| checklist.remaining | Còn {n} mục bắt buộc | S2 |
| checklist.remainingZero | Đã đủ mục — có thể xem ước tính | S2 |
| meta.section | Căn | S2 |
| meta.houseType | Loại nhà | S2 |
| meta.houseType.apartment | Chung cư | S2 |
| meta.houseType.townhouse | Nhà phố / nhà cũ | S2 |
| meta.city | Thành phố | S2 |
| meta.city.hn | Hà Nội | S2 |
| meta.city.hcm | TP.HCM | S2 |
| meta.district | Quận / huyện | S2 |
| meta.district.placeholder | Chọn quận / huyện | S2 |
| meta.area | Diện tích sàn | S2 |
| meta.area.suffix | m² | S2 |
| meta.wc | Số WC | S2 |
| meta.year | Năm xây (ước) | S2 |
| meta.year.optional | tùy chọn | S2 |
| meta.alley | Hẻm hẹp hơn 3 m | S2 |
| meta.alley.yes | Có | S2 |
| meta.floor.apartment | Tầng căn (không thang máy thì ghi tầng căn) | S2 |
| meta.floor.townhouse | Số tầng nhà | S2 |
| meta.area.invalid | Nhập diện tích lớn hơn 0 và không quá 500 m². | S2 |
| meta.wc.invalid | Số WC từ 1 đến 6. | S2 |
| meta.year.invalid | Để trống, hoặc nhập năm từ 1950 đến 2026. | S2 |
| meta.floor.invalid | Nhập số nguyên từ 1 trở lên. | S2 |
| meta.required | Chọn {field}. | S2 |
| items.section | Hiện trạng | S2 |
| items.hint | Chọn không / nhẹ / nặng cho từng mục. | S2 |
| group.structure | Kết cấu | S2 |
| group.leak | Thấm | S2 |
| group.electric | Điện | S2 |
| group.water | Nước | S2 |
| group.finish | Hoàn thiện | S2 |
| group.alley | Nhà phố | S2 |
| group.legal | Pháp lý — không cộng tiền | S2 |
| group.cc | Chung cư | S2 |
| item.1 | Nứt chéo góc cửa | S2 |
| item.2 | Lún / nghiêng | S2 |
| item.3 | Sàn võng | S2 |
| item.4 | Thấm WC xuống dưới | S2 |
| item.5 | Thấm ban công / sân thượng | S2 |
| item.6 | Trần loang | S2 |
| item.7 | Chân tường ẩm | S2 |
| item.8 | Mái dột | S2 |
| item.9 | Tủ / aptomat cũ | S2 |
| item.10 | Dây nổi | S2 |
| item.11 | Aptomat nhảy tải | S2 |
| item.12 | Hơn 15 năm chưa đi lại dây | S2 |
| item.13 | Áp nước yếu | S2 |
| item.14 | Thoát chậm | S2 |
| item.15 | Ống rò | S2 |
| item.16 | Bình nóng lạnh cũ | S2 |
| item.17 | Sơn bong | S2 |
| item.18 | Trần ố / võng | S2 |
| item.19 | Gạch bong | S2 |
| item.20 | Cửa mối / mọt | S2 |
| item.21 | WC hỏng | S2 |
| item.22 | Ngập hẻm | S2 |
| item.23 | Nền thấp hơn hẻm | S2 |
| item.24 | Cơi nới / nâng tầng | S2 |
| item.25 | Nghi lộ giới | S2 |
| item.cc1 | PCCC trong căn | S2 |
| item.cc2 | Thang máy / hành lang | S2 |
| item.cc3 | Phí quản lý | S2 |
| item.cc4 | Quỹ bảo trì 2% | S2 |
| item.cc5 | Thấm WC / ban công | S2 |
| severity.none | Không | S2 |
| severity.light | Nhẹ | S2 |
| severity.heavy | Nặng | S2 |
| legal.note | Mục này không ra tiền; chỉ để nhắc kiểm hồ sơ. | S2 |
| checklist.incomplete | Còn {n} mục chưa chọn. Điền hết mới xem ước tính. | S2 |
| checklist.cta | Xem ước tính | S2 |
| checklist.ctaBlocked | Điền hết mới xem ước tính | S2 |
| result.label | Ước tính thị trường / chào thầu web 2026 | S3 B-28 |
| result.unit | triệu đồng | S3 |
| result.edit | Sửa checklist | S3 |
| result.source | Nguồn | S3 |
| flag.structure.title | Bắt buộc kiểm định kết cấu | S3 |
| flag.structure.body | Có hạng mục kết cấu mức nặng (#1–#3). Khoảng trên không gồm số gia cố bịa. Thuê kiểm định trước đặt cọc. | S3 |
| flag.uncertain.title | Bất định cao | S3 |
| flag.uncertain.body | Tỉ lệ khoảng trước khi kẹp lớn hơn 2,5. Số đang hiện đã kẹp. Nên kiểm định thay vì tin khoảng hẹp. | S3 |
| flag.legal.title | Kiểm tra pháp lý — không cộng tiền | S3 |
| flag.legal.body | Có cơi nới/nâng tầng hoặc nghi lộ giới. Tự kiểm hồ sơ (sổ, hiện trạng, lộ giới). Trang này không bán dịch vụ pháp lý. | S3 |
| share.copy | Sao chép liên kết để gửi bạn | S3 |
| share.copied | Đã sao chép liên kết. Không chứa tên, SĐT, địa chỉ căn. | S3 |
| share.copyFail | Không sao chép được. Chọn liên kết dưới và sao chép tay. | S3 |
| share.urlLabel | Liên kết | S3 |
| result.disclaimer | Đây là ước bằng bảng đơn giá đã trích dẫn, không phải báo giá thợ, không thay kiểm định kết cấu hay tư vấn pháp lý. Sai số lớn. Không cam kết thi công. Không dùng AI lúc tính. | S3 B-35 B-39 |
| city.placeholder | Chọn thành phố | S2 |

## Direction

Greenfield + marketing landing → **Direction** (replaces gazette paper/ink). Target file later: `src/styles/tokens.css` (Designer does not edit product src).

**Ground.** FTHB đứng trước căn hộ / nhà phố HN–HCM buổi chiều mát: cần khoảng tiền đáng tin trước đặt cọc. Không tờ báo, không SaaS tím, không cream–terracotta.

**Palette (contrast vs `--color-ground`)**

| token | value | role | pair |
|-------|-------|------|------|
| `--color-ground` | `#E7EDF2` | page bg — cool afternoon haze (replaces `--color-paper` `#F3F1EB`) | — |
| `--color-surface` | `#F5F8FA` | fields, sticky bar, hero text panel wash | ink ≥12:1 |
| `--color-ink` | `#1A2229` | text | ground ≥12:1 |
| `--color-muted` | `#5A6670` | secondary | ground ≥7:1 |
| `--color-rule` | `#A8B2BB` | borders, rails | UI ≥3:1 vs ground |
| `--color-action` | `#0E4F6E` | primary CTA fill (bay / window blue — one accent) | action-ink ≥7:1 |
| `--color-action-ink` | `#F5F8FA` | text on action | — |
| `--color-flag` | `#9B1C28` | flags + field errors only | ground ≥7:1; never sole meaning |
| `--color-flag-wash` | `#F3E4E6` | flag background | ink on wash ≥10:1 |
| `--color-focus` | `#0E4F6E` | 3px focus ring | — |
| `--grad-sky` | `linear-gradient(165deg, #C9D9E6 0%, #E7EDF2 42%, #D5DCE3 78%, #B9C4CE 100%)` | hero atmosphere | — |
| `--grad-light` | `radial-gradient(120% 80% at 70% 0%, rgba(255,255,255,0.55), transparent 55%)` | afternoon window light | — |
| `--pattern-grille` | repeating linear 1px `#1A222914` at 24px + 48px | balcony / concrete façade hint | decorative |

No purple. No cream `#F4F1EA`. No terracotta. No dark-mode default. No glow. Links = ink + underline. Alias: keep reading `--color-paper` as `--color-ground` during FE migrate.

**Type.** No webfonts in prototype (no CDN). Product may later self-host one display face.

| role | stack | why |
|------|-------|-----|
| Display / brand | `"Bahnschrift", "DIN Alternate", "Segoe UI Variable Display", "Avenir Next Condensed", "Helvetica Neue", sans-serif` | condensed urban, not Inter/serif gazette |
| Body / UI | `"Segoe UI", "Helvetica Neue", "Noto Sans", "Liberation Sans", sans-serif` | readable vi |
| Numerals | `ui-monospace, "Cascadia Code", "Source Code Pro", monospace` + `tabular-nums` | ranges |

Scale (1.25): `--type-small` 14/20 · `--type-body` 16/26 · `--type-label` 13/18 weight 600 tracking 0.04em (sentence case, not all-caps blocks) · `--type-title` 22/28 · `--type-display` 34/40 (28/34 on 375) · `--type-brand` 44/48 (36/40 on 375) weight 700. Max 3 sizes per section.

**Spacing / radius / shadow.** `--space-1`…`--space-12` unchanged (4→48). `--radius-s` 2px fields; `--radius-m` 4px buttons — **not** `rounded-full`. **No drop shadow / glow.**

**Layout.** Landing hero: full-bleed, axis left, content inset `--space-6`. S2/S3: one column `--measure` 40rem, `--page-max` 45rem. Breakpoints 375 / 768; 1280 still centered.

**Memorable.** Full-bleed cool atmosphere + oversized brand wordmark. Everything else quiet.

**Motion (2–3 intentional)**

| token | value | use |
|-------|-------|-----|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | UI default |
| `--duration-press` | 120ms | CTA `:active` scale(0.97) |
| `--duration-ui` | 180ms | flag opacity; sticky bar |
| `--duration-layout` | 280ms | screen content settle |
| `--duration-hero` | 560ms | once: atmosphere light + brand opacity/translateY(8→0) |

No section fade-slide spam. `prefers-reduced-motion`: opacity ≤120ms, no translate/scale.

**Cut pass.** Removed: double gazette rules, serif masthead, cream paper, sample/trust from first viewport, decorative cards, pills, emoji, glow.

## New components

App-local under `src/components/` (no design system).

| name | why | where |
|------|-----|-------|
| `Atmosphere` | CSS-only full-bleed urban plane; no stock photo | S1 |
| `BrandMark` | hero + compact variants; replaces gazette `Masthead` | S1–S3 |
| `SectionRail` | single cool rule; replaces double `Hairline` | S1–S3 |
| `InkButton` | primary=action / secondary / ghost | CTAs |
| `Field` + `FieldError` | label-above | S2 |
| `ChoiceRow` | loại nhà radios | S2 |
| `SeverityRow` | không/nhẹ/nặng + legal note | S2 |
| `CompleterBar` | remaining + CTA | S2 |
| `EstimateRange` | P25–P75 tabular | S3 |
| `SourceCite` | Nguồn + URL | S3 |
| `FlagNotice` | text + left rule | S1 error, S3 |
| `PageFooter` | disclaimer | S1 short, S3 full |
| `PageFrame` | skip, ground bg, measure | shell |

Removed from prior map: `Masthead`, `Hairline` (replaced).

## Accessibility

- One `h1` per screen; skip link; `main` landmark.
- Brand is text (not image); hero atmosphere `aria-hidden`.
- Every input labelled; radios named per item.
- Focus-visible 3px `--color-focus`; sticky bar `scroll-margin` `--space-12`.
- Remaining / copy / errors in `aria-live="polite"`.
- Flags: heading + body, not colour alone.
- Hit targets ≥44px; inputs 16px.
- Share URL answers only; fake data in prototype.
- `prefers-reduced-motion` respected.

## Gaps

none — behaviours placed; first-viewport composition locked by user feedback 2026-12-10.

## Self-audit notes

| P | where | finding | fixed / accepted why |
|---|-------|---------|----------------------|
| P0 | S1 first viewport | trust+sample competed with hero | moved below fold; keys kept |
| P0 | contrast action | bay blue on haze | checked ≥7:1 with action-ink |
| P1 | UI-04 | gazette double rule | restyled SectionRail; id kept |
| P1 | fonts | no CDN | expressive local stacks; product may self-host later |
| P2 | S2 | long form fatigue | accepted: one page is the job |
| P2 | S3 | edit + copy | copy secondary |
| P3 | brand scale | wrap on very narrow | accepted clamp `--type-brand` |

## Feedback log

- 2026-12-10 — user delegated complete-the-app; first direction: calm print-like paper/ink gazette.
- 2026-12-10 — user: "UI chán vay. designer dau roi" — gazette cream+serif feels boring / AI cliché. **REDESIGN** to cool urban afternoon / concrete-ink / HN–HCM apartment atmosphere; brand hero-level; first viewport = brand + headline + one line + CTA + full-bleed atmosphere only; keep behaviours + copy keys; no paywall/email/decorative cards. `approved: delegated — user wants designer now`.
- 2026-12-10 — user: cool-gray pass looks like “web 2000”, disappointed, demands **siêu designer**. **REDESIGN 2 → Dusk corridor**: photoreal dusk corridor hero, tungsten CTA `#B86A1C`, Be Vietnam Pro + IBM Plex Mono numerals; kill empty left-stack on flat wash.
