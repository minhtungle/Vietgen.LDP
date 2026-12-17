"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import FilterBar from "@/components/ui/FilterBar";
import { formatBlogDate, type BlogPost } from "@/data/blog";

/** Danh sách bài viết: lọc theo chuyên mục (cũng nhận ?chuyen-muc=) và tìm kiếm theo tiêu đề/mô tả. */
export default function BlogExplorer({ posts, categories }: { posts: BlogPost[]; categories: string[] }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("chuyen-muc");
    if (c && categories.includes(c)) setCat(c);
  }, [categories]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter((p) => (cat === "all" || p.category === cat) && (!needle || `${p.title} ${p.excerpt}`.toLowerCase().includes(needle)));
  }, [posts, cat, q]);

  return (
    <>
      <div className="ldp-search">
        <input type="search" placeholder="Tìm bài viết..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm bài viết" />
        <i className="fa fa-search" aria-hidden="true" />
      </div>
      <FilterBar
        value={cat}
        onChange={setCat}
        options={[{ key: "all", label: "Tất cả", count: posts.length }, ...categories.map((c) => ({ key: c, label: c }))]}
      />
      <div className="ldp-news-grid">
        {shown.map((p, idx) => (
          <article className={"ldp-news-card" + (idx === 0 && cat === "all" && !q.trim() ? " is-featured" : "")} key={p.slug}>
            <Link className="ldp-news-img" href={`/tin-tuc/${p.slug}`} tabIndex={-1} aria-hidden="true">
              <img src={p.image} alt={p.imageAlt} loading="lazy" />
              <span className="ldp-news-cat">{p.category}</span>
            </Link>
            <div className="ldp-news-body">
              <div className="ldp-news-meta">
                <span><i className="fa fa-calendar-check-o" /> {formatBlogDate(p.date)}</span>
                <span><i className="fa fa-user-o" /> {p.author}</span>
              </div>
              <h3 className="ldp-news-title"><Link href={`/tin-tuc/${p.slug}`}>{p.title}</Link></h3>
              <p className="ldp-news-desc">{p.excerpt}</p>
              <Link className="ldp-news-more" href={`/tin-tuc/${p.slug}`}>Đọc tiếp <i className="fa fa-long-arrow-right" /></Link>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && <div className="ldp-empty">Không có bài viết phù hợp.</div>}
    </>
  );
}
