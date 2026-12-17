"use client";

import { useState, type ReactNode } from "react";

export type TabItem = { id: string; label: ReactNode; icon?: string; content: ReactNode };

/**
 * Tab theo markup VSTEP. `variant="history"` là kiểu tab có icon ở trang Về chúng tôi
 * (danh sách tab và nội dung nằm ở hai cột khác nhau nên cho phép tách chỗ đặt).
 */
export default function Tabs({
  tabs,
  navClassName = "nav nav-tabs intro-tabs tabs-box",
  itemClassName = "nav-item tab-btns",
  contentClassName = "tab-content tabs-content",
  nav = true,
  content = true,
  activeId,
  onChange,
}: {
  tabs: TabItem[];
  navClassName?: string;
  itemClassName?: string;
  contentClassName?: string;
  nav?: boolean;
  content?: boolean;
  activeId?: string;
  onChange?: (id: string) => void;
}) {
  const [inner, setInner] = useState(tabs[0]?.id);
  const active = activeId ?? inner;
  const pick = (id: string) => {
    setInner(id);
    onChange?.(id);
  };
  return (
    <>
      {nav && (
        <ul className={navClassName} role="tablist">
          {tabs.map((t, i) => (
            <li key={t.id} className={itemClassName + (i === tabs.length - 1 && navClassName.includes("histort") ? " last-item" : "")}>
              <button
                type="button"
                role="tab"
                aria-selected={active === t.id}
                className={"nav-link tab-btn" + (active === t.id ? " active" : "")}
                onClick={() => pick(t.id)}
              >
                {t.icon && (
                  <span className="icon-part">
                    <i className={t.icon} />
                  </span>
                )}
                {t.label}
              </button>
            </li>
          ))}
        </ul>
      )}
      {content && (
        <div className={contentClassName}>
          {tabs.map((t) => (
            <div key={t.id} role="tabpanel" className={"tab-pane tab fade" + (active === t.id ? " show active" : "")} id={t.id}>
              {t.content}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
