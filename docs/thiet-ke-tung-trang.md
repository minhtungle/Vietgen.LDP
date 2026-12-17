# Thiết kế từng trang — web VIETGEN dựng theo template VSTEP

> **Bản mô phỏng HTML đã được thay bằng trang thật (Next.js).** Tài liệu này giữ lại làm bản thiết kế gốc; bản mô phỏng nằm trong lịch sử git (PR #4).

> Trạng thái: **bản thiết kế để duyệt, chưa viết code.**
> Tài liệu này là phần *chi tiết từng trang* của [thiet-ke-tai-cau-truc-theo-vstep.md](thiet-ke-tai-cau-truc-theo-vstep.md) (quyết định kỹ thuật, kế hoạch P0–P5, rủi ro nằm ở đó).
> Nguyên tắc: **giữ khung, bố cục, thành phần của VSTEP; chỉ thay nội dung bằng khóa học và thông tin của LDP.** Thông tin trung tâm (hotline, chi nhánh, logo, đếm ngược, cam kết) dùng chung VSTEP.

Tên khối (`rs-*`, `sec-title`, `courses-item`…) là tên class thật của template VSTEP để khi dựng chỉ việc giữ nguyên markup.

---

## 0. Quy ước chung

| Mục | Quy ước |
|---|---|
| Lưới | Bootstrap 5, `.container`, 12 cột. Điểm gãy: ≥992px (desktop) · 768–991 (tablet) · <768 (mobile). Kiểm tra thực tế ở **1440 / 768 / 390 px** |
| Khoảng cách khối | `pt-100 pb-100` desktop, `md-pt-70 md-pb-70` tablet/mobile (lớp của template) |
| Phông / màu | Be Vietnam Pro · navy `#0b0c51` · cam `#ff6f2a` (nút chính) · vàng `#ffc107` (nhấn trên nền tối) · nền xen kẽ trắng / `#f8f9fe` |
| Tiêu đề khối | `sec-title`: dòng nhỏ cam (`sub-title`) + tiêu đề (`title`) + mô tả ngắn (`desc`) |
| Nút | `readon` (cam, nút chính) · `readon2` (viền) · `readon banner-style` (nền sáng) |
| Hoạt ảnh | `ScrollReveal` khi cuộn; tôn trọng `prefers-reduced-motion` |
| Dữ liệu thiếu | **Ẩn khối**, không điền chữ mẫu |
| Không có trong LDP | Sao đánh giá (rating), lịch khai giảng, "cam kết đầu ra", tên giảng viên mẫu của VSTEP |

**Ký hiệu trong sơ đồ:** `[Nút]` · `{dữ liệu}` · `(ảnh)` · `▾` xổ xuống · `░` nền tối · `▒` nền xám nhạt.

---

## 1. Khung dùng chung (có mặt ở mọi trang)

```
┌─ TopBar ░ ─────────────────────────────────────────────────────────────┐
│ ✉ tuyensinh@vietgeneducation.edu.vn   📍 Hà Nội · TP.HCM · Online       │  ☎ 0866.538.942 │
├─ Header (sticky) ──────────────────────────────────────────────────────┤
│ (logo-horizontal)  Trang chủ  Giới thiệu▾  Chương trình▾  Cảm nhận   │
│                    Tin tức  Tuyển dụng  Liên hệ            [Đăng Ký Ngay]│
├─ Banner trang trong (Breadcrumbs) ░ ───────────────────────────────────┤
│                  {Tiêu đề trang}      Trang chủ › {Mục} › {Trang}        │
├─ NỘI DUNG TRANG ───────────────────────────────────────────────────────┤
├─ Newsletter (rs-newsletter) ░  "Đăng ký nhận tư vấn" + [SĐT] [Đăng Ký] ─┤
├─ Footer 4 cột ░: Khám Phá · Chương Trình · Cơ Sở · Liên Hệ ────────────┤
│ (logo trắng)     © VIETGEN        [facebook] [youtube] [whatsapp]        │
└────────────────────────────────────────────────────────────────────────┘
 ▸ FloatingContact (góc phải, dọc): Zalo · Facebook · WhatsApp
 ▸ OfferCountdown (bám đáy): "Nhận ưu đãi học phí ngay hôm nay" 11:59:59 [Nhận Ưu Đãi] [×]
 ▸ ScrollToTop (nút ↑)
```

| Thành phần | Thiết kế | Nguồn dữ liệu |
|---|---|---|
| **TopBar** | Trái: email + cơ sở. Phải: hotline. Mobile (<768): chỉ hotline bấm gọi | `data/site.ts` |
| **Header** | Dính khi cuộn (kèm `vg-sticky-spacer` tránh giật). Menu cấp 2 hover trên desktop; mobile: nút ☰ mở menu dọc, mục cha bấm để xổ. Mục đang mở tô `vg-active`. Nút **Đăng Ký Ngay** (cam) gọi `useConsult().open()` | `data/site.ts` |
| **Menu "Chương trình học ▾"** | Cấp 2 = 2 nhóm tiêu đề **Tiếng Anh** (Giao tiếp · CELPIP · IELTS · Quốc tịch) và **Tiếng Đức** (Giao tiếp · Chứng chỉ · Quốc tịch) + dòng "Xem tất cả chương trình". Desktop dạng mega-menu 2 cột; mobile dạng danh sách | `data/site.ts` |
| **Breadcrumbs** | Nền ảnh tối, tiêu đề giữa, dấu vết bên dưới; trang chi tiết khóa hiện đủ 4 cấp | prop `title`, `trail[]` |
| **Newsletter** | Dải navy bo góc, đè lên footer (`mb--90`), chứa `QuickSignup` | `QuickSignup` |
| **Footer** | Cột 1 Khám Phá (trang chính) · 2 Chương Trình (7 nhóm) · 3 Cơ Sở (Hà Nội / TP.HCM / Online) · 4 Liên Hệ (địa chỉ, hotline, email). Hàng dưới: logo trắng, bản quyền, mạng xã hội | `data/site.ts` |
| **FloatingContact** | 3 nút tròn cố định mép phải; gọi/mở liên kết ngoài, `aria-label` đầy đủ | `data/site.ts` |
| **OfferCountdown** | Cổng của VSTEP: đồng hồ 12 giờ lưu `localStorage`, hết giờ mở chu kỳ mới, nút × ẩn trong phiên, **[Nhận Ưu Đãi] mở popup**. Không che FloatingContact và nút ↑ (đẩy lên khi thanh đang hiện) | port nguyên |
| **Popup tư vấn** | **Đã làm** (`ConsultModal`): tự mở sau 2,5 giây ở trang chủ, 1 lần/phiên; mở lại từ nút header, countdown, mọi CTA "Đăng ký" | giữ |
| **QuickSignup** | 1 ô SĐT + nút; kiểm tra SĐT VN (client) → `POST /api/register`; thành công/lỗi hiển thị ngay dưới ô (`role="status"`) | `lib/api.ts` |

**Trạng thái dùng chung:** đang gửi (nút khóa, chữ "Đang gửi…") · thành công (xanh) · lỗi mạng ("Không kết nối được máy chủ. Vui lòng gọi hotline 0866.538.942.") · lỗi kiểm tra (đỏ, ngay dưới ô).

---

## 2. Thiết kế từng trang

### P01 · Trang chủ — `/`
**Mục đích:** nhận diện thương hiệu, dẫn người xem đến khóa phù hợp, thu SĐT.
**Meta:** title "VIETGEN – Học tiếng Anh, tiếng Đức 1 kèm 1 online" · description 150–160 ký tự, nêu Anh/Đức + 1 kèm 1 + chứng chỉ/quốc tịch.

```
 ░ BANNER (rs-banner style1) ───────────────────────────────────────────────
   Hơn 4 năm đào tạo                     (ảnh học viên/cờ nước, nền slider)
   {TypingTitle: Tiếng Anh · Tiếng Đức · CELPIP · Quốc tịch}
   Học 1 kèm 1 online, lịch linh động 24/7
   [Đăng Ký Tư Vấn]  [Xem Chương Trình]
 ─ GIỚI THIỆU (rs-about) ───────────────────────────────────────────────────
   (ảnh lớn)         VỀ VIETGEN / "Học đúng lộ trình, đúng mục tiêu"        ┌ Vì sao chọn VIETGEN ┐
                     đoạn giới thiệu + 3 gạch ✓  [Tìm hiểu thêm]            │ ✓ 1 kèm 1           │
                                                                            │ ✓ Lịch 24/7        │
                                                                            │ ✓ Lộ trình riêng   │
                                                                            │ [Đăng ký]          │
 ▒ CHỨNG CHỈ & QUỐC TỊCH ───────────────────────────────────────────────────
   Goethe · telc · ECL │ CELPIP │ IELTS │ Quốc tịch Canada/Mỹ │ Leben in Deutschland
   (cờ Đức) (cờ Canada) (cờ Anh)  — mỗi mục 1 dòng + link tới nhóm khóa
 ─ DANH MỤC (rs-categories) ─ 7 thẻ ────────────────────────────────────────
   [Anh giao tiếp] [CELPIP] [IELTS] [Anh quốc tịch] [Đức giao tiếp] [Đức chứng chỉ] [Đức quốc tịch]
   mỗi thẻ: icon · tên · "{n} khóa" → trang nhóm
 ▒ KHÓA HỌC NỔI BẬT (rs-popular-courses) ───────────────────────────────────
   6 thẻ courses-item: ảnh · nhãn nhóm · số buổi · học phí · tên · [Xem Chi Tiết]
   [Xem tất cả chương trình]
 ─ HÌNH THỨC ĐÀO TẠO ─ 3 thẻ ───────────────────────────────────────────────
   1 kèm 1 online │ Lịch linh động 24/7 │ Lộ trình riêng từng học viên
 ░ QUY TRÌNH 3 BƯỚC ────────────────────────────────────────────────────────
   ① Đăng ký tư vấn → ② Xếp lộ trình & học thử → ③ Học 1 kèm 1 cùng giáo viên
 ─ CAM KẾT ĐỒNG HÀNH ───────────────────────────────────────────────────────
   Lộ trình rõ ràng · Hỗ trợ 24/7 qua hotline, Zalo, Facebook     [Gọi 0866.538.942]
 ░ CTA ảnh nền: "Sẵn sàng bắt đầu?"  [Đăng Ký Ngay]
 ─ ĐỘI NGŨ GIÁO VIÊN (Swiper 4/3/2/1) ─ {ẩn nếu chưa có tên} ───────────────
 ▒ CẢM NHẬN HỌC VIÊN (Swiper): ảnh chụp tin nhắn thật + 3 lời cảm nhận đối tác
 ─ ĐỐI TÁC (logo chạy ngang, 6 logo thật) ──────────────────────────────────
 ░ SỐ LIỆU: 16.250 │ 6.730 │ 9.140 │ 16  (đếm khi cuộn tới)
 ─ TIN TỨC (3 bài mới nhất) + [Xem tất cả]
 ─ ĐĂNG KÝ NHANH: nền ảnh + QuickSignup
```

| Khối | Nguồn | Ghi chú |
|---|---|---|
| Banner | slider cũ (5 ảnh) | Chữ gõ chạy qua 4 cụm từ; chỉ 1 ảnh nền ở mobile cho nhẹ |
| Giới thiệu / Hộp "Vì sao chọn" | "Lý do nên học", FAQ | **Thay hộp lịch khai giảng của VSTEP** (LDP học 1-1, không có khai giảng) |
| Khóa nổi bật | chọn 6 khóa: Anh LV1, CELPIP 0-2, Anh quốc tịch, Đức A1 giao tiếp, Đức A1 chứng chỉ, Đức LiD | Danh sách chọn nằm trong `home.ts` để dễ đổi |
| Hình thức, Quy trình, Cam kết | viết gọn theo mục 4.1 doc cấu trúc | Quy trình **không** nhắc "format Bộ GD&ĐT" |
| Số liệu / Đối tác / Cảm nhận | `ThongKeSoLieu`, `CamNhanDoiTac`, ảnh feedback | Số liệu giữ đúng như đang có |
| Tin tức | `blog.ts` (3 bài mới nhất) | Ngày dạng "15 Tháng 12, 2026" |

**Responsive:** thẻ 3 cột → 2 → 1; Swiper giảm số slide; hộp "Vì sao chọn" xuống dưới phần giới thiệu ở <992px; banner giảm cỡ chữ, nút xếp dọc.

---

### P02 · Về chúng tôi — `/gioi-thieu/ve-chung-toi`
**Meta:** "Về VIETGEN – Trung tâm tiếng Anh, tiếng Đức 1 kèm 1 online".

```
 Breadcrumb: "Về chúng tôi"
 ─ GIỚI THIỆU (rs-about)  (ảnh)  | sub-title + title + 2 đoạn + [Liên hệ]
 ░ CTA style2: nền ảnh, tiêu đề + [Đăng ký tư vấn]
 ─ SỐ LIỆU (rs-counter style2-about): 4 ô đếm
 ▒ TAB (nav-tabs histort-part):  [Tầm nhìn] [Sứ mệnh] [Giá trị cốt lõi]   (ảnh + nội dung)
 ─ CAM KẾT ĐỒNG HÀNH
 ▒ ĐỘI NGŨ GIÁO VIÊN (slider) → link /gioi-thieu/doi-ngu-giao-vien   {ẩn nếu thiếu dữ liệu}
 ─ CẢM NHẬN (rs-testimonial style2, slider)
```
**Nguồn:** trang Về chúng tôi hiện tại (giới thiệu, tầm nhìn, sứ mệnh, giá trị) + số liệu + cảm nhận.
**Hành vi:** tab đổi nội dung không tải lại; tab đang chọn có `aria-selected`; số liệu đếm một lần khi vào khung nhìn.
**Mobile:** tab thành hàng cuộn ngang; ảnh xuống dưới chữ.

---

### P03 · Đội ngũ giáo viên — `/gioi-thieu/doi-ngu-giao-vien` *(mới)*

```
 Breadcrumb: "Đội ngũ giáo viên"
 ─ rs-team style1:  sec-title (sub-title / title / desc)
   ┌(ảnh)────┐ ┌(ảnh)────┐ ┌(ảnh)────┐      lưới 3 cột (md: 2, sm: 1)
   │ {Tên}   │ │ {Tên}   │ │ {Tên}   │      mỗi thẻ team-item:
   │ {Chức danh} …                         ảnh · tên · chức danh · mạng xã hội (nếu có)
 ─ Newsletter
```
**Dữ liệu:** `teachers.ts` — `{name, cert, bio[], language, image}`. **Đã có sẵn** trong trang Về chúng tôi hiện tại: 6 giáo viên có tên, chứng chỉ (vd. "IELTS 8.5", "C2 tiếng Đức & IELTS 8.5") và 2–3 dòng tiểu sử, ảnh `giao_vien_*` (4 ảnh .png dọc 580×800 và 1 ảnh .jpg 720×960). Tách thành dữ liệu để dùng ở trang chủ, Về chúng tôi, trang này.
**Quyết định:** không làm trang chi tiết giáo viên (TeacherDetail). Thẻ không bấm vào đâu; nếu có `bio` thì mở khung nhỏ (modal) thay cho trang riêng.
**Hiển thị:** tên + chứng chỉ luôn hiện dưới ảnh (template VSTEP chỉ hiện tên khi rê chuột nên không dùng được trên điện thoại); tiểu sử hiện ở trang này. **Cần xác nhận:** ngôn ngữ dạy của từng giáo viên (hiện suy ra từ chứng chỉ) và ảnh `giao_vien_2.jpg` có ảnh chân dung rõ mặt hơn không.

---

### P04 · Câu hỏi thường gặp — `/gioi-thieu/cau-hoi-thuong-gap`

```
 Breadcrumb: "Câu hỏi thường gặp"
 ─ rs-faq:  (trái, 8 cột)                         (phải, 4 cột)
   [Tất cả] [Về chương trình học] [Về tuyển dụng]  ← lọc        ┌ Cần tư vấn thêm? ┐
   ▸ Câu hỏi 1                                      │ ☎ 0866.538.942   │
   ▾ Câu hỏi 2  (đang mở)                           │ [Đăng ký tư vấn] │
       câu trả lời…                                 └──────────────────┘
```
**Nguồn:** FAQ hiện có, 2 nhóm: *Về chương trình học* (11 câu) và *Về tuyển dụng* (2 câu), tách ra `faq.ts` để dùng lại ở tab "Hỏi đáp" của trang khóa.
**Hành vi:** accordion mở 1 mục/lúc; lọc theo nhóm; liên kết có `#id` mở sẵn câu tương ứng. Mỗi câu có đường dẫn đến Facebook/hotline như đang có.
**SEO:** thêm JSON-LD `FAQPage`.

---

### P05 · Tất cả chương trình — `/chuong-trinh-hoc` *(mới)*

```
 Breadcrumb: "Chương trình học"
 ─ BỘ LỌC  [Tất cả 25] [Tiếng Anh 14] [Tiếng Đức 11]   Nhóm: [Giao tiếp][Chứng chỉ][Quốc tịch][CELPIP][IELTS]
 ─ rs-popular-courses style3:  lưới 3 cột
   ┌(ảnh)──────────┐
   │ {Nhóm}        │   ← nhãn màu theo nhóm
   │ ⏱ {n buổi}  {học phí/buổi hoặc "Liên hệ tư vấn"}
   │ {Tên khóa}    │
   │ {1 dòng mô tả}│  [Xem Chi Tiết →]
   └───────────────┘
 ─ Newsletter
```
**Hành vi:** lọc phía trình duyệt, không tải lại; trạng thái lọc ghi vào `?ngon-ngu=duc&nhom=giao-tiep` để chia sẻ được; không có kết quả → "Chưa có khóa phù hợp" + nút tư vấn.
**Khác VSTEP:** **bỏ sao đánh giá** (LDP chưa có dữ liệu đánh giá), thay bằng nhãn nhóm. Học phí hiển thị theo buổi (`340.000đ/buổi`), **không tự nhân tổng**; khóa chưa có học phí ghi "Liên hệ tư vấn" (Q11).
**Dữ liệu:** ghép `programs/*` + `image`, `badge`, `tagline`. Tên thẻ ngắn lấy từ trường `name` mới (tiêu đề trong PDF dài, ví dụ "Khóa học tiếng Anh online LV1 – Dành cho người mới bắt đầu từ con số 0" → thẻ ghi "Tiếng Anh LV1", dòng dưới ghi phần còn lại).

---

### P06 · Trang nhóm chương trình — 7 URL giữ nguyên

| URL | Tên nhóm | Số khóa |
|---|---|---|
| `/chuong-trinh-hoc/tieng-anh/giao-tiep` | Tiếng Anh giao tiếp | 4 |
| `/chuong-trinh-hoc/tieng-anh/celpip` | CELPIP | 5 |
| `/chuong-trinh-hoc/tieng-anh/ielts` | IELTS | 4 |
| `/chuong-trinh-hoc/tieng-anh/quoc-tich` | Ôn thi quốc tịch Canada/Mỹ | 1 |
| `/chuong-trinh-hoc/tieng-duc/giao-tiep` | Tiếng Đức giao tiếp | 5 |
| `/chuong-trinh-hoc/tieng-duc/chung-chi` | Tiếng Đức chứng chỉ | 4 |
| `/chuong-trinh-hoc/tieng-duc/quoc-tich` | Tiếng Đức quốc tịch | 2 |

```
 Breadcrumb: Trang chủ › Chương trình học › {Ngôn ngữ} › {Nhóm}
 ─ (trái 8 cột)  Giới thiệu nhóm (2–3 câu) + ✓ "Dành cho ai"
                 lưới thẻ khóa (2 cột) của nhóm
   (phải 4 cột, sticky)  Menu nhóm cùng ngôn ngữ  +  ┌ Tư vấn miễn phí ┐
                                                     │ [Đăng ký] ☎     │
 ─ BÀI VIẾT LIÊN QUAN (≤3, theo nhóm) {ẩn nếu không có}
```
**Lý do:** URL cũ đang chứa toàn bộ nội dung khóa trong accordion; giữ URL (không mất SEO) nhưng đổi thành **trang danh sách**, mỗi khóa dẫn sang trang chi tiết riêng (P07). Khóa chỉ có 1 (Anh quốc tịch): vẫn dựng trang nhóm, thẻ duy nhất dẫn sang chi tiết.
**Chuyển tiếp:** các neo cũ dạng `#lv1` cần trỏ đúng sang trang chi tiết (script nhỏ chuyển hướng phía trình duyệt, vì static export không có 301 thật ở GitHub Pages).

---

### P07 · Chi tiết khóa học — 25 URL `/chuong-trinh-hoc/{ngôn-ngữ}/{nhóm}/{khóa}` *(mới)*

**Slug 25 khóa (đề xuất):**

| Nhóm | Slug |
|---|---|
| Anh giao tiếp | `lv1` `lv2` `lv3` `lv4` |
| CELPIP | `celpip-0-2` `celpip-2-4` `celpip-4-6` `celpip-6-8` `celpip-8-9` |
| IELTS | `ielts-0-3` `ielts-3-5` `ielts-5-6` `ielts-6-7` *(theo các lộ trình "0.0→3.0 … 6.0→7+" của trang IELTS hiện tại)* |
| Anh quốc tịch | `on-thi-quoc-tich-canada-my` |
| Đức giao tiếp | `a1` `a2` `b1` `nails` `coaching-1-1` |
| Đức chứng chỉ | `a1` `a2` `b1` `b2` |
| Đức quốc tịch | `on-thi` (Lộ trình ôn thi, 15 buổi) · `lid` (Leben in Deutschland, 6 buổi × 90') |

```
 Breadcrumb: Trang chủ › Chương trình học › {Nhóm} › {Tên khóa}
 ┌ CỘT TRÁI (8) ───────────────────────────────┐ ┌ CỘT PHẢI (4, sticky) ──────┐
 │ (ảnh khóa)                                   │ │ ┌ THÔNG TIN KHÓA ────────┐ │
 │ {Nhãn nhóm}   {Tên đầy đủ}                   │ │ │ ⏱ Số buổi: 32 × 75'    │ │
 │ ⏱ 32 buổi   🎓 1 kèm 1   🕒 Linh động 24/7   │ │ │ 🎓 Hình thức: 1 kèm 1  │ │
 │ ─────────────────────────────────────────── │ │ │ 🕒 Lịch: Linh động 24/7│ │
 │ [Tổng quan][Lộ trình][Giảng viên][Hỏi đáp][Đánh giá]│ │ 💰 450.000đ/buổi       │ │
 │                                              │ │ │ ℹ Chưa gồm ưu đãi tháng│ │
 │  nội dung tab đang chọn                      │ │ │ [Đăng Ký Khóa Này]     │ │
 │                                              │ │ │ [☎ 0866.538.942]       │ │
 └──────────────────────────────────────────────┘ │ └────────────────────────┘ │
                                                  │ Khóa liên quan (3 thẻ nhỏ)  │
 ─ KHÓA LIÊN QUAN (3 thẻ) ─ ─ QuickSignup                                        │
```

**5 tab ↔ dữ liệu:**

| Tab | Nội dung | Điều kiện hiện |
|---|---|---|
| Tổng quan | `intro` + `content[]` (từ vựng, ngữ pháp, phát âm… theo PDF) dạng tiêu đề đỏ + danh sách | luôn |
| Lộ trình | `results[]` ("Ngày 16", "Ngày 32"…) dạng accordion, mốc đầu mở sẵn | khi có `results` |
| Giảng viên | giáo viên của ngôn ngữ đó | khi có `teachers.ts` |
| Hỏi đáp | FAQ liên quan khóa (`faqIds`) | khi có `faqIds` |
| Đánh giá | ảnh/lời cảm nhận thật | khi có dữ liệu |

**Thẻ bên phải:** mỗi dòng chỉ hiện khi có dữ liệu. Không có học phí → "Liên hệ tư vấn". Nút **Đăng Ký Khóa Này** mở popup và **điền sẵn khóa đã chọn** (popup đã có danh sách khóa theo ngôn ngữ).
**Mobile:** thẻ thông tin lên **trên** tab (không sticky), kèm thanh cố định đáy "[Đăng ký] [Gọi]" (nhường chỗ cho OfferCountdown: ẩn countdown ở trang này nếu chồng nhau).
**Tab:** trạng thái ghi vào `#lo-trinh`… để chia sẻ; bàn phím ←/→ đổi tab.
**SEO:** `metadata` riêng từng khóa + JSON-LD `Course` (tên, mô tả, nhà cung cấp, `courseMode: online`); không ghi rating.
**Dữ liệu còn thiếu:** `name` (tên ngắn), `tagline`, `image`, `badge` — thêm vào kiểu `Course`.

---

### P08 · Cảm nhận học viên — `/cam-nhan-hoc-vien`

```
 Breadcrumb: "Cảm nhận học viên"
 ─ rs-testimonial style2 (slider): 3 lời cảm nhận có tên + logo đối tác
 ▒ THƯ VIỆN ẢNH CẢM NHẬN: lưới 3 cột, ảnh chụp tin nhắn thật, bấm để phóng to (lightbox)
 ░ SỐ LIỆU (đếm)
 ─ CTA "Bạn cũng muốn đạt mục tiêu?"  [Đăng ký tư vấn]
```
**Nguồn:** `CamNhanDoiTac` (3 lời có tên), `public/images/feedback/tienganh` (6 ảnh).
**Lưu ý:** ảnh cảm nhận chỉ có tiếng Anh; nhóm Đức **chưa có** → không tạo tab/nhãn "Tiếng Đức" cho tới khi có ảnh. Lightbox: Esc đóng, mũi tên chuyển ảnh, `alt` mô tả.

---

### P09 · Tin tức — `/tin-tuc` *(mới)*

```
 Breadcrumb: "Tin tức"
 ─ rs-inner-blog:
   (trái 4)  ┌ Tìm kiếm ──────[🔍] ┐         (phải 8) lưới bài (2 cột)
             ┌ Bài viết mới ──────┐          ┌(ảnh)────────────┐
             │ thumb · tiêu đề · ngày│        │ 📅 15 Th12 2026 │
             ┌ Chuyên mục ────────┐          │ {Tiêu đề}       │
             │ Tiếng Đức (4)       │         │ {Trích dẫn 2 dòng}
             │ Tiếng Anh (2)       │         │ 🏷 {Chuyên mục}  [Đọc tiếp]
             │ Quốc tịch & định cư (1)       └─────────────────┘
             │ Lộ trình (1)         │        phân trang (nếu >9 bài; hiện 8 → ẩn)
 ─ Newsletter
```
**Nguồn:** `blog.ts` (8 bài, đã có `category`, `excerpt`, `image`, `date`).
**Hành vi:** tìm kiếm & lọc chuyên mục phía trình duyệt (`?q=`, `?chuyen-muc=`); chưa có kết quả → "Không có bài phù hợp" + liên kết xóa lọc. Sắp xếp mới → cũ.
**Khác VSTEP:** bỏ khối "Lưu trữ theo tháng" và "Meta" (ít giá trị với 8 bài); bỏ "bình luận".
**Mobile:** sidebar xuống dưới danh sách; tìm kiếm lên đầu.

---

### P10 · Chi tiết bài viết — `/tin-tuc/{slug}` (8 URL) *(mới)*

```
 Breadcrumb: Trang chủ › Tin tức › {Tiêu đề rút gọn}
 ─ (phải 8)  (ảnh bìa)
             👤 VIETGEN  📅 {ngày}  🏷 {chuyên mục}
             {Tiêu đề h1}
             thân bài: đoạn · h2 · trích dẫn · danh sách · ảnh   (từ blocks[])
             ┌ Khóa học liên quan ──────────────────────┐
             │ {relatedProgram.label}    [Xem khóa học →] │
             └──────────────────────────────────────────┘
             ← Bài trước          Bài sau →
             CHIA SẺ: [Facebook] [Zalo] [Sao chép liên kết]
   (trái 4, sticky)  Tìm kiếm · Bài liên quan (cùng chuyên mục) · Chuyên mục · ┌ Đăng ký tư vấn ┐
```
**Dữ liệu & dựng:** `generateStaticParams` từ `blog.ts`; thân bài render từ `blocks` (p/h2/blockquote/ul/img) — không dùng HTML thô.
**SEO:** `metadata` từng bài (`title`, `description` = `excerpt`, ảnh chia sẻ = `image`), JSON-LD `Article` (`datePublished`).
**Khác VSTEP:** **bỏ khung bình luận** (form không có nơi gửi, dễ thành khung "chết"). Thay bằng CTA tư vấn cuối bài.
**Nhắc biên tập:** nội dung kỳ thi cần rà nguồn chính thức trước khi đăng (đã nêu trong doc cấu trúc, mục 9).

---

### P11 · Tuyển dụng — `/tuyen-dung`

```
 Breadcrumb: "Tuyển dụng"
 ─ Giới thiệu ngắn + (ảnh)
 ─ DANH SÁCH VỊ TRÍ (accordion, 3 vị trí)
   ▾ {Vị trí}   {Hình thức} · {Địa điểm}
       Mô tả công việc · Yêu cầu · Quyền lợi
       [Ứng tuyển ngay] → mailto / popup
 ░ CTA: "Không thấy vị trí phù hợp? Gửi CV về {email}"
```
**Nguồn:** 3 vị trí hiện có. Nút ứng tuyển dùng email hiển thị đã chốt (Q: `tuyensinh@` hay email nhân sự khác — cần xác nhận khi dựng).
**Hành vi:** accordion mở 1 mục/lúc; có `#id` mở sẵn vị trí.

---

### P12 · Liên hệ — `/lien-he` *(mới)*

```
 Breadcrumb: "Liên hệ"
 ─ (trái 6) (ảnh)            (phải 6) Bản đồ Google (iframe, lazy)
 ─ 3 THẺ CƠ SỞ (rs-contact-wrap)
   ┌ HÀ NỘI ────────────┐ ┌ TP. HỒ CHÍ MINH ───┐ ┌ HỌC ONLINE ────────┐
   │ 📍 Tòa nhà Ecolife, │ │ 📍 Quận 10 &        │ │ 📍 Qua Zoom,        │
   │    58 Tố Hữu, Hà Đông│ │    Bình Thạnh       │ │    toàn quốc        │
   │ ☎ 0866.538.942      │ │ ☎ 0866.538.942     │ │ ☎ 0866.538.942     │
   │ ✉ tuyensinh@…       │ │ ✉ tuyensinh@…      │ │ ✉ tuyensinh@…      │
   └────────────────────┘ └────────────────────┘ └────────────────────┘
 ─ FORM LIÊN HỆ (rs-quick-contact)
   [Họ tên] [Email]  /  [SĐT] [Ngôn ngữ/Khóa quan tâm ▾]  /  [Lời nhắn…]   [Gửi Thông Tin]
 ░ Newsletter
```
**Hành vi:** gửi qua `POST /api/register` (cùng luồng popup: mail 1 cho trung tâm, mail xác nhận cho khách). Trường bắt buộc: họ tên, email, SĐT, lời nhắn tùy chọn. Kiểm tra ở client như popup; lỗi mạng → thông báo kèm hotline.
**Khác VSTEP:** thêm ô chọn khóa để khớp popup; bản đồ chỉ tải khi gần vào khung nhìn.
**Cần xác nhận:** địa chỉ chính xác cho TP.HCM (chỉ có "Quận 10 & Bình Thạnh") và link bản đồ.

---

### P13 · Test trình độ — `/test-trinh-do` *(tùy chọn, hoãn)*

VSTEP có bài test tiếng Anh (`PlacementTest`, 665 dòng: giới thiệu → làm bài có đồng hồ → xem điểm → gửi kết quả). Ngân hàng câu hỏi bám khung VSTEP và **không có tiếng Đức**. Đề xuất: **không đưa vào đợt này** (Q5). Nút "Test trình độ" ở banner đổi thành "Tư vấn lộ trình" (mở popup).
Nếu sau này làm: 4 trạng thái (Giới thiệu · Đang làm · Xác nhận nộp · Kết quả), đồng hồ đếm ngược, lưu tạm đáp án khi tải lại, kết quả gửi qua `/api/test-result`, bộ câu hỏi Anh và Đức tách riêng.

---

### P14 · Tài liệu miễn phí — `/thu-vien/tai-lieu-mien-phi`

Hiện là trang mẫu (video chết). **Giữ URL, ẩn khỏi menu và sitemap** cho đến khi có tài liệu thật. Khi có: lưới thẻ tài liệu (ảnh, tên, nhóm, [Tải về]), có lọc Anh/Đức; tải về yêu cầu để lại SĐT qua popup nếu muốn thu lead.

---

### P15 · 404 — `not-found`

```
 Breadcrumb: "Lỗi 404"
 ─ Tiêu đề "Rất tiếc, không tìm thấy trang này"
   mô tả: đường dẫn không tồn tại/đã đổi
   [Về Trang Chủ]  [Xem Chương Trình Học]
```
Bỏ chữ "VSTEP" trong bản gốc. `noindex`. Máy chủ Express đã phục vụ `out/404.html` với mã 404.

---

## 3. Ma trận trang × thành phần

| Trang | Breadcrumb | Newsletter | QuickSignup | Popup CTA | Swiper | Đếm số | Lọc/Tab |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| P01 Trang chủ | — | ◐ (đăng ký nhanh) | ● | ● | ● | ● | — |
| P02 Về chúng tôi | ● | ● | ● | ● | ● | ● | Tab |
| P03 Giáo viên | ● | ● | ● | — | — | — | — |
| P04 FAQ | ● | ● | ● | ● | — | — | Lọc + accordion |
| P05 Tất cả chương trình | ● | ● | ● | ● | — | — | Lọc |
| P06 Nhóm | ● | ● | ● | ● | — | — | — |
| P07 Chi tiết khóa | ● | ● | ● | ● | — | — | Tab 5 |
| P08 Cảm nhận | ● | ● | ● | ● | ● | ● | Lightbox |
| P09 Tin tức | ● | ● | ● | — | — | — | Tìm + lọc |
| P10 Bài viết | ● | ● | ● | ● | — | — | — |
| P11 Tuyển dụng | ● | ● | — | — | — | — | Accordion |
| P12 Liên hệ | ● | ● | ● | — | — | — | — |
| P14 Tài liệu | ● | ● | ● | — | — | — | Lọc |
| P15 404 | ● | — | — | — | — | — | — |

Menu chính dùng nhãn ngắn (**Chương trình**, **Cảm nhận**) vì 7 mục không vừa một hàng với nhãn dài.

Mọi trang đều có: TopBar, Header, Footer, FloatingContact, OfferCountdown, ScrollToTop.

---

## 4. SEO, điều hướng và URL

| Hạng mục | Thiết kế |
|---|---|
| `metadata` | Mỗi `page.tsx` tự khai báo `title` (≤60 ký tự, đuôi " – VIETGEN"), `description` (150–160), `openGraph.image` (`social-logo.png` hoặc ảnh bài/khóa) |
| `sitemap.xml` | Sinh lúc build: 15 trang tĩnh + 7 nhóm + 25 khóa + 8 bài; loại P13, P14 khi chưa xuất bản |
| Dữ liệu cấu trúc | `Organization` (trang chủ), `FAQPage` (P04), `Course` (P07), `Article` (P10), `BreadcrumbList` (mọi trang có breadcrumb) |
| URL cũ | Giữ nguyên toàn bộ URL đang có; trang nhóm đổi vai trò nhưng không đổi địa chỉ (P06). Neo `#lv1`… chuyển hướng bằng script nhỏ |
| Link nội bộ | Một nguồn duy nhất `data/site.ts` + `data/programs`; kiểm tra tự động toàn bộ `href` sau build |
| Ảnh | `alt` bắt buộc; ảnh dưới màn hình đầu dùng `loading="lazy"`; ảnh banner dùng kích thước đúng, định dạng nén |

## 5. Trạng thái, truy cập (a11y) và hiệu năng — áp dụng mọi trang

- **Trạng thái:** mỗi danh sách có 3 trạng thái (đầy đủ · rỗng có hướng dẫn · lỗi); mỗi biểu mẫu có 4 (nghỉ · đang gửi · thành công · lỗi).
- **Bàn phím:** menu, tab, accordion, popup, lightbox thao tác được bằng bàn phím; popup khóa focus và trả focus về nút mở khi đóng; Esc đóng.
- **Tương phản:** chữ cam `#ff6f2a` trên nền trắng **không đạt AA cho chữ nhỏ** → dùng cho nút/nhấn (chữ lớn, đậm) và chữ nhỏ dùng navy.
- **Giảm chuyển động:** TypingTitle, ScrollReveal, Swiper autoplay, countdown tắt hiệu ứng khi `prefers-reduced-motion`.
- **Hiệu năng:** CSS template ~800 KB chưa nén → bật nén ở máy chủ, đo Lighthouse ở P5; chỉ nạp Swiper ở trang cần; ảnh phi trang trí lazy.
- **Mobile:** không cuộn ngang ở 390 px; vùng bấm ≥ 44 px; FloatingContact + countdown + nút ↑ không đè lên nút/biểu mẫu.

## 6. Dữ liệu cần bổ sung để dựng đủ trang

| Cần | Cho trang | Hiện tại | Nếu thiếu |
|---|---|---|---|
| Ngôn ngữ dạy của 6 giáo viên | P03, P07 | có tên/chứng chỉ/tiểu sử (trang Về chúng tôi); chưa ghi ngôn ngữ | suy ra từ chứng chỉ |
| Ảnh thẻ riêng cho 25 khóa | P01, P05, P06, P07 | không có | dùng cờ nước + nhãn màu theo nhóm |
| `name`, `tagline`, `badge` cho 25 khóa | P05–P07 | tiêu đề PDF dài | tôi soạn từ tiêu đề PDF, bạn duyệt |
| Học phí 4 khóa (Nails, LiD, Coaching, CELPIP 8-9+) | P05, P07 | trống | "Liên hệ tư vấn" |
| Tên cấp 4 khóa IELTS | P05–P07 | viết thẳng trong `page.tsx` | lấy đúng theo trang hiện tại |
| Địa chỉ TP.HCM đầy đủ + link bản đồ | P12 | chỉ "Quận 10 & Bình Thạnh" | ghi như VSTEP |
| Ảnh cảm nhận học viên Đức | P08, P07 | chỉ có ảnh Anh | không tạo nhãn Đức |
| Ngày đăng bài thật | P09, P10 | ngày giả lập | bạn sửa trong `blog.ts` |

## 7. Danh sách trang để bạn duyệt

| # | Trang | Số URL | Mới / Giữ | Làm ở |
|---|---|:-:|---|---|
| P01 | Trang chủ | 1 | Giữ URL, làm lại | P3 |
| P02 | Về chúng tôi | 1 | Giữ, làm lại | P3 |
| P03 | Đội ngũ giáo viên | 1 | **Mới** (phụ thuộc dữ liệu) | P3 |
| P04 | Câu hỏi thường gặp | 1 | Giữ, làm lại | P3 |
| P05 | Tất cả chương trình | 1 | **Mới** | P2 |
| P06 | Trang nhóm | 7 | Giữ URL, **đổi vai trò** | P2 |
| P07 | Chi tiết khóa | 25 | **Mới** | P2 |
| P08 | Cảm nhận học viên | 1 | Giữ, làm lại | P3 |
| P09 | Tin tức | 1 | **Mới** | P3 |
| P10 | Bài viết | 8 | **Mới** | P3 |
| P11 | Tuyển dụng | 1 | Giữ, làm lại | P3 |
| P12 | Liên hệ | 1 | **Mới** | P3 |
| P13 | Test trình độ | (1) | Hoãn | P4 |
| P14 | Tài liệu miễn phí | 1 | Giữ URL, ẩn | P3 |
| P15 | 404 | 1 | Giữ, làm lại | P3 |
| | **Tổng** | **51 URL** | | |

> Cách đếm 51: 6 URL hiện có giữ nguyên (`/`, Về chúng tôi, FAQ, Cảm nhận, Tuyển dụng, Tài liệu) + 7 trang nhóm + 4 trang mới cấp 1 (Chương trình học, Tin tức, Liên hệ, Giáo viên) + 25 khóa + 8 bài + 404. Nếu P03 chưa xuất bản và P14 ẩn khỏi sitemap thì còn **49 URL trong sitemap**.

## 8. Việc tôi cần bạn chốt trước khi dựng

1. **25 trang chi tiết khóa (P07)** — mỗi khóa một URL, đúng như thiết kế trên? *(đề xuất: có)*
2. **Slug khóa** ở bảng P07 — ổn chưa?
3. **Trang Đội ngũ giáo viên (P03)** — dữ liệu đã có (trang Về chúng tôi). Cần xác nhận ngôn ngữ dạy từng người.
4. **Học phí trống** — ghi "Liên hệ tư vấn"? *(đề xuất: có)*
5. **Bài test (P13)** — hoãn như đề xuất?
6. **Email hiển thị**: `tuyensinh@vietgeneducation.edu.vn` hay giữ `tuyensinh.vstep@` của VSTEP?
7. **Địa chỉ TP.HCM** đầy đủ cho trang Liên hệ.

Khi bạn duyệt, tôi bắt đầu P0 → P1 theo kế hoạch ở doc cấu trúc.
