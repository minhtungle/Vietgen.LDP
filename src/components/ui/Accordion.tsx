"use client";

import { useState, type ReactNode } from "react";

export type AccordionItem = { title: ReactNode; body: ReactNode };

/** Accordion theo markup VSTEP (`accordion-box`). Mở một mục thì đóng mục đang mở. */
export default function Accordion({ items, defaultOpen = 0 }: { items: AccordionItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="accordion-box">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div className="card accordion block" key={i}>
            <div className="card-header">
              <h5 className="mb-0">
                <button
                  type="button"
                  className={"btn btn-link acc-btn" + (isOpen ? "" : " collapsed")}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {it.title}
                </button>
              </h5>
            </div>
            <div className={"collapse" + (isOpen ? " show" : "")}>
              <div className="card-body acc-content">{it.body}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
