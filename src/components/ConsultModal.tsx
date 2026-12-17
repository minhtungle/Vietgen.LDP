"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { API_URL, CONSULT_ENDPOINT, PROGRAM_OPTIONS } from "@/lib/config";

type Lang = "anh" | "duc";

const LANGS: { key: Lang; label: string; prefix: string; image: string }[] = [
  { key: "anh", label: "Tiếng Anh", prefix: "Tiếng Anh", image: "/images/co_nuoc_anh.jpg" },
  { key: "duc", label: "Tiếng Đức", prefix: "Tiếng Đức", image: "/images/co_nuoc_duc.jpg" },
];

const STATS = [
  ["1 kèm 1", "Giáo viên – học viên"],
  ["24/7", "Lịch học linh động"],
  ["100%", "Học trực tuyến"],
  ["Miễn phí", "Tư vấn lộ trình"],
];

/** Máy chủ mail có thể mất cả phút mới gửi xong, nên chờ đủ lâu trước khi báo lỗi. */
const API_TIMEOUT_MS = 180_000;
const SEND_ERROR = "Không gửi được thông tin. Vui lòng kiểm tra kết nối và thử lại.";

const PHONE_RE = /^(\+?84|0)\d{8,10}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Values = { hoTen: string; soDienThoai: string; email: string; chuongTrinhHoc: string };
type Errors = Partial<Record<keyof Values, string>>;
const EMPTY: Values = { hoTen: "", soDienThoai: "", email: "", chuongTrinhHoc: "" };

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.hoTen.trim()) errors.hoTen = "Vui lòng nhập họ và tên";
  if (!v.soDienThoai.trim()) errors.soDienThoai = "Vui lòng nhập số điện thoại";
  else if (!PHONE_RE.test(v.soDienThoai.replace(/[\s.\-()]/g, ""))) errors.soDienThoai = "Số điện thoại không hợp lệ";
  if (!v.email.trim()) errors.email = "Vui lòng nhập email";
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = "Email không hợp lệ";
  if (!v.chuongTrinhHoc) errors.chuongTrinhHoc = "Vui lòng chọn chương trình quan tâm";
  return errors;
}

