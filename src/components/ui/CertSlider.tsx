"use client";

import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/effect-fade";

export type CertSlide = { src: string; alt: string };

/** Slide mờ dần tự chuyển cho ảnh chứng chỉ (khung cố định, ảnh ngang hay dọc đều vừa khung). */
export default function CertSlider({ slides, delay = 4000 }: { slides: CertSlide[]; delay?: number }) {
  return (
    <Swiper
      className="ldp-cert-slider"
      modules={[Autoplay, EffectFade, Pagination]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      rewind
      speed={800}
      autoplay={{ delay, disableOnInteraction: false, pauseOnMouseEnter: true }}
      pagination={slides.length > 1 ? { clickable: true } : false}
    >
      {slides.map((s) => (
        <SwiperSlide key={s.src}>
          <img src={s.src} alt={s.alt} loading="lazy" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
