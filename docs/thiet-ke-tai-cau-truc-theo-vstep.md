# Thiết kế: dựng lại toàn bộ web VIETGEN theo template dự án VSTEP

> Trạng thái: **đã triển khai** — P0, P1 (PR #5), P2, P3, P5 xong; **P4 (bài test trình độ) hoãn** theo đề xuất Q5.
> Đã áp dụng các đề xuất mặc định cho các câu hỏi còn mở (Q1: 25 trang chi tiết; Q2: ảnh cờ nước; Q8: hộp "Vì sao chọn VIETGEN"; Q9: giữ IELTS; Q10: không bật CustomCursor; Q11: "Liên hệ tư vấn" khi chưa có học phí; trang `thu-vien/tai-lieu-mien-phi` đã bỏ và chuyển hướng về `/`).
> Nguồn template: `~/Documents/GiapTex/GiapTech.VietgenVstepLDP` (gọi tắt là **VSTEP**).
> Đích: dự án này (Next.js 16), gọi tắt là **LDP**.
> Nguyên tắc chốt với chủ dự án: *lấy toàn bộ khung giao diện/bố cục/thành phần của VSTEP, chỉ thay nội dung bằng các khóa học hiện tại của LDP.*

### Quyết định đã chốt (vòng 2)

| Hạng mục | Quyết định |
|---|---|
| Blog | **Có làm.** 8 bài viết mới theo khóa học hiện tại đã soạn sẵn ở [`src/data/blog.ts`](../src/data/blog.ts) (trang `/tin-tuc` và `/tin-tuc/{slug}` làm ở P3) |
| Thông tin trung tâm | **Dùng chung với VSTEP**: hotline, chi nhánh, logo, thanh đếm ngược, cam kết (chi tiết ở mục 4.1) |

---

## 1. Kết quả khảo sát

### 1.1 VSTEP có gì

| Hạng mục | Chi tiết (đã đọc trong mã nguồn) |
|---|---|
| Công nghệ | Vite + React 18.3 + react-router 6 + JSX, Swiper 11, **Bootstrap 5.0.2** |
| Giao diện gốc | Template giáo dục "rs-*" (Edulearn): `style.css` 405 KB, `rs-spacing.css` 254 KB, `responsive.css` 119 KB, `bootstrap.min.css` 156 KB, `font-awesome` 4.x, `flaticon`, `linea-fonts` |
| Lớp tùy biến VSTEP | `vietgen-fix.css` (36 KB) + `app.css` (57 KB): popup, header CTA, topbar, floating contact, countdown, font **Be Vietnam Pro**, vá hiển thị mobile |
| Bảng màu | Navy `#0b0c51` (chủ đạo), cam `#ff6f2a` (CTA), vàng `#ffc107` (nhấn trên nền tối), xám `#f8f9fe`, chữ `#171f32` |
| Trang (11 route) | Home, About, Courses, CourseDetail, Teachers, TeacherDetail, Blog, BlogDetail, Contact, PlacementTest, NotFound |
| Thành phần | Header (topbar + menu sticky + nút "Đăng Ký Ngay"), Footer 4 cột, LeadPopup, FloatingContact (Zalo/Facebook/WhatsApp), OfferCountdown, QuickSignup, TypingTitle, ScrollReveal, CustomCursor, Breadcrumbs, SectionTitle, Seo, ScrollToTop |
| Dữ liệu | `src/data/content.js` (~1.900 dòng, toàn bộ chữ marketing) + `site.js` (menu, liên hệ) + `public/data/*.json` (ngân hàng câu hỏi bài test) |
| Backend | Express + nodemailer: `/api/register`, `/api/test-result` (LDP đã có `/api/register`) |

**Bố cục trang chủ VSTEP** (thứ tự từ trên xuống):
Banner gõ chữ → Giới thiệu + hộp lịch khai giảng → Giới thiệu chứng chỉ → Danh mục (3 thẻ) → Khóa học nổi bật (3 thẻ) → Hình thức đào tạo (3 thẻ) → Quy trình 3 bước → CTA ảnh + nút → Đội ngũ giảng viên (slider) → Cảm nhận học viên (slider) → Đối tác (logo chạy) → Tin tức + sự kiện → Đăng ký nhanh bằng số điện thoại.

**Trang chi tiết khóa học VSTEP**: breadcrumb → cột trái có 5 tab (Tổng quan / Lộ trình / Giảng viên / Hỏi đáp / Đánh giá) + cột phải (thẻ thông tin: số buổi, hình thức, giá, nút đăng ký) → dải đăng ký nhanh.

### 1.2 LDP hiện có gì

| Hạng mục | Chi tiết |
|---|---|
| Công nghệ | Next 16 (App Router, `output: "export"`) + React 19 + TS, **Bootstrap 4.5**, template "Constra" qua SCSS, react-slick, FontAwesome 6 |
| Trang | `/` · `/gioi-thieu/ve-chung-toi` · `/gioi-thieu/cau-hoi-thuong-gap` · `/chuong-trinh-hoc/{tieng-anh\|tieng-duc}/{nhóm}` (7 trang) · `/cam-nhan-hoc-vien` · `/tuyen-dung` · `/thu-vien/tai-lieu-mien-phi` (còn là trang mẫu, video chết) · 404 |
| Khóa học (đã đối chiếu PDF) | **25 khóa** trong 7 nhóm: Anh giao tiếp (4), CELPIP (5), Anh quốc tịch (1), IELTS (4, chưa có trong PDF), Đức giao tiếp (5), Đức chứng chỉ (4), Đức quốc tịch (2). Dữ liệu 21 khóa đã ở dạng có cấu trúc (`src/data/programs/*.ts`); 4 khóa IELTS còn viết thẳng trong `page.tsx` |
| Đã làm xong, cần giữ | URL sạch + 301 từ link cũ, popup đăng ký, server gửi mail (`server/`), Docker, workflow GitHub Pages |
| Nội dung thật có thể dùng | Banner (5 ảnh), "Khóa học dành cho…", "Lý do nên học", số liệu (16.250 / 6.730 / 9.140 / 16), đối tác (6 logo, 3 lời cảm nhận có tên thật), 6 ảnh giáo viên, ảnh cảm nhận học viên, tầm nhìn/sứ mệnh/giá trị, FAQ (2 nhóm), tuyển dụng (3 vị trí) |

### 1.3 Khác biệt cốt lõi cần xử lý

1. **Bootstrap 4 → 5**: đổi tên class (`no-gutters`→`g-0`, `ml-*`→`ms-*`, `text-left`→`text-start`, `data-toggle`→`data-bs-toggle`, bỏ `form-group`…). Vì dùng nguyên CSS của VSTEP nên toàn bộ trang LDP phải chuyển sang Bootstrap 5; **không thể chạy lẫn hai bản**.
2. **Template khác hẳn** (Constra → Edulearn): không "đổi theme" bằng biến SCSS được, phải thay CSS và markup từng trang.
3. **Nội dung VSTEP gồm hai loại**: (a) *thông tin trung tâm dùng chung* (hotline, chi nhánh, logo, thanh đếm ngược, cam kết) — **dùng lại nguyên** theo quyết định; (b) *nội dung riêng của VSTEP* (tên giảng viên mẫu, bài blog về VSTEP, lời cảm nhận mẫu, lịch khai giảng, logo các đơn vị thi VSTEP, quy trình "đề chuẩn Bộ GD&ĐT") — **không mang sang**, thay bằng nội dung thật của LDP (mục 6).
4. **Một chứng chỉ vs. nhiều chương trình**: VSTEP bán 3 khóa cùng một chứng chỉ; LDP có 2 ngôn ngữ × 3 nhóm × 25 khóa. Cấu trúc điều hướng và trang danh sách phải thiết kế lại cho phù hợp (mục 3).

---

## 2. Quyết định kỹ thuật

| # | Quyết định | Lý do | Phương án đã loại |
|---|---|---|---|
| D1 | **Giữ Next.js 16 làm khung**, chuyển phần giao diện VSTEP vào | Giữ nguyên URL/SEO, static export, server mail, Docker, popup — tất cả đã làm và test xong | Chuyển ngược sang Vite: mất toàn bộ công đã làm, hỏng URL |
| D2 | **Sao chép nguyên bộ CSS VSTEP** (đúng thứ tự nạp) vào `src/styles/vstep/`, import trong `layout.tsx`; **bỏ SCSS Constra + Bootstrap 4** | Đảm bảo giao diện giống 100% template; ít rủi ro nhất | Viết lại CSS bằng SCSS/Tailwind: tốn kém, lệch giao diện |
| D3 | **Chuyển component VSTEP từ JSX sang TSX, giữ nguyên tên class/DOM** | Tận dụng toàn bộ CSS đã vá mobile/sticky/popup của VSTEP | Viết lại component từ đầu |
| D4 | Dữ liệu tách thành module TS có kiểu (`src/data/*`), **không** dùng `content.js` kiểu "sinh tự động" của VSTEP | Dễ sửa chữ, có kiểm tra kiểu; `content.js` của VSTEP chứa nhiều khóa `desc_html_br`, `appears_on` rất khó bảo trì | Copy `content.js` rồi sửa chữ |
| D5 | Slider: **dùng Swiper 11** (như VSTEP), bỏ react-slick | CSS VSTEP viết cho Swiper; Swiper 11 hỗ trợ React 19 | Giữ react-slick: phải viết lại CSS slider |
| D6 | Icon: **dùng Font Awesome 4 + flaticon + linea của VSTEP**, bỏ FA6 | CSS VSTEP gọi `fa fa-*`; popup mới làm cần đổi vài icon (`fas`→`fa`, `fa-passport` không có ở FA4) | Giữ cả hai bộ: nặng, trùng class |
| D7 | Router: `react-router` → `next/link` + `usePathname`; `useLeadPopup()` → `useConsult()` đã có; `Seo.jsx` → `metadata` của Next | Cách tương đương trong Next | — |
| D8 | Giữ URL hiện tại cho các trang đã có; trang mới thêm theo mục 3 | Không làm hỏng liên kết/SEO | Đổi sang `/khoa-hoc/...` của VSTEP: phải thêm 301 hàng loạt |
| D9 | Áp dụng trước khi viết Next code: **đọc `node_modules/next/dist/docs/`** (yêu cầu trong `AGENTS.md`: bản Next này có thay đổi so với kiến thức cũ) | Tránh viết sai API (đặc biệt `generateStaticParams`, `metadata`, client component) | — |

---

## 3. Kiến trúc thông tin (sơ đồ trang)

```
/                                   Trang chủ (mẫu Home)
/gioi-thieu/ve-chung-toi            Giới thiệu (mẫu About: đếm số liệu + tab tầm nhìn/sứ mệnh/giá trị + đội ngũ + cảm nhận)
/gioi-thieu/doi-ngu-giao-vien       MỚI  Đội ngũ giáo viên (mẫu Teachers)          ← cần dữ liệu giáo viên
/gioi-thieu/cau-hoi-thuong-gap      Giữ  FAQ, đổi sang accordion của VSTEP
/tin-tuc                            MỚI  Blog (mẫu Blog) — 8 bài trong src/data/blog.ts
/tin-tuc/{slug}                     MỚI  Chi tiết bài viết (mẫu BlogDetail) — 8 trang
/chuong-trinh-hoc                   MỚI  Tất cả chương trình (mẫu Courses, có bộ lọc ngôn ngữ/nhóm)
/chuong-trinh-hoc/{ngôn-ngữ}/{nhóm} Giữ  7 URL cũ → thành trang danh sách khóa của nhóm đó
/chuong-trinh-hoc/{ngôn-ngữ}/{nhóm}/{khóa}   MỚI  25 trang chi tiết (mẫu CourseDetail)
/cam-nhan-hoc-vien                  Giữ  dùng khối Testimonial + thư viện ảnh
/tuyen-dung                         Giữ  dùng thẻ/accordion của VSTEP
/lien-he                            MỚI  Liên hệ (mẫu Contact) — gửi qua /api/register
/test-trinh-do                      MỚI/tùy chọn  Bài test (mẫu PlacementTest) — xem câu hỏi mở Q5
/thu-vien/tai-lieu-mien-phi         Giữ link, hiện là trang mẫu → xem Q6
404                                 Mẫu NotFound
```

**Không mang sang (chưa có nội dung thật):** TeacherDetail — xem Q4.

**Menu chính (header):** Trang chủ · Giới thiệu ▾ (Về chúng tôi, Đội ngũ giáo viên, Câu hỏi thường gặp) · Chương trình học ▾ (Tiếng Anh: Giao tiếp / CELPIP / IELTS / Quốc tịch; Tiếng Đức: Giao tiếp / Chứng chỉ / Quốc tịch) · Cảm nhận học viên · Tin tức · Tuyển dụng · Liên hệ · nút cam **Đăng Ký Ngay** (mở popup, đã có).

**Chi tiết khóa học — ánh xạ dữ liệu hiện có sang 5 tab của VSTEP:**

| Tab VSTEP | Lấy từ LDP |
|---|---|
| Tổng quan | `intro` + `content[]` (từ vựng/ngữ pháp/phát âm… theo PDF) |
| Lộ trình | `results[]` (các mốc "Ngày 16/32…") dạng accordion |
| Giảng viên | giáo viên của ngôn ngữ đó (nếu có dữ liệu); ẩn tab nếu chưa có |
| Hỏi đáp | các câu FAQ về chương trình học (đã có sẵn ở trang FAQ) |
| Đánh giá | cảm nhận học viên (ảnh/lời thật); ẩn tab nếu chưa có |
| Thẻ bên phải | `sessions`, `format`, `schedule`, `fee` (+ ghi chú ưu đãi), nút Đăng ký |

---

## 4. Thiết kế trang chủ (ánh xạ từng khối)

```
┌ TopBar: email · địa chỉ công ty · (hotline nếu có)               [giữ khung VSTEP]
├ Header sticky: logo | menu | [Đăng Ký Ngay]
├ BANNER  tiêu đề gõ chữ "Hơn 4 năm đào tạo Tiếng Anh – Tiếng Đức" + [Đăng Ký] [Test trình độ*]
├ GIỚI THIỆU (trái) + HỘP "Vì sao chọn VIETGEN" (phải, thay hộp lịch khai giảng)
├ CHỨNG CHỈ & QUỐC TỊCH  Goethe/telc/ECL · CELPIP · IELTS · Quốc tịch Canada/Mỹ · LiD (danh sách + ảnh cờ nước)
├ DANH MỤC  6–7 thẻ: Anh giao tiếp | CELPIP | IELTS | Quốc tịch Anh | Đức giao tiếp | Đức chứng chỉ | Đức quốc tịch
├ KHÓA HỌC NỔI BẬT  6 thẻ khóa (ảnh, số buổi, học phí, nhãn)
├ HÌNH THỨC ĐÀO TẠO  3 thẻ: 1 kèm 1 · Lịch linh động 24/7 · Lộ trình riêng từng học viên
├ QUY TRÌNH 3 BƯỚC  Đăng ký → Tư vấn/xếp lộ trình → Học 1-1
├ CTA ảnh + nút Đăng ký
├ ĐỘI NGŨ GIÁO VIÊN (slider)                       [cần dữ liệu]
├ CẢM NHẬN HỌC VIÊN (slider ảnh/lời)  +  ĐỐI TÁC (logo chạy, 6 logo thật)
├ SỐ LIỆU 16.250 / 6.730 / 9.140 / 16
├ FAQ rút gọn (thay khối Tin tức)
└ ĐĂNG KÝ NHANH bằng số điện thoại  →  /api/register
Footer 4 cột: Khám phá · Chương trình · Hình thức · Liên hệ   |   FloatingContact (Zalo/Facebook)
```

Nội dung mỗi khối lấy từ nội dung đang có trên LDP (cột "nguồn" ở mục 6), **không viết mới số liệu/cam kết**.

### 4.1 Thông tin trung tâm dùng chung (lấy từ VSTEP, đặt ở `src/data/site.ts`)

| Mục | Giá trị / nguồn | Dùng ở |
|---|---|---|
| Hotline | `0866.538.942` (`tel:0866538942`) | TopBar, Footer, trang Liên hệ, popup/email lỗi, FloatingContact |
| Zalo / WhatsApp / Facebook | `zalo.me/0866538942`, `wa.me/840866538942`, Facebook VIETGEN | FloatingContact, Footer |
| Chi nhánh | **Hà Nội:** Tòa nhà Ecolife, 58 Tố Hữu, Hà Đông · **TP.HCM:** Quận 10 & Bình Thạnh · **Học online:** qua Zoom, toàn quốc | Footer ("Cơ sở"), trang Liên hệ (3 thẻ), TopBar |
| Logo | `logo-horizontal.png` (header), `logo-horizontal-white.png` (footer), `logo-badge.png` (favicon/popup) từ `public/assets/images/vstep/` | Header, Footer, favicon, ảnh chia sẻ (`social-logo`) |
| Thanh đếm ngược | Cổng `OfferCountdown` của VSTEP: "Nhận ưu đãi học phí ngay hôm nay", đồng hồ 12 giờ lưu theo trình duyệt (localStorage), hết giờ mở chu kỳ mới, đóng được trong phiên, nút "Nhận Ưu Đãi" mở popup | Mọi trang, bám đáy màn hình |
| Cam kết | "**Cam Kết Đồng Hành**": lộ trình học rõ ràng, hỗ trợ 24/7 qua hotline, Zalo, Facebook trong suốt quá trình học (đổi "ôn thi VSTEP" thành "học") | Khối cam kết trang chủ + About, CTA cuối trang |

**Cần bạn xác nhận (đề xuất mặc định đã ghi):**
- *Email hiển thị*: VSTEP dùng `tuyensinh.vstep@…`, còn form của LDP đã chọn nhận thư ở `tuyensinh@…`. Đề xuất hiển thị **`tuyensinh@vietgeneducation.edu.vn`** cho khớp hộp thư nhận form.
- *Cam kết*: bản của VSTEP chỉ cam kết "lộ trình rõ ràng và hỗ trợ 24/7". Tôi **không** dùng câu "cam kết đầu ra" trong mô tả SEO của VSTEP, vì cam kết kết quả thi cho khóa Anh/Đức là vấn đề pháp lý/kinh doanh do bạn quyết.
- *Quy trình 3 bước* của VSTEP nhắc "tài liệu theo format Bộ GD&ĐT" nên sẽ viết lại cho khóa của LDP.

---

## 5. Mô hình dữ liệu

```ts
// src/data/site.ts        — liên hệ, menu, footer, SEO mặc định
// src/data/home.ts        — banner, giới thiệu, hình thức, quy trình, CTA
// src/data/programs/*     — giữ file hiện có, MỞ RỘNG:
type Course = {
  slug: string;                       // MỚI  "a1-giao-tiep"
  language: "anh" | "duc";            // MỚI
  group: "giao-tiep" | "chung-chi" | "quoc-tich" | "celpip" | "ielts";  // MỚI
  title, sessions, format, schedule, fee, feePromo, intro, content, results  // đã có
  image?: string;                     // MỚI  ảnh thẻ khóa
  badge?: string;                     // MỚI  nhãn ("Người mới bắt đầu", "Thi chứng chỉ"…)
  faqIds?: string[];                  // MỚI  liên kết FAQ
};
// src/data/blog.ts        — ĐÃ SOẠN: 8 bài (BlogPost: slug, title, date ISO, category, image, excerpt, relatedProgram, blocks[])
// src/data/teachers.ts, testimonials.ts, partners.ts, faq.ts, jobs.ts — tách từ page.tsx hiện tại
```

`generateStaticParams()` sinh 25 trang chi tiết khóa và 8 trang bài viết → vẫn **static export** được. 4 khóa IELTS chuyển từ `page.tsx` vào `programs/anh-ielts.ts`.

---

## 6. Nội dung: giữ / thay / thiếu

| Khối | Nguồn nội dung cho LDP | Tình trạng |
|---|---|---|
| Banner, giới thiệu, hình thức, quy trình | Slider hiện tại, "Khóa học dành cho…", "Lý do nên học", mô tả trong FAQ | Có, cần viết gọn lại cho khối mới |
| Khóa học (25) | `src/data/programs/*` (đã đối chiếu PDF) | Có. **Thiếu ảnh thẻ khóa** và nhãn |
| Số liệu | `ThongKeSoLieu` | Có |
| Đối tác + cảm nhận đối tác | 6 logo + 3 lời có tên thật | Có |
| Cảm nhận học viên | `public/images/feedback/tienganh` (6 ảnh chụp) | Có (dạng ảnh, không có lời) |
| Giáo viên | 6 ảnh `giao_vien_*` | **Thiếu tên, chức danh, mô tả** |
| Tầm nhìn/Sứ mệnh/Giá trị | trang Về chúng tôi | Có |
| FAQ, Tuyển dụng | trang hiện tại | Có |
| Liên hệ (hotline, chi nhánh, Zalo, logo) | **Dùng chung VSTEP** (mục 4.1) | Đã chốt |
| Lịch khai giảng | — | **Không có** (lớp 1-1, lịch linh động) → thay bằng hộp "Vì sao chọn VIETGEN" |
| Blog | `src/data/blog.ts`: 8 bài về Đức (4), CELPIP (2), quốc tịch (1…), học 1-1 | **Đã soạn**; ảnh minh họa tạm dùng ảnh cờ nước/banner |
| Bài test trình độ | ngân hàng câu hỏi VSTEP là tiếng Anh theo khung VSTEP | Xem Q5 |

---

## 7. Bảng chuyển thành phần VSTEP → LDP

| VSTEP (`src/…`) | LDP (`src/…`) | Cách xử lý |
|---|---|---|
| `components/Header.jsx` | `components/layout/SiteHeader.tsx` | Thay bằng bản VSTEP (TSX); menu từ `data/site.ts`; nút CTA dùng `useConsult()` |
| `components/Footer.jsx` | `layout/Footer.tsx` | Thay; 4 cột theo mục 4 |
| `components/FloatingContact.jsx` | mới | Port nguyên; Zalo/Facebook/WhatsApp từ `site.ts` (mục 4.1) |
| `components/LeadPopup.jsx` | `ConsultModal.tsx` (**đã làm**) | Giữ; sửa `no-gutters`→`g-0`, đổi icon sang FA4 |
| `components/QuickSignup.jsx` | mới | Port; gọi `API_URL/api/register` (email giả lập như VSTEP cần đổi sang `MAIL_TO`) |
| `components/TypingTitle`, `ScrollReveal`, `ScrollToTop`, `Breadcrumbs`, `SectionTitle` | mới | Port 1:1 sang TSX (client component) |
| `components/CustomCursor` | mới | **Tùy chọn** (hỏng khả năng tiếp cận khi lỗi; chỉ bật với chuột, tôn trọng reduced-motion — đã có sẵn trong mã) |
| `components/OfferCountdown` | mới | **Port nguyên** (đã chốt dùng chung): bám đáy mọi trang, nút mở popup; có sẵn cơ chế đóng theo phiên |
| `components/Seo.jsx` | `metadata` từng `page.tsx` | Chuyển |
| `pages/*.jsx` | `app/**/page.tsx` | Theo mục 3 |
| `lib/api.js` | `lib/api.ts` | Port (có sẵn logic tương đương trong `ConsultModal`) |
| `styles/*` | `src/styles/vstep/*` | Copy nguyên, giữ thứ tự import |
| `public/assets/{fonts,images}` | `public/assets/…` | Chỉ copy ảnh/icon **được dùng**; bỏ ảnh stock VSTEP không dùng (thư mục ảnh của VSTEP nặng 43 MB, phần lớn là ảnh mẫu của template) |
| Server `/api/test-result` | `server/index.js` | Chỉ thêm nếu giữ bài test |

**Gỡ bỏ sau khi chuyển:** SCSS Constra (`src/styles/*.scss`, `templates/`), Bootstrap 4, react-slick, slick-carousel, FA6, `ShuffleGallery`/`Collapse` cũ nếu không còn dùng.

---

## 8. Kế hoạch triển khai (theo giai đoạn, mỗi giai đoạn merge được độc lập)

| Giai đoạn | Việc | Tiêu chí hoàn thành |
|---|---|---|
| **P0 Chuẩn bị** | Chốt các câu hỏi mục 10; tạo nhánh `redesign/vstep-template`; đọc docs Next trong `node_modules`; chụp ảnh baseline của site hiện tại (Playwright) | Có danh sách trả lời + baseline |
| **P1 Nền tảng** (M) | Copy CSS/font/ảnh dùng được; đổi sang Bootstrap 5; port Header/Footer/TopBar/Floating/Breadcrumbs/ScrollReveal; chỉnh popup | Mọi trang cũ **vẫn render đúng nội dung** với khung mới; build + tsc xanh |
| **P2 Dữ liệu & chương trình** (L) | Mở rộng `Course`, đưa IELTS vào data, tạo `/chuong-trinh-hoc` + 7 trang nhóm + 25 trang chi tiết, thẻ khóa | 25 trang chi tiết có đủ nội dung như PDF; bộ lọc hoạt động; sitemap đúng |
| **P3 Trang chủ & trang còn lại** (L) | Home theo mục 4; About, FAQ, Cảm nhận, Tuyển dụng, Liên hệ, 404; Đội ngũ (nếu có dữ liệu) | So khớp bố cục với VSTEP (screenshot), không còn chữ/ảnh VSTEP |
| **P4 Bài test** (tùy chọn, M–L) | Theo quyết định Q5 | Làm xong, gửi kết quả qua `/api/test-result` |
| **P5 Hoàn thiện** (M) | Rà soát mobile/tablet, a11y, hiệu năng (CSS ~800 KB chưa nén: gzip/đo Lighthouse, cân nhắc PurgeCSS), kiểm tra liên kết, 301 cho URL đổi, dọn mã cũ, cập nhật `README`/`DEPLOY.md` | Lighthouse ≥ ngưỡng thống nhất, Docker build chạy được, không lỗi console |

**Kiểm thử mỗi giai đoạn** (tái dùng bộ Playwright đã có ở phiên làm việc trước): render từng trang desktop + 390px; accordion/tab/slider; popup + gửi mail (dry-run); 0 lỗi console; so sánh ảnh chụp với template VSTEP cho cùng khối; kiểm tra toàn bộ link nội bộ.

---

## 9. Rủi ro và cách giảm

| Rủi ro | Mức | Giảm thiểu |
|---|---|---|
| Đổi CSS toàn site → trang cũ vỡ hàng loạt | Cao | Làm trên nhánh riêng; P1 chỉ đổi khung, giữ nội dung; có baseline ảnh để so |
| Chuyển Bootstrap 4→5 sót class | Trung bình | Quét tự động các class BS4 (`no-gutters`, `ml-`, `mr-`, `text-left`, `data-toggle`…) bằng grep trong CI/test |
| CSS nặng (~800 KB, `rs-spacing.css` 254 KB) | Trung bình | Đo Lighthouse; nén brotli ở Nginx; PurgeCSS ở P5 nếu cần |
| Mang nhầm nội dung *riêng* của VSTEP (tên giảng viên mẫu, đối tác thi VSTEP, bài blog VSTEP, "cam kết đầu ra") | Cao (sai lệch thông tin thật) | Mục 4.1 + 6 là danh sách trắng; P3 có bước quét chuỗi `VSTEP`, tên giảng viên mẫu trong `out/` (hotline `0866` được phép vì đã chốt dùng chung) |
| Nội dung blog có thông tin kỳ thi (LiD, CELPIP, quốc tịch) có thể thay đổi | Trung bình | Bài đã tránh ghi số câu/điểm đậu và có câu nhắc đối chiếu nguồn chính thức; biên tập viên rà lại trước khi đăng |
| Thiếu dữ liệu thật (giáo viên, hotline, ảnh khóa) | Cao | Khối thiếu dữ liệu **ẩn** thay vì điền chữ mẫu; danh sách ở mục 10 |
| 25 trang chi tiết ảnh hưởng SEO nếu URL đổi | Thấp | URL cũ giữ nguyên; trang mới là thêm |
| Next 16 khác kiến thức cũ | Trung bình | D9 |

---

## 10. Câu hỏi cần chủ dự án chốt (kèm đề xuất mặc định)

1. **Dùng ngay 25 trang chi tiết khóa** (mỗi khóa một URL) hay chỉ giữ 7 trang nhóm như hiện tại? *Đề xuất: 25 trang, vì đó là cốt lõi của mẫu VSTEP và tốt cho SEO.*
2. **Ảnh thẻ cho từng khóa**: có ảnh riêng không? *Đề xuất mặc định: dùng ảnh cờ nước (`co_nuoc_*`) + nhãn màu theo nhóm cho tới khi có ảnh.*
3. ~~Liên hệ thật~~ → **Đã chốt: dùng chung VSTEP** (mục 4.1). Còn cần xác nhận email hiển thị.
4. ~~Đội ngũ giáo viên~~ → **Dữ liệu đã có** trong trang Về chúng tôi hiện tại (6 giáo viên: tên, chứng chỉ, tiểu sử). Không làm trang chi tiết giáo viên.
5. **Bài test trình độ**: có làm không? VSTEP chỉ có bài test tiếng Anh theo khung VSTEP, **không có tiếng Đức**. *Đề xuất: bỏ khỏi giai đoạn này (P4 làm sau), nút "Test trình độ" ở banner đổi thành "Tư vấn lộ trình" mở popup.*
6. ~~Blog~~ → **Đã chốt: làm blog** (8 bài đã soạn). Còn lại: trang `thu-vien/tai-lieu-mien-phi` (hiện là trang mẫu có video chết) — *đề xuất giữ URL nhưng ẩn khỏi menu.*
7. ~~Thanh đếm ngược~~ → **Đã chốt: dùng chung** (mục 4.1).
8. **Khối lịch khai giảng**: LDP học 1-1 linh động nên không có. *Đề xuất: thay bằng hộp "Vì sao chọn VIETGEN".*
9. **Khóa IELTS** (có trên web nhưng không có trong PDF): giữ ở menu và danh sách? *Đề xuất: giữ như hiện tại cho tới khi bạn quyết định.*
10. **Con trỏ tùy chỉnh (CustomCursor)**: bật hay không? *Đề xuất: không bật (trang trí, ít giá trị cho trang tư vấn).*
11. **Học phí** hiển thị trên thẻ/chi tiết khóa; 4 khóa chưa có học phí (Nails, LiD, Coaching, CELPIP 8-9+): ẩn dòng hay ghi "Liên hệ"? *Đề xuất: "Liên hệ tư vấn".*

---

## 11. Việc tôi sẽ làm ngay khi bạn duyệt

1. Tạo nhánh, chụp baseline, đọc docs Next (P0).
2. Làm P1 và dừng để bạn xem bản chạy thật khung mới trước khi làm tiếp.
