import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Newsletter from "@/components/blocks/Newsletter";
import PageHeader from "@/components/PageHeader";
import BlogSidebar from "@/components/sections/BlogSidebar";
import { BLOG_POSTS_SORTED, formatBlogDate, getBlogPost } from "@/data/blog";
import { CONTACT } from "@/data/site";
import { SITE_URL } from "@/lib/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS_SORTED.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getBlogPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/tin-tuc/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, images: [p.image], publishedTime: p.date },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const p = getBlogPost(slug);
  if (!p) notFound();

  const idx = BLOG_POSTS_SORTED.findIndex((x) => x.slug === p.slug);
  const prev = BLOG_POSTS_SORTED[idx + 1];
  const next = BLOG_POSTS_SORTED[idx - 1];

  return (
    <>
      <PageHeader asHeading={false} title="Chi Tiết Bài Viết" trail={[{ label: "Tin tức", to: "/tin-tuc" }]} />
      <div className="rs-inner-blog pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-12 order-last"><BlogSidebar currentSlug={p.slug} /></div>
            <div className="col-lg-8 pr-50 md-pr-15">
              <article className="blog-deatails">
                <div className="bs-img"><img src={p.image} alt={p.imageAlt} /></div>
                <div className="blog-full">
                  <ul className="single-post-meta">
                    <li><span className="p-date"><i className="fa fa-calendar-check-o" /> {formatBlogDate(p.date)}</span></li>
                    <li><span className="p-date"><i className="fa fa-user-o" /> {p.author}</span></li>
                    <li className="Post-cate"><div className="tag-line"><i className="fa fa-book" /><Link href={`/tin-tuc?chuyen-muc=${encodeURIComponent(p.category)}`}>{p.category}</Link></div></li>
                  </ul>
                  <h1 className="title mb-30" style={{ fontSize: 30 }}>{p.title}</h1>
                  {p.blocks.map((b, i) => {
                    switch (b.type) {
                      case "p":
                        return <div className="blog-desc mb-30" key={i}><p>{b.text}</p></div>;
                      case "h2":
                        return <h2 className="title mb-20 ldp-h" key={i}>{b.text}</h2>;
                      case "blockquote":
                        return <blockquote key={i}><p>{b.text}</p></blockquote>;
                      case "ul":
                        return <ul className="unorder-list mb-30" key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
                      default:
                        return <div className="blog-img mb-30" key={i}><img src={b.src} alt={b.alt} loading="lazy" /></div>;
                    }
                  })}
                  <div className="ldp-related-course">
                    <div><small>Khóa học liên quan</small><strong>{p.relatedProgram.label}</strong></div>
                    <Link className="readon" href={p.relatedProgram.href}>Xem khóa học</Link>
                  </div>
                </div>
              </article>
              <div className="ps-navigation">
                <ul>
                  <li>{prev && <Link href={`/tin-tuc/${prev.slug}`}><span className="next-link">← Bài trước</span></Link>}</li>
                  <li>{next && <Link href={`/tin-tuc/${next.slug}`}><span className="link-text">Bài sau →</span></Link>}</li>
                </ul>
              </div>
              <div className="ldp-share">
                <span>Chia sẻ:</span>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE_URL}/tin-tuc/${p.slug}`)}`} target="_blank" rel="noopener noreferrer"><i className="fa fa-facebook" /> Facebook</a>
                <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">Hỏi qua Zalo</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Newsletter title="Cần Tư Vấn Lộ Trình Học?" />
    </>
  );
}
