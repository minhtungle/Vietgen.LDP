import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseCard from "@/components/blocks/CourseCard";
import Newsletter from "@/components/blocks/Newsletter";
import PageHeader from "@/components/PageHeader";
import ConsultTrigger from "@/components/ui/ConsultTrigger";
import { BLOG_POSTS_SORTED, formatBlogDate } from "@/data/blog";
import { coursesOf, getGroup, GROUPS, groupUrl } from "@/data/courses";
import { CONTACT } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GROUPS.map((g) => ({ lang: g.lang, group: g.slug }));
}

type Props = { params: Promise<{ lang: string; group: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, group } = await params;
  const g = getGroup(lang, group);
  if (!g) return {};
  return { title: g.name, description: g.blurb, alternates: { canonical: groupUrl(g) } };
}

export default async function GroupPage({ params }: Props) {
  const { lang, group } = await params;
  const g = getGroup(lang, group);
  if (!g) notFound();

  const list = coursesOf(g);
  const siblings = GROUPS.filter((x) => x.lang === g.lang);
  const posts = BLOG_POSTS_SORTED.filter((p) => p.relatedProgram.href === groupUrl(g)).slice(0, 3);

  return (
    <>
      <PageHeader title={g.name} trail={[{ label: "Chương trình học", to: "/chuong-trinh-hoc" }]} />
      <div className="rs-popular-courses style3 gray-bg pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 md-mb-50">
              <div className="ldp-group-intro">
                <h2 className="title">{g.name}</h2>
                <p>{g.blurb}</p>
                <h5>Dành cho ai</h5>
                <ul className="review-list">
                  {g.who.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
              <div className="row">
                {list.map((c) => (
                  <CourseCard key={c.url} course={c} className="col-md-6 mb-30" />
                ))}
              </div>
              {posts.length > 0 && (
                <>
                  <h4 className="ldp-faq-title mt-40">Bài viết liên quan</h4>
                  {posts.map((p) => (
                    <div className="ldp-rel" key={p.slug}>
                      <Link href={`/tin-tuc/${p.slug}`}>{p.title}</Link>
                      <span>{formatBlogDate(p.date)}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
            <div className="col-lg-4">
              <div className="ldp-sticky">
                <div className="ldp-side-card">
                  <h4>Chương trình {g.langName}</h4>
                  <ul className="ldp-side-menu">
                    {siblings.map((x) => (
                      <li className={x === g ? "active" : ""} key={x.slug}>
                        <Link href={groupUrl(x)}>
                          {x.name} <span>{x.raw.length}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="ldp-side-card">
                  <h4>Tư vấn miễn phí</h4>
                  <p><i className="fa fa-phone" /> <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a></p>
                  <ConsultTrigger className="readon">Đăng ký tư vấn</ConsultTrigger>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Newsletter />
    </>
  );
}
