"use client";

import { useEffect, useRef, useState } from "react";

export type CounterStat = { value: number; label: string; suffix?: string; icon?: string };

function CountTo({ to, suffix, as: Tag = "h2" }: { to: number; suffix?: string; as?: "h2" | "div" }) {
  const ref = useRef<HTMLHeadingElement & HTMLDivElement>(null);
  const [v, setV] = useState(to); // hiện số cuối ngay từ đầu để không nhảy bố cục / không phụ thuộc JS

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / 1400, 1);
        setV(Math.round((0.5 - Math.cos(p * Math.PI) / 2) * to));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          setV(0);
          run();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <Tag ref={ref} className="rs-count">
      {v.toLocaleString("vi-VN")}
      {suffix && <span className="ldp-stat-plus">{suffix}</span>}
    </Tag>
  );
}

/** Hàng số liệu đếm khi cuộn tới. `bgImages` dành cho kiểu có hình nền từng ô (trang Về chúng tôi). */
export default function Counters({ stats, cols = "col-md-3 col-6", bgImages }: { stats: CounterStat[]; cols?: string; bgImages?: string[] }) {
  return (
    <div className="row couter-area">
      {stats.map((s, i) => (
        <div className={cols + " sm-mb-30"} key={s.label}>
          <div className="counter-item text-center">
            {bgImages?.[i] && (
              <div className="counter-bg">
                <img src={bgImages[i]} alt="" />
              </div>
            )}
            <div className="counter-text">
              <CountTo to={s.value} suffix={s.suffix} />
              <h4 className="title mb-0">{s.label}</h4>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Dải số liệu nổi ngay dưới banner trang chủ. */
export function StatsBand({ stats }: { stats: CounterStat[] }) {
  return (
    <div className="ldp-stats">
      <div className="container">
        <div className="ldp-stats-card">
          {stats.map((s) => (
            <div className="ldp-stat" key={s.label}>
              <span className="ldp-stat-ico">
                <i className={`fa ${s.icon ?? "fa-star"}`} aria-hidden="true" />
              </span>
              <div className="ldp-stat-body">
                <CountTo to={s.value} suffix={s.suffix} as="div" />
                <div className="ldp-stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
