import Link from "next/link";
import ConsultTrigger from "@/components/ui/ConsultTrigger";
import { BLOG_POSTS_SORTED, formatBlogDate } from "@/data/blog";

export const BLOG_CATEGORIES = [...new Set(BLOG_POSTS_SORTED.map((p) => p.category))];

/** Cột phải của trang tin tức: bài mới/bài liên quan, chuyên mục, nút đăng ký. */
export default function BlogSidebar({ currentSlug }: { currentSlug?: string }) {
  const recent = BLOG_POSTS_SORTED.filter((p) => p.slug !== currentSlug).slice(0, 4);
  return (
    <div className="widget-area">
      <div className="recent-posts-widget mb-50">
        <h3 className="widget-title">{currentSlug ? "Bài liên quan" : "Bài viết mới"}</h3>
        {recent.map((p) => (
          <div className="show-featured" key={p.slug}>
            <div className="post-img"><Link href={`/tin-tuc/${p.slug}`}><img src={p.image} alt="" loading="lazy" /></Link></div>
            <div className="post-desc">
              <Link href={`/tin-tuc/${p.slug}`}>{p.shortTitle}</Link>
              <span className="date"><i className="fa fa-calendar" /> {formatBlogDate(p.date)}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="widget-archives mb-50">
        <h3 className="widget-title">Chuyên mục</h3>
        <ul>
          {BLOG_CATEGORIES.map((c) => (
            <li key={c}>
              <Link href={`/tin-tuc?chuyen-muc=${encodeURIComponent(c)}`}>{c} ({BLOG_POSTS_SORTED.filter((p) => p.category === c).length})</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="ldp-side-card">
        <h4>Đăng ký tư vấn</h4>
        <p>Nhận lộ trình học phù hợp.</p>
        <ConsultTrigger className="readon">Đăng ký ngay</ConsultTrigger>
      </div>
    </div>
  );
}
