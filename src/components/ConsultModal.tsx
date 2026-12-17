"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { COURSES, GROUPS } from "@/data/courses";
import { EMAIL_RE, isPhone, submitRegistration } from "@/lib/register";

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


type Values = { hoTen: string; soDienThoai: string; email: string; chuongTrinhHoc: string };
type Errors = Partial<Record<keyof Values, string>>;
const EMPTY: Values = { hoTen: "", soDienThoai: "", email: "", chuongTrinhHoc: "" };

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.hoTen.trim()) errors.hoTen = "Vui lòng nhập họ và tên";
  if (!v.soDienThoai.trim()) errors.soDienThoai = "Vui lòng nhập số điện thoại";
  else if (!isPhone(v.soDienThoai)) errors.soDienThoai = "Số điện thoại không hợp lệ";
  if (!v.email.trim()) errors.email = "Vui lòng nhập email";
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = "Email không hợp lệ";
  if (!v.chuongTrinhHoc) errors.chuongTrinhHoc = "Vui lòng chọn chương trình quan tâm";
  return errors;
}

/** Popup "Đăng ký nhận tư vấn": cột trái giới thiệu, cột phải là form. */
export type ConsultPrefill = { course?: string; phone?: string };

export default function ConsultModal({ open, onClose, prefill }: { open: boolean; onClose: () => void; prefill?: ConsultPrefill }) {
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

  // Mở từ nút "Đăng ký khóa này" / ô nhập số điện thoại nhanh thì điền sẵn thông tin.
  useEffect(() => {
    if (!open || !prefill) return;
    const course = COURSES.find((c) => c.name === prefill.course);
    if (course) setLang(course.group.lang === "tieng-duc" ? "duc" : "anh");
    setValues((v) => ({ ...v, chuongTrinhHoc: course?.name ?? v.chuongTrinhHoc, soDienThoai: prefill.phone ?? v.soDienThoai }));
  }, [open, prefill]);

  if (!open) return null;

  const current = LANGS.find((l) => l.key === lang)!;
  const groups = GROUPS.filter((g) => g.langName === current.prefix);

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
    // Ghi Google Sheet, rồi server gửi mail về trung tâm và mail xác nhận cho khách.
    const result = await submitRegistration({
      name: values.hoTen.trim(),
      phone: values.soDienThoai.trim(),
      email: values.email.trim(),
      course: values.chuongTrinhHoc,
    });
    setSending(false);
    setFeedback({ text: result.message, error: !result.ok });
    if (result.ok) {
      setValues(EMPTY);
      closeTimer.current = setTimeout(() => {
        setFeedback(null);
        onClose();
      }, 2500);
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
                  {groups.map((g) => (
                    <optgroup key={g.lang + g.slug} label={g.name}>
                      {COURSES.filter((c) => c.group === g).map((c) => (
                        <option key={c.url} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </optgroup>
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
