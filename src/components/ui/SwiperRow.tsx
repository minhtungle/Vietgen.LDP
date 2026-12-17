"use client";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { ReactNode } from "react";

/** Hàng trượt (Swiper 11) dùng chung: số thẻ hiển thị theo bề rộng màn hình. */
export default function SwiperRow({
  slides,
  perView,
  autoplayMs = 5000,
  pagination = false,
  loop = true,
  className,
}: {
  slides: ReactNode[];
  /** Số slide theo breakpoint (px): vd. { 0: 1, 576: 2, 992: 4 }. */
  perView: Record<number, number>;
  autoplayMs?: number;
  pagination?: boolean;
  loop?: boolean;
  className?: string;
}) {
  const breakpoints = Object.fromEntries(Object.entries(perView).map(([w, n]) => [w, { slidesPerView: n }]));
  // Swiper chỉ lặp được khi đủ slide; nếu không sẽ cảnh báo và hỏng bố cục.
  const maxView = Math.max(...Object.values(perView));
  return (
    <Swiper
      className={className}
      modules={[Autoplay, Pagination]}
      loop={loop && slides.length > maxView}
      spaceBetween={30}
      autoplay={autoplayMs ? { delay: autoplayMs, disableOnInteraction: false } : false}
      pagination={pagination ? { clickable: true } : false}
      breakpoints={breakpoints}
      style={pagination ? { paddingBottom: 40 } : undefined}
    >
      {slides.map((s, i) => (
        <SwiperSlide key={i}>{s}</SwiperSlide>
      ))}
    </Swiper>
  );
}
