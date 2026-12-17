import Link from "next/link";
import type { CSSProperties } from "react";
import { groupUrl, type Course } from "@/data/courses";
import { SHOW_FEE } from "@/data/site";

/** Mã màu của dải đầu thẻ theo quốc kỳ (ảnh cờ chỉ dùng làm huy hiệu tròn, không lặp thành ảnh lớn). */
const TONE: Record<string, string> = {
  "co_nuoc_anh.jpg": "uk",
  "co_nuoc_canada.jpg": "ca",
  "co_nuoc_duc.jpg": "de",
};

/** Thẻ khóa học: dải đầu theo ngôn ngữ + huy hiệu cờ, nội dung và chân thẻ chia hàng rõ ràng. */
export default function CourseCard({ course: c, className = "col-lg-4 col-md-6 mb-30", ...rest }: { course: Course; className?: string; [k: `data-${string}`]: string }) {
  return (
    <div className={className} {...rest}>
      <div className="courses-item ldp-course">
        <Link className={`ldp-course-head has-photo tone-${TONE[c.group.flag] ?? "uk"}`} style={{ "--ph": `url(/images/dest/${c.group.photo})` } as CSSProperties} href={groupUrl(c.group)} aria-label={`${c.group.langName} · ${c.group.short}`}>
          <img src={`/images/${c.group.flag}`} alt="" loading="lazy" />
          <span>
            <small>{c.group.langName}</small>
            <b>{c.group.short}</b>
          </span>
        </Link>
        <div className="ldp-course-body">
          <h3 className="title">
            <Link href={c.url}>{c.name}</Link>
          </h3>
          <p className="ldp-tagline">{c.tagline}</p>
          <ul className="ldp-course-meta">
            {c.sessionsShort && (
              <li>
                <i className="fa fa-clock-o" /> {c.sessionsShort}
              </li>
            )}
            <li>
              <i className="fa fa-user-o" /> 1 kèm 1
            </li>
          </ul>
          <div className="ldp-course-foot">
            {SHOW_FEE ? (
              <span className="price">{c.feeLabel}</span>
            ) : (
              <span className="price perk">
                <i className="fa fa-check-circle" /> Có học thử
              </span>
            )}
            <Link href={c.url} className="more">
              Xem chi tiết <i className="flaticon-right-arrow" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
