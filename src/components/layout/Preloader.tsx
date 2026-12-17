"use client";

import { useEffect, useState } from "react";

/** Màn hình chờ, mờ dần khi trang tải xong (thay cho `.preloader` fadeOut của jQuery). */
export default function Preloader() {
  const [state, setState] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    const hide = () => {
      setState("fade");
      setTimeout(() => setState("gone"), 700);
    };
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });
    return () => window.removeEventListener("load", hide);
  }, []);

  if (state === "gone") return null;
  return (
    <div className="preloader" style={{ opacity: state === "fade" ? 0 : 1, transition: "opacity 700ms" }}>
      <img src="/images/preloader.gif" alt="preloader" />
    </div>
  );
}
