export const SITE_URL = "https://www.vietgeneducation.edu.vn";
export const FACEBOOK_URL = "https://www.facebook.com/vietgeneducation";

/**
 * Địa chỉ server API gửi mail đăng ký (server/index.js). Để trống = cùng domain với site
 * (chạy bằng Docker/Express); khi `npm run dev` lấy từ .env.development.
 */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

/** Google Apps Script nhận thông tin đăng ký tư vấn (ghi vào Google Sheet). */
export const CONSULT_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzLOuZrPRwRkgq_tPQjBXI-gt21rTkd78eOvIxkXl-ZmvYyQVl7hJWyQBGdjjRzNOgA/exec";

export const PROGRAM_OPTIONS = [
  "Tiếng Anh - Giao tiếp",
  "Tiếng Anh - IELTS",
  "Tiếng Anh - CELPIP",
  "Tiếng Anh - Ôn thi/Quốc tịch",
  "Tiếng Đức - Giao tiếp",
  "Tiếng Đức - Chứng chỉ",
  "Tiếng Đức - Ôn thi/Quốc tịch",
] as const;
