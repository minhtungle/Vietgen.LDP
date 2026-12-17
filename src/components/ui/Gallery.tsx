"use client";

import { useEffect, useState } from "react";

/** Lưới ảnh bấm để xem phóng to (Esc hoặc bấm nền để đóng). */
export default function Gallery({ images, large = false }: { images: { src: string; alt: string }[]; large?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className={"ldp-gallery" + (large ? " ldp-gallery-lg" : "")}>
        {images.map((im) => (
          <a
            key={im.src}
            href={im.src}
            onClick={(e) => {
              e.preventDefault();
              setOpen(im.src);
            }}
          >
            <img src={im.src} alt={im.alt} loading="lazy" />
          </a>
        ))}
      </div>
      {open && (
        <div className="ldp-lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button type="button" aria-label="Đóng" onClick={() => setOpen(null)}>
            &times;
          </button>
          <img src={open} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
