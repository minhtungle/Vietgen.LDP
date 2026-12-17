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
public/                 ảnh (images/) và tài liệu tải về (tai_lieu/) – phục vụ nguyên trạng ở gốc site
src/app/                các trang (mỗi thư mục = một route) + layout.tsx (metadata, header, footer)
src/components/layout/  TopBar, SiteHeader (menu), Footer, Preloader
src/components/sections/ các khối của trang chủ (thống kê, chương trình học, cảm nhận…)
src/components/ui/      thành phần tương tác: Collapse (accordion), Slider, CounterUp, ShuffleGallery, ConsultTrigger
src/components/ConsultModal.tsx  form "Đăng ký nhận tư vấn" (gửi tới Google Apps Script, xem src/lib/config.ts)
src/styles/             SCSS của theme (style.scss là điểm vào)
```

## Địa chỉ trang

| URL mới | URL cũ |
| --- | --- |
| `/` | `/` |
| `/gioi-thieu/ve-chung-toi` | `/pages/gioi_thieu/ve_chung_toi.html` |
| `/gioi-thieu/cau-hoi-thuong-gap` | `/pages/gioi_thieu/cau_hoi_thuong_gap.html` |
| `/chuong-trinh-hoc/tieng-anh/{giao-tiep,ielts,celpip,quoc-tich}` | `/pages/chuong_trinh_hoc/tieng_anh/*.html` |
| `/chuong-trinh-hoc/tieng-duc/{giao-tiep,chung-chi,quoc-tich}` | `/pages/chuong_trinh_hoc/tieng_duc/*.html` |
| `/cam-nhan-hoc-vien` | `/pages/cam_nhan_hoc_vien/cam_nhan_hoc_vien.html` |
| `/tuyen-dung` | `/pages/tuyen_dung/tuyen_dung.html` |
| `/thu-vien/tai-lieu-mien-phi` | `/pages/thu_vien/tai_lieu_mien_phi.html` |

Các URL cũ được chuyển hướng 301 sang URL mới trong `netlify.toml`.
