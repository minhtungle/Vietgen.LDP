# Bản mô phỏng toàn bộ các trang

HTML tĩnh dựng theo [docs/thiet-ke-tung-trang.md](../docs/thiet-ke-tung-trang.md): CSS/tên class của template VSTEP + nội dung thật của LDP
(25 khóa từ `src/data/programs`, 8 bài từ `src/data/blog.ts`, giáo viên/FAQ/lịch sử lấy từ trang hiện tại).
Đây **không phải** code của dự án Next.js, chỉ để xem trước giao diện; không ảnh hưởng `npm run build`.

```bash
node mockup/build.mjs                 # sinh lại mockup/site/ (cần Node 24, và dự án VSTEP)
open mockup/site/all-pages.html       # danh sách 50 trang; hoặc mở mockup/site/index.html
VSTEP_DIR=/đường/dẫn/VSTEP node mockup/build.mjs   # nếu dự án VSTEP không ở ~/Documents/GiapTex/...
```

- Nút **📐 Mô phỏng** (góc trái dưới) → danh sách trang + bật nhãn tên từng khối thiết kế.
- Có chạy: menu (cả mobile), popup (tự mở 2,5 giây ở trang chủ), đếm ngược 12 giờ, tab, accordion, lọc khóa/bài/FAQ, slider, đếm số, lightbox.
- Không gửi dữ liệu thật: mọi biểu mẫu chỉ hiện thông báo mô phỏng.
- Khung nét đứt cam = chưa có dữ liệu thật (nội dung 4 khóa IELTS, mô tả công việc tuyển dụng).
- `mockup/site/` do script sinh ra (~29 MB, gồm bản sao CSS/ảnh VSTEP): không nên commit.
