# Triển khai & form đăng ký tư vấn

Site là bản build tĩnh của Next.js (`out/`). Form "Đăng ký nhận tư vấn" cần một server nhỏ
(`server/`, Express + nodemailer) để gửi email:

- Thông tin khách → hộp thư tuyển sinh `tuyensinh@vietgeneducation.edu.vn` (đặt `Reply-To` là email khách).
- Email xác nhận → chính khách vừa đăng ký (gửi sau mail nội bộ; hỏng thì chỉ ghi log).
- Server chỉ trả lời "thành công" cho khách sau khi cả hai mail đã xong nên mất khoảng 1 phút.
- Đồng thời form vẫn ghi vào Google Sheet qua Apps Script như trước (`CONSULT_ENDPOINT` trong `src/lib/config.ts`).

> Không dán mật khẩu vào prompt/chat. Gõ trực tiếp vào `.env` trên máy chủ.

## Chạy bằng Docker (khuyên dùng, giống dự án VSTEP)

```bash
cp .env.example .env
chmod 600 .env          # rồi điền SMTP_PASS
docker compose up -d --build
```

Mặc định site chạy ở `127.0.0.1:8000` (đổi bằng `WEB_PORT`). Server vừa phục vụ trang tĩnh vừa
nhận `/api/register` nên cùng một domain, không cần cấu hình thêm. Trỏ reverse proxy
(Nginx/Caddy) vào `127.0.0.1:8000` kèm HTTPS. Container chỉ bind localhost, không mở thẳng ra Internet.

## Cấu hình `.env`

| Biến | Ý nghĩa |
|---|---|
| `SMTP_HOST` | **Bắt buộc** `mail.vietgeneducation.edu.vn` (không dùng `mail.inet.vn`, sẽ bị `535 authentication failed`) |
| `SMTP_PORT` | `465` (SSL) |
| `SMTP_USER` / `SMTP_PASS` | Hộp thư dùng để đăng nhập gửi mail |
| `SMTP_FROM` | Địa chỉ người gửi hiển thị (nên trùng `SMTP_USER`, máy chủ mail có thể từ chối địa chỉ khác) |
| `MAIL_TO` | Hộp thư nhận đăng ký, mặc định `tuyensinh@vietgeneducation.edu.vn` |
| `CORS_ORIGINS` | Chỉ cần khi site tĩnh ở domain khác API (xem bên dưới) |
| `MAIL_DRY_RUN=1` | Không gửi thật, chỉ in nội dung mail ra log (để thử) |

## Kiểm tra sau khi chạy

```bash
docker compose ps
curl -s http://127.0.0.1:8000/api/health        # {"ok":true}

# Thử gửi mail thật (gửi tới MAIL_TO và tới email trong lệnh, mất khoảng 1 phút)
curl -s -m 280 -X POST http://127.0.0.1:8000/api/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test Deploy","phone":"0900000000","email":"EMAIL_CUA_BAN@example.com","course":"Tiếng Anh - Giao tiếp"}'
```

## Chạy ở máy dev

```bash
npm run server:install      # cài express + nodemailer cho server/ (một lần)
MAIL_DRY_RUN=1 npm run server   # API ở cổng 3101, chỉ in mail ra log
npm run dev                 # Next ở cổng 3000, gọi API qua NEXT_PUBLIC_API_URL (.env.development)
```

Bỏ `MAIL_DRY_RUN=1` (và điền `.env`) để gửi mail thật. Muốn xem bản build: `npm run build && npm start`.

## Nếu vẫn deploy site tĩnh lên GitHub Pages / Netlify

Hai nơi này không chạy được server Node, nên API phải chạy ở nơi khác (VPS dùng Docker như trên):

1. Đặt biến **Actions variable** `API_URL` (GitHub: Settings → Secrets and variables → Actions → Variables)
   hoặc biến môi trường `NEXT_PUBLIC_API_URL` trên Netlify = địa chỉ server API, ví dụ `https://api.vietgeneducation.edu.vn`.
2. Trên server API đặt `CORS_ORIGINS` = origin của site, ví dụ `https://www.vietgeneducation.edu.vn`.

Nếu không làm vậy, bấm "Nhận tư vấn ngay" sẽ báo lỗi (dữ liệu vẫn được ghi vào Google Sheet).

## Xử lý sự cố

- **Form báo lỗi 500** = gửi mail thất bại. Xem log: `docker compose logs --tail 50`.
- **`535 authentication failed`** → sai `SMTP_HOST` hoặc sai mật khẩu.
- **Chờ khoảng 30 giây mới xong là bình thường**: máy chủ mail cố tình trì hoãn lời chào để
  chống spam. Timeout trong code để 90s (client chờ tối đa 180s), đừng giảm.
- **VPS chặn cổng ra 465** → mở firewall egress tới `mail.vietgeneducation.edu.vn:465`.
