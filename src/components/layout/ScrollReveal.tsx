"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Cho các khối nội dung hiện dần khi cuộn tới (IntersectionObserver, thay WOW.js).
 * Mỗi khối chỉ hiện một lần; bỏ qua nếu người dùng bật "giảm chuyển động".
 */
const TARGETS = [
  ".sec-title",
  ".sec-title2",
  ".sec-title3",
  ".about-part",
  ".courses-item",
  ".rs-addon-services",
  ".team-item",
  ".testimonial-item",
  ".blog-item",
  ".rs-categories .categories-item",
  ".footer-widget",
];

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = document.querySelectorAll<HTMLElement>(TARGETS.join(","));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("vg-revealed");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -120px 0px" },
    );

    nodes.forEach((node, i) => {
      // Thẻ trong carousel: Swiper giữ slide ngoài khung ở trạng thái ẩn nên sẽ kẹt mờ mãi.
      if (node.closest(".swiper")) return;
      node.classList.add("vg-reveal");
      node.style.setProperty("--vg-reveal-delay", `${(i % 4) * 140}ms`);
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) node.classList.add("vg-revealed");
      else observer.observe(node);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
