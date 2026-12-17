"use client";

import { Fragment, useEffect, useMemo, useState } from "react";

type Filter = { value: string; label: string };
type Item = { src: string; groups: string[]; title: string };

/**
 * Bộ lọc + lưới ảnh cảm nhận học viên kèm lightbox.
 * Thay cho Shuffle.js (lọc) và Colorbox (phóng to ảnh) của bản cũ.
 */
export default function ShuffleGallery({ filters, items }: { filters: Filter[]; items: Item[] }) {
  const [active, setActive] = useState(filters[0]?.value ?? "all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = useMemo(
    () => items.filter((it) => active === "all" || it.groups.includes(active)),
    [items, active],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % visible.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + visible.length) % visible.length));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightbox, visible.length]);

  const current = lightbox === null ? null : visible[lightbox];

  return (
    <>
      <div className="shuffle-btn-group">
        {filters.map((f, i) => (
          <Fragment key={f.value}>
            {i > 0 && " "}
            <label className={active === f.value ? "active" : undefined} htmlFor={`shuffle-${f.value}`}>
              <input
                type="radio"
                name="shuffle-filter"
                id={`shuffle-${f.value}`}
                value={f.value}
                checked={active === f.value}
                onChange={() => setActive(f.value)}
              />
              {f.label}
            </label>
          </Fragment>
        ))}
      </div>

      <div className="row shuffle-wrapper">
        {visible.map((it, i) => (
          <div className="col-lg-4 col-md-6 shuffle-item" key={it.src}>
            <div className="project-img-container">
              <a
                className="gallery-popup"
                href={it.src}
                aria-label="project-img"
                onClick={(e) => {
                  e.preventDefault();
                  setLightbox(i);
                }}
              >
                <img className="img-fluid feedback-img-preview" src={it.src} alt="project-img" />
                <span className="gallery-icon">
                  <i className="fa fa-plus" />
                </span>
              </a>
              <div className="project-item-info">
                <div className="project-item-info-content">
                  <h3 className="project-item-title">
                    <a
                      href={it.src}
                      onClick={(e) => {
                        e.preventDefault();
                        setLightbox(i);
                      }}
                    >
                      {it.title}
                    </a>
                  </h3>
                  <p className="project-cat"></p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button type="button" className="lightbox-close" aria-label="Đóng" onClick={() => setLightbox(null)}>
            &times;
          </button>
          {visible.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                aria-label="Ảnh trước"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lightbox! - 1 + visible.length) % visible.length);
                }}
              >
                <i className="fas fa-chevron-left" />
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label="Ảnh sau"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lightbox! + 1) % visible.length);
                }}
              >
                <i className="fas fa-chevron-right" />
              </button>
            </>
          )}
          <img src={current.src} alt="project-img" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
