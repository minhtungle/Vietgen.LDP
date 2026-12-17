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
      <div className="row">
        {shown.map((p) => (
          <div className="col-12 mb-60" key={p.slug}>
            <div className="blog-item">
              <div className="blog-img">
                <Link href={`/tin-tuc/${p.slug}`}><img src={p.image} alt={p.imageAlt} loading="lazy" /></Link>
              </div>
              <div className="blog-content">
                <h3 className="blog-title"><Link href={`/tin-tuc/${p.slug}`}>{p.title}</Link></h3>
                <div className="blog-meta">
                  <ul className="btm-cate">
                    <li><div className="blog-date"><i className="fa fa-calendar-check-o" /> {formatBlogDate(p.date)}</div></li>
                    <li><div className="author"><i className="fa fa-user-o" /> {p.author}</div></li>
                    <li><div className="tag-line"><i className="fa fa-book" /><a href="#" onClick={(e) => { e.preventDefault(); setCat(p.category); }}>{p.category}</a></div></li>
                  </ul>
                </div>
                <div className="blog-desc">{p.excerpt}</div>
                <div className="blog-button"><Link className="blog-btn" href={`/tin-tuc/${p.slug}`}>Đọc tiếp</Link></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {shown.length === 0 && <div className="ldp-empty">Không có bài viết phù hợp.</div>}
    </>
  );
}
