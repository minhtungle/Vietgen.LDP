import Link from "next/link";
import { groupUrl, type Course } from "@/data/courses";

/** Thẻ khóa học (template VSTEP `courses-item`). */
export default function CourseCard({ course: c, className = "col-lg-4 col-md-6 mb-30", ...rest }: { course: Course; className?: string; [k: `data-${string}`]: string }) {
  return (
    <div className={className} {...rest}>
      <div className="courses-item">
        <div className="img-part">
          <Link href={c.url}>
            <img src={`/images/${c.group.flag}`} alt={c.name} loading="lazy" />
          </Link>
        </div>
        <div className="content-part">
          <ul className="meta-part">
            <li>
              <span className="price">{c.feeLabel}</span>
            </li>
            <li>
              <Link className="categorie" href={groupUrl(c.group)}>
                {c.group.langName} · {c.group.short}
              </Link>
            </li>
          </ul>
          <h3 className="title">
            <Link href={c.url}>{c.name}</Link>
          </h3>
          <p className="ldp-tagline">{c.tagline}</p>
          <div className="bottom-part">
            <div className="info-meta">
              <ul>
                {c.sessionsShort && (
                  <li className="user">
                    <i className="fa fa-clock-o" /> {c.sessionsShort}
                  </li>
                )}
                <li className="ratings">
                  <i className="fa fa-user-o" /> 1 kèm 1
                </li>
              </ul>
            </div>
            <div className="btn-part">
              <Link href={c.url}>
                Xem chi tiết <i className="flaticon-right-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
