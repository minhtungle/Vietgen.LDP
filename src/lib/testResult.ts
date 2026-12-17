import { API_URL, CONSULT_ENDPOINT } from "@/lib/config";
import { SEND_ERROR } from "@/lib/register";

export type TestResultPayload = {
  name: string;
  phone: string;
  email: string;
  course?: string;
  /** "Tiếng Anh" | "Tiếng Đức" */
  language: string;
  score: string;
  percent: string;
  level: string;
  summary: string;
};

/**
 * Gửi kết quả bài test: ghi Google Sheet (không chờ kết quả) và gọi /api/test-result để server
 * gửi mail kết quả cho học viên và mail thông tin lead cho trung tâm.
 */
export async function submitTestResult(info: TestResultPayload): Promise<{ ok: boolean; message: string }> {
  fetch(CONSULT_ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      thoiGian: new Date().toLocaleString("vi-VN"),
      hoTen: info.name,
      soDienThoai: info.phone,
      email: info.email,
      chuongTrinhHoc: info.course || `Test trình độ ${info.language}`,
      noiDung: `[Test trình độ ${info.language}] ${info.score} (${info.percent}) - ${info.level}`,
    }),
  }).catch((err) => console.error("Ghi Google Sheet thất bại", err));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 180_000);
  try {
    const res = await fetch(`${API_URL}/api/test-result`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(info),
      signal: controller.signal,
    });
    const data: { message?: string } = await res.json().catch(() => ({}));
    return { ok: res.ok, message: data.message || (res.ok ? "Đã gửi kết quả vào email của bạn." : SEND_ERROR) };
  } catch (err) {
    console.error("Gửi kết quả test thất bại", err);
    return { ok: false, message: SEND_ERROR };
  } finally {
    clearTimeout(timer);
  }
}
