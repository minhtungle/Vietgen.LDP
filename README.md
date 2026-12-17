# VIETGEN Landing Page

Landing page VIETGEN – Language Education, viết bằng **Next.js (App Router) + React 19 + TypeScript**,
xuất ra site tĩnh (`output: "export"`) để deploy lên Netlify / GitHub Pages.

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:3000 (hot reload)
npm run build    # build site tĩnh vào thư mục out/
npm run start    # chạy server Express: phục vụ out/ + API gửi mail (xem DEPLOY.md)
npm run typecheck
```

Yêu cầu Node.js >= 20.9.

## Cấu trúc

```
public/assets/          font, ảnh nền và ảnh minh họa của template VSTEP
public/images/          ảnh của VIETGEN (giáo viên, đối tác, phản hồi học viên, cờ nước…)
public/tai_lieu/        tài liệu tải về – phục vụ nguyên trạng ở gốc site
src/app/                các trang (mỗi thư mục = một route), layout.tsx, sitemap.ts, robots.ts
src/components/layout/  SiteHeader (menu 3 cấp), Footer, FloatingContact, OfferCountdown, ScrollReveal, ScrollToTop
src/components/blocks/  khối dùng lại ở nhiều trang: CourseCard, TeamCard, Newsletter, Section
src/components/sections/ khối có tương tác riêng của từng trang (CourseExplorer, BlogExplorer, FaqExplorer, AboutTabs, ContactForm…)
src/components/ui/      Tabs, Accordion, SwiperRow, Counters, Gallery, FilterBar, QuickSignup, ConsultTrigger…
src/components/ConsultModal.tsx  popup "Đăng ký nhận tư vấn" (dùng chung submitRegistration trong src/lib/register.ts)
src/data/               nội dung: courses.ts + programs/*.ts (25 khóa), blog.ts, teachers.ts, faq.ts, content.ts, site.ts
src/styles/vstep/       CSS template VSTEP (giữ nguyên thứ tự nạp trong layout.tsx) + ldp.css (phần bổ sung của dự án)
src/styles/consult-popup.scss  giao diện popup đăng ký
```

## Sửa nội dung

- **Khóa học:** sửa `src/data/programs/*.ts` (số buổi, học phí, nội dung, lộ trình). Tên ngắn và slug URL của từng khóa nằm trong `src/data/courses.ts`.
- **Bài viết:** thêm vào mảng `BLOG_POSTS` trong `src/data/blog.ts`.
- **Giáo viên, FAQ, đối tác, việc làm:** `src/data/teachers.ts`, `faq.ts`, `content.ts`.
- **Hotline, email, mạng xã hội, menu, footer:** `src/data/site.ts`.

## Địa chỉ trang

| URL | Nội dung |
| --- | --- |
| `/` | Trang chủ |
| `/gioi-thieu/{ve-chung-toi,doi-ngu-giao-vien,cau-hoi-thuong-gap}` | Giới thiệu |
| `/chuong-trinh-hoc` | Tất cả 25 khóa, có bộ lọc |
| `/chuong-trinh-hoc/{tieng-anh,tieng-duc}/{nhom}` | 7 trang nhóm: giao-tiep, ielts, celpip, quoc-tich (Anh); giao-tiep, chung-chi, quoc-tich (Đức) |
| `/chuong-trinh-hoc/{tieng-anh,tieng-duc}/{nhom}/{khoa}` | 25 trang chi tiết khóa |
| `/tin-tuc`, `/tin-tuc/{slug}` | Tin tức |
| `/cam-nhan-hoc-vien`, `/tuyen-dung`, `/lien-he` | Các trang còn lại |

Các URL của bản HTML tĩnh ban đầu được chuyển hướng 301 sang URL mới trong `netlify.toml`.
Thiết kế và quyết định xem thư mục `docs/`.
