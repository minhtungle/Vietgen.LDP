"use client";

import { useEffect, useState } from "react";
import { useConsult } from "@/components/ConsultProvider";

/**
 * Thanh đếm ngược ưu đãi 12 giờ, bám đáy màn hình ở mọi trang.
 *
 * Mỗi khách có mốc riêng lưu ở localStorage nên tải lại/chuyển trang không bị reset
 * về 12:00:00; hết giờ thì mở chu kỳ mới. Khách đóng thanh thì không hiện lại trong
 * phiên đó (sessionStorage).
 */
const STORAGE_KEY = "vg-offer-deadline";
const DISMISS_KEY = "vg-offer-dismissed";
const WINDOW_MS = 12 * 60 * 60 * 1000;

function getDeadline(): number {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (saved && saved > Date.now()) return saved;
  } catch {
    // localStorage bị chặn (chế độ riêng tư): vẫn chạy, chỉ là mốc tính lại mỗi lần tải trang.
  }
  const next = Date.now() + WINDOW_MS;
  try {
    localStorage.setItem(STORAGE_KEY, String(next));
  } catch {}
  return next;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function OfferCountdown() {
  const { show } = useConsult();
  const [deadline, setDeadline] = useState<number | null>(null);
  const [left, setLeft] = useState(WINDOW_MS);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {}
    setDeadline(getDeadline());
    setHidden(false);
  }, []);

  useEffect(() => {
    if (!deadline) return;
    const tick = () => {
      const remain = deadline - Date.now();
      if (remain <= 0) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
        setDeadline(getDeadline());
        return;
      }
      setLeft(remain);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  const dismiss = () => {
    setHidden(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  if (hidden || !deadline) return null;

  const totalSec = Math.floor(left / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return (
    <div className="vg-offer-bar" role="region" aria-label="Ưu đãi có hạn">
      <div className="vg-offer-inner">
        <div className="vg-offer-text">
          <span className="vg-offer-headline">Nhận ưu đãi khai giảng ngay hôm nay</span>
        </div>
        <div className="vg-offer-clock" aria-label={`Còn ${hours} giờ ${minutes} phút`}>
          <span className="vg-offer-unit">
            <strong>{pad(hours)}</strong>
            <small>Giờ</small>
          </span>
          <i>:</i>
          <span className="vg-offer-unit">
            <strong>{pad(minutes)}</strong>
            <small>Phút</small>
          </span>
          <i>:</i>
          <span className="vg-offer-unit">
            <strong>{pad(seconds)}</strong>
            <small>Giây</small>
          </span>
        </div>
        <button type="button" className="vg-offer-cta" onClick={() => show()}>
          Nhận Ưu Đãi
        </button>
        <button type="button" className="vg-offer-close" onClick={dismiss} aria-label="Đóng thông báo ưu đãi">
          &times;
        </button>
      </div>
    </div>
  );
}
