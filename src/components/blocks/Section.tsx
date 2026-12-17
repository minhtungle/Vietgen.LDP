import type { ReactNode } from "react";

/** Tiêu đề khối: nhãn nhỏ + tiêu đề lớn. */
export function SecTitle({ sub, title, className = "" }: { sub?: string; title: ReactNode; className?: string }) {
  return (
    <div className={`sec-title ${className}`}>
      {sub && <div className="sub-title primary">{sub}</div>}
      <h2 className="title mb-0">{title}</h2>
    </div>
  );
}

/** Hàng tiêu đề bên trái + nút bên phải. */
export function HeadRow({ sub, title, action }: { sub?: string; title: ReactNode; action?: ReactNode }) {
  return (
    <div className="row y-middle mb-50 md-mb-30">
      <div className="col-md-6 sm-mb-30">
        <SecTitle sub={sub} title={title} />
      </div>
      <div className="col-md-6">
        <div className="btn-part text-end sm-text-start">{action}</div>
      </div>
    </div>
  );
}

/** Tiêu đề căn giữa kiểu `sec-title2` có phần nhấn màu xanh. */
export function SecTitle2({ lead, accent, desc, className = "mb-50 md-mb-30" }: { lead: string; accent?: string; desc?: ReactNode; className?: string }) {
  return (
    <div className={`sec-title2 text-center ${className}`}>
      <h2 className="title mb-16">
        {lead} {accent && <span style={{ color: "#0b0c51" }}>{accent}</span>}
      </h2>
      {desc && <div className="desc">{desc}</div>}
    </div>
  );
}
