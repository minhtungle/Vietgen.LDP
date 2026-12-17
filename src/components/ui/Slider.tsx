"use client";

import { Children, cloneElement, isValidElement, useCallback, useEffect, useRef, type CSSProperties, type ReactElement, type ReactNode } from "react";
import SlickSlider, { type Settings } from "react-slick";

type Variant = "banner" | "page" | "testimonial" | "team";

function Arrow({ dir, className, onClick }: { dir: "left" | "right"; className?: string; onClick?: () => void }) {
  return (
    <button type="button" className={`carousel-control ${dir} ${className ?? ""}`} aria-label="carousel-control" onClick={onClick}>
      <i className={`fas fa-chevron-${dir}`} />
    </button>
  );
}

/**
 * react-slick ép `style={{ width: "100%", display: "inline-block" }}` lên từng slide
 * (đồng thời làm mất style inline gốc như `background-image`), còn jQuery Slick thì không.
 * Component này bỏ style do react-slick thêm và giữ nguyên style của slide gốc.
 */
function Slide({ child, style: _ignored, ...rest }: { child: ReactElement<{ style?: CSSProperties }>; style?: CSSProperties }) {
  return cloneElement(child, { ...rest, style: child.props.style });
}

const arrows = {
  prevArrow: <Arrow dir="left" />,
  nextArrow: <Arrow dir="right" />,
};

const SETTINGS: Record<Variant, Settings> = {
  banner: { slidesToShow: 1, slidesToScroll: 1, autoplay: true, dots: true, speed: 800, arrows: true, ...arrows },
  page: { fade: true, slidesToShow: 1, slidesToScroll: 1, autoplay: true, dots: false, speed: 800, arrows: true, ...arrows },
  testimonial: { slidesToShow: 1, slidesToScroll: 1, dots: true, speed: 600, arrows: false },
  team: {
    dots: false,
    infinite: false,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 2,
    arrows: true,
    ...arrows,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 3, slidesToScroll: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 2 } },
      { breakpoint: 481, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  },
};

/**
 * Carousel dựa trên react-slick (cùng DOM/CSS với jQuery Slick cũ).
 * Với `variant="banner"` có thêm hiệu ứng animate.css theo `data-animation-in`
 * (thay cho plugin slick-animation).
 */
export default function Slider({
  variant,
  className,
  id,
  children,
}: {
  variant: Variant;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const animated = variant === "banner";

  // `index = -1` để xóa hiệu ứng của mọi slide (trước khi chuyển slide).
  const animateSlide = useCallback(
    (index: number) => {
      const root = wrapRef.current;
      if (!root || !animated) return;
      root.querySelectorAll<HTMLElement>(".slick-slide").forEach((slide) => {
        const i = Number(slide.dataset.index);
        const active = ((i % count) + count) % count === index;
        slide.querySelectorAll<HTMLElement>("[data-animation-in]").forEach((el) => {
          const name = el.dataset.animationIn!;
          el.classList.remove("animated", name);
          el.style.opacity = active ? "1" : "0";
          el.style.animationDuration = "";
          if (active) {
            void el.offsetWidth; // khởi động lại animation
            if (el.dataset.durationIn) el.style.animationDuration = `${el.dataset.durationIn}s`;
            el.classList.add("animated", name);
          }
        });
      });
    },
    [animated, count],
  );

  useEffect(() => animateSlide(0), [animateSlide]);

  const settings: Settings = {
    ...SETTINGS[variant],
    beforeChange: () => animateSlide(-1),
    afterChange: (current) => animateSlide(current),
  };

  return (
    <div ref={wrapRef}>
      <SlickSlider {...settings} className={className} {...(id ? { id } : {})}>
        {Children.map(children, (child) => (isValidElement(child) ? <Slide child={child as ReactElement<{ style?: CSSProperties }>} /> : child))}
      </SlickSlider>
    </div>
  );
}