/** Popup "Đăng ký nhận tư vấn": cột trái giới thiệu, cột phải là form. */
export default function ConsultModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [lang, setLang] = useState<Lang>("anh");
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Esc để đóng, khoá cuộn nền và đưa con trỏ vào ô đầu tiên khi đang mở.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    firstField.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  if (!open) return null;

  const current = LANGS.find((l) => l.key === lang)!;
  const options = PROGRAM_OPTIONS.filter((p) => p.startsWith(current.prefix));

  const set = (key: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const pickLang = (next: Lang) => {
    setLang(next);
    setValues((v) => ({ ...v, chuongTrinhHoc: "" }));
    setErrors((er) => ({ ...er, chuongTrinhHoc: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSending(true);
    setFeedback({ text: "Đang gửi thông tin...", error: false });
    const info = {
      hoTen: values.hoTen.trim(),
      soDienThoai: values.soDienThoai.trim(),
      email: values.email.trim(),
      chuongTrinhHoc: values.chuongTrinhHoc,
    };

    // Ghi thêm vào Google Sheet như trước. Apps Script không trả CORS nên dùng no-cors và không chờ kết quả.
    fetch(CONSULT_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ thoiGian: new Date().toLocaleString("vi-VN"), ...info, noiDung: "" }),
    }).catch((err) => console.error("Ghi Google Sheet thất bại", err));

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
    try {
      // Server gửi email về hộp thư tuyển sinh và email xác nhận cho khách.
      const res = await fetch(`${API_URL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: info.hoTen,
          phone: info.soDienThoai,
          email: info.email,
          course: info.chuongTrinhHoc,
        }),
        signal: controller.signal,
      });
      const data: { message?: string } = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ text: data.message || SEND_ERROR, error: true });
        return;
      }
      setFeedback({ text: data.message || "Cảm ơn bạn! VIETGEN sẽ liên hệ tư vấn trong thời gian sớm nhất.", error: false });
      setValues(EMPTY);
      closeTimer.current = setTimeout(() => {
        setFeedback(null);
        onClose();
      }, 2500);
    } catch (err) {
      console.error("Gửi đăng ký tư vấn thất bại", err);
      setFeedback({ text: SEND_ERROR, error: true });
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  }

  const field = (key: keyof Values) => (errors[key] ? " is-invalid" : "");

  return (
    <div
      className="vg-popup-overlay vg-popup-active"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="vg-popup-box" role="dialog" aria-modal="true" aria-label="Đăng ký nhận tư vấn">
        <button type="button" className="vg-popup-close" aria-label="Đóng" onClick={onClose}>
          &times;
        </button>

        <div className="row g-0">
          <div className="col-lg-6 vg-popup-left">
            <div className="vg-popup-badge">
              <i className="fa fa-gift" /> ƯU ĐÃI KHAI GIẢNG
            </div>
            <h3 className="vg-popup-title">
              HỌC 1 KÈM 1
              <br />
              TIẾN BỘ NHANH, ĐÚNG LỘ TRÌNH
            </h3>
            <div className="vg-popup-subtitle">TIẾNG ANH &amp; TIẾNG ĐỨC TRỰC TUYẾN</div>
            <ul className="vg-popup-tags">
              <li>
                <i className="fa fa-graduation-cap" /> Giao tiếp, luyện thi chứng chỉ
              </li>
              <li>
                <i className="fa fa-id-card-o" /> Ôn thi quốc tịch, định cư
              </li>
            </ul>
            <div className="vg-popup-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={current.image} alt={`Học ${current.label} cùng VIETGEN`} />
            </div>
            <div className="vg-popup-stats">
              {STATS.map(([value, label]) => (
                <div className="vg-popup-stat" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6 vg-popup-right">
            <h4 className="vg-popup-form-title">Đăng Ký Nhận Tư Vấn Miễn Phí</h4>

            <div className="vg-popup-lang-tabs" role="tablist">
              {LANGS.map((l) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === l.key}
                  key={l.key}
                  className={"vg-lang-tab" + (lang === l.key ? " active" : "")}
                  onClick={() => pickLang(l.key)}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <form className="vg-popup-form" onSubmit={onSubmit} noValidate>
              <div className="vg-popup-field">
                <input
                  ref={firstField}
                  type="text"
                  autoComplete="name"
                  className={field("hoTen")}
                  placeholder="Họ và tên"
                  value={values.hoTen}
                  onChange={set("hoTen")}
                />
                {errors.hoTen && <div className="vg-popup-error">{errors.hoTen}</div>}
              </div>
              <div className="vg-popup-field">
                <input
                  type="tel"
                  autoComplete="tel"
                  className={field("soDienThoai")}
                  placeholder="Số điện thoại"
                  value={values.soDienThoai}
                  onChange={set("soDienThoai")}
                />
                {errors.soDienThoai && <div className="vg-popup-error">{errors.soDienThoai}</div>}
              </div>
              <div className="vg-popup-field">
                <input
                  type="email"
                  autoComplete="email"
                  className={field("email")}
                  placeholder="Email"
                  value={values.email}
                  onChange={set("email")}
                />
                {errors.email && <div className="vg-popup-error">{errors.email}</div>}
              </div>
              <div className="vg-popup-field">
                <select className={field("chuongTrinhHoc")} value={values.chuongTrinhHoc} onChange={set("chuongTrinhHoc")}>
                  <option value="">Chương trình bạn quan tâm</option>
                  {options.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                {errors.chuongTrinhHoc && <div className="vg-popup-error">{errors.chuongTrinhHoc}</div>}
              </div>
              <button type="submit" className="vg-popup-submit" disabled={sending}>
                {sending ? "ĐANG GỬI..." : "NHẬN TƯ VẤN NGAY"}
              </button>
            </form>

            {feedback && (
              <div className={"vg-popup-message " + (feedback.error ? "vg-popup-message-error" : "vg-popup-message-ok")} role="status">
                {feedback.text}
              </div>
            )}

            <div className="vg-popup-note">
              <i className="fa fa-shield" /> Thông tin của bạn được bảo mật tuyệt đối
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
