"use client";

import { useState, type FormEvent } from "react";
import { useConsult } from "@/components/ConsultProvider";
import { isPhone } from "@/lib/register";

/**
 * Ô nhập số điện thoại nhanh. Chỉ có số điện thoại thì chưa đủ để gửi (server cần họ tên và
 * email), nên sau khi kiểm tra hợp lệ sẽ mở popup đăng ký với số đã điền sẵn.
 */
export default function QuickSignup() {
  const { show } = useConsult();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!isPhone(phone)) {
      setError("Vui lòng nhập số điện thoại hợp lệ.");
      return;
    }
    setError("");
    show({ phone: phone.trim() });
    setPhone("");
  };

  return (
    <>
      <form className="newsletter-form" onSubmit={submit} noValidate>
        <input type="tel" autoComplete="tel" placeholder="Nhập số điện thoại của bạn" value={phone} onChange={(e) => setPhone(e.target.value)} aria-label="Số điện thoại" />
        <button type="submit">Đăng Ký</button>
      </form>
      {error && (
        <div className="vg-quick-msg vg-quick-msg-err" role="alert" style={{ color: "#ffd2d2", marginTop: 8 }}>
          {error}
        </div>
      )}
    </>
  );
}
