"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Nút quay lại đầu trang; cuộn về đầu mỗi khi đổi trang. */
export default function ScrollToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      id="scrollUp"
      className={visible ? "vg-scroll-visible" : ""}
      aria-label="Lên đầu trang"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <i className="fa fa-angle-up" />
    </button>
  );
}
