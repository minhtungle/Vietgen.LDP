import { API_URL, CONSULT_ENDPOINT } from "@/lib/config";

/** Máy chủ mail có thể mất cả phút mới gửi xong, nên chờ đủ lâu trước khi báo lỗi. */
const API_TIMEOUT_MS = 180_000;
export const SEND_ERROR = "Không gửi được thông tin. Vui lòng kiểm tra kết nối và thử lại.";

export const PHONE_RE = /^(\+?84|0)\d{8,10}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isPhone = (v: string) => PHONE_RE.test(v.replace(/[\s.\-()]/g, ""));

export type Registration = { name: string; phone: string; email: string; course?: string; message?: string };
export type RegisterResult = { ok: boolean; message: string };

/**
 * Gửi thông tin đăng ký: ghi Google Sheet (không chờ kết quả) và gọi /api/register để
 * server gửi mail về trung tâm và mail xác nhận cho khách. Dùng chung cho popup và form liên hệ.
 */
export async function submitRegistration(info: Registration): Promise<RegisterResult> {
  fetch(CONSULT_ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      thoiGian: new Date().toLocaleString("vi-VN"),
      hoTen: info.name,
      soDienThoai: info.phone,
      email: info.email,
      chuongTrinhHoc: info.course ?? "",
      noiDung: info.message ?? "",
    }),
  }).catch((err) => console.error("Ghi Google Sheet thất bại", err));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
  try {
    const res = await fetch(`${API_URL}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(info),
      signal: controller.signal,
    });
    const data: { message?: string } = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, message: data.message || SEND_ERROR };
    return { ok: true, message: data.message || "Cảm ơn bạn! VIETGEN sẽ liên hệ tư vấn trong thời gian sớm nhất." };
  } catch (err) {
    console.error("Gửi đăng ký thất bại", err);
    return { ok: false, message: SEND_ERROR };
  } finally {
    clearTimeout(timer);
  }
}
