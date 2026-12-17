"use client";

import { useState, type FormEvent } from "react";
import { COURSES, GROUPS } from "@/data/courses";
import { EMAIL_RE, isPhone, submitRegistration } from "@/lib/register";

type Status = { text: string; ok: boolean } | null;

/** Form liên hệ: gửi qua cùng đường với popup đăng ký (Google Sheet + email về trung tâm). */
export default function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", phone: "", course: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => {
    setV((x) => ({ ...x, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: "" }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const er: Record<string, string> = {};
    if (!v.name.trim()) er.name = "Vui lòng nhập họ và tên";
    if (!v.email.trim()) er.email = "Vui lòng nhập email";
    else if (!EMAIL_RE.test(v.email.trim())) er.email = "Email không hợp lệ";
    if (!v.phone.trim()) er.phone = "Vui lòng nhập số điện thoại";
    else if (!isPhone(v.phone)) er.phone = "Số điện thoại không hợp lệ";
    setErrors(er);
    if (Object.keys(er).length) return;

    setSending(true);
    setStatus(null);
    const r = await submitRegistration({ name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(), course: v.course || undefined, message: v.message.trim() || undefined });
    setSending(false);
    setStatus({ text: r.message, ok: r.ok });
    if (r.ok) setV({ name: "", email: "", phone: "", course: "", message: "" });
  }

  const err = (k: string) => errors[k] && <div className="vg-popup-error" style={{ marginTop: 6 }}>{errors[k]}</div>;

  return (
    <>
      {status && (
        <div id="form-messages" className={status.ok ? "success" : "error"} role="status">
          {status.text}
        </div>
      )}
      <form id="contact-form" className="ldp-contact-form" onSubmit={submit} noValidate>
        <div className="row">
          <div className="col-lg-6 mb-35 col-md-12">
            <input className="from-control" type="text" autoComplete="name" placeholder="Họ và tên" value={v.name} onChange={set("name")} />
            {err("name")}
          </div>
          <div className="col-lg-6 mb-35 col-md-12">
            <input className="from-control" type="email" autoComplete="email" placeholder="Email" value={v.email} onChange={set("email")} />
            {err("email")}
          </div>
          <div className="col-lg-6 mb-35 col-md-12">
            <input className="from-control" type="tel" autoComplete="tel" placeholder="Số điện thoại" value={v.phone} onChange={set("phone")} />
            {err("phone")}
          </div>
          <div className="col-lg-6 mb-35 col-md-12">
            <select className="from-control" value={v.course} onChange={set("course")} aria-label="Khóa học bạn quan tâm">
              <option value="">Khóa học bạn quan tâm (không bắt buộc)</option>
              {GROUPS.map((g) => (
                <optgroup key={g.lang + g.slug} label={g.name}>
                  {COURSES.filter((c) => c.group === g).map((c) => (
                    <option key={c.url} value={c.name}>{c.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="col-lg-12 mb-50">
            <textarea className="from-control" placeholder="Lời nhắn (không bắt buộc)" value={v.message} onChange={set("message")} />
          </div>
        </div>
        <div className="form-group mb-0">
          <input className="btn-send" type="submit" value={sending ? "Đang gửi..." : "Gửi Thông Tin"} disabled={sending} />
        </div>
      </form>
    </>
  );
}
