import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseCard from "@/components/blocks/CourseCard";
import Newsletter from "@/components/blocks/Newsletter";
import TeamCard from "@/components/blocks/TeamCard";
import PageHeader from "@/components/PageHeader";
import Accordion from "@/components/ui/Accordion";
import ConsultTrigger from "@/components/ui/ConsultTrigger";
import Gallery from "@/components/ui/Gallery";
import Tabs, { type TabItem } from "@/components/ui/Tabs";
import { COURSES, getCourse, groupUrl, LANG_NAME, type Entry, type LangKey } from "@/data/courses";
import { FEEDBACK_IMAGES } from "@/data/content";
import { FAQ_GROUPS } from "@/data/faq";
import { CONTACT, SHOW_FEE } from "@/data/site";
import { TEACHERS } from "@/data/teachers";

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((c) => ({ lang: c.group.lang, group: c.group.slug, slug: c.slug }));
}

type Props = { params: Promise<{ lang: string; group: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, group, slug } = await params;
  const c = getCourse(lang, group, slug);
  if (!c) return {};
  return { title: c.name, description: c.tagline, alternates: { canonical: c.url } };
}

const EntryLine = ({ e }: { e: Entry }) =>
  typeof e === "string" ? <>{e}</> : (
    <>
      <span className="theme_color">{e.label}:</span> {e.text}
    </>
  );

export default async function CoursePage({ params }: Props) {
  const { lang, group, slug } = await params;
  const c = getCourse(lang, group, slug);
  if (!c) notFound();
  const g = c.group;

  const related = [...COURSES.filter((x) => x.group === g && x !== c), ...COURSES.filter((x) => x.group.lang === g.lang && x.group !== g)].slice(0, 3);
  const teachers = TEACHERS.filter((t) => t.languages.includes(g.lang === "tieng-duc" ? "duc" : "anh")).slice(0, 2);
  const faqItems = FAQ_GROUPS[0].items.slice(0, 5);
  const hasFeedback = g.lang === "tieng-anh"; // mới có ảnh phản hồi của học viên tiếng Anh

  const tabs: TabItem[] = [
    {
      id: "t-over",
      label: "Tổng quan",
      content: (
        <div className="content white-bg pt-30">
          <div className="course-overview">
            <div className="inner-box">
              <h4>Tổng quan khóa học</h4>
              {c.intro && <p>{c.intro}</p>}
              {c.content.map((b, i) => (
                <div key={i}>
                  {b.heading && <h3>{b.heading}</h3>}
                  {b.intro && <p>{b.intro}</p>}
                  {b.items && (
                    <ul className="review-list">
                      {b.items.map((e, j) => (
                        <li key={j}><EntryLine e={e} /></li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {!c.intro && c.content.length === 0 && c.results.length > 0 && (
                <p>Lộ trình chia theo từng kỹ năng, xem chi tiết kết quả đạt được ở tab “Lộ trình”.</p>
              )}
            </div>
          </div>
        </div>
      ),
    },
  ];
  if (c.results.length) {
    tabs.push({
      id: "t-road",
      label: "Lộ trình",
      content: (
        <div className="content">
          <Accordion
            items={c.results.map((r) => ({
              title: r.title,
              body: (
                <ul className="review-list">
                  {r.items.map((e, j) => (
                    <li key={j}><EntryLine e={e} /></li>
                  ))}
                </ul>
              ),
            }))}
          />
        </div>
      ),
    });
  }
  tabs.push(
    {
      id: "t-teach",
      label: "Giảng viên",
      content: (
        <div className="content pt-30 pb-30 pl-30 pr-30 white-bg">
          <h3 className="instructor-title">Giáo viên {LANG_NAME[g.lang as LangKey]}</h3>
          <div className="row rs-team style1 transparent-bg clearfix">
            {teachers.map((t) => (
              <div className="col-lg-6 col-md-6 col-sm-12 sm-mb-30" key={t.name}>
                <TeamCard teacher={t} />
              </div>
            ))}
          </div>
          <p className="mt-20"><Link className="readon" href="/gioi-thieu/doi-ngu-giao-vien">Xem toàn bộ đội ngũ</Link></p>
        </div>
      ),
    },
    {
      id: "t-faq",
      label: "Hỏi đáp",
      content: (
        <div className="content">
          <Accordion items={faqItems.map((it) => ({ title: it.q, body: <div dangerouslySetInnerHTML={{ __html: it.a }} /> }))} />
        </div>
      ),
    },
  );
  if (hasFeedback) {
    tabs.push({ id: "t-rev", label: "Đánh giá", content: <div className="content pt-30 pb-30 white-bg"><Gallery images={FEEDBACK_IMAGES} /></div> });
  }

  const facts = [
    c.sessions && { icon: "fa-clock-o", label: "Số buổi", value: c.sessions.replace(/\.$/, "") },
    { icon: "fa-user-o", label: "Hình thức", value: c.format },
    { icon: "fa-calendar-o", label: "Lịch học", value: c.schedule },
    SHOW_FEE
      ? { icon: "fa-money", label: "Học phí", value: c.feeLabel }
      : { icon: "fa-graduation-cap", label: "Học thử", value: "Có, đăng ký để xếp lớp" },
  ].filter(Boolean) as { icon: string; label: string; value: string }[];

  return (
    <>
      <PageHeader
        title={c.name}
        trail={[
          { label: "Chương trình học", to: "/chuong-trinh-hoc" },
          { label: g.name, to: groupUrl(g) },
        ]}
      />
      <section className="intro-section gray-bg pt-94 pb-100 md-pt-64 md-pb-70">
        <div className="container">
          <div className="row clearfix">
            <div className="col-lg-8 md-mb-50">
              <div className="intro-info-tabs">
                <div className="ldp-detail-head">
                  <span className="ldp-chip">{g.langName} · {g.short}</span>
                  <h2>{c.title}</h2>
                  <ul className="ldp-meta">
                    {c.sessionsShort && <li><i className="fa fa-clock-o" /> {c.sessionsShort}</li>}
                    <li><i className="fa fa-user-o" /> 1 kèm 1</li>
                    <li><i className="fa fa-calendar-o" /> {c.schedule}</li>
                  </ul>
                </div>
                <Tabs tabs={tabs} />
              </div>
            </div>
            <div className="video-column col-lg-4">
              <div className="inner-column ldp-sticky">
                <div className="intro-video media-icon">
                  <img className="video-img" src={`/images/dest/${g.photo}`} alt={g.name} />
                  <h4>{c.name}</h4>
                </div>
                <div className="course-features-info">
                  <ul>
                    {facts.map((f) => (
                      <li className="lectures-feature" key={f.label}>
                        <i className={`fa ${f.icon}`} />
                        <span className="label">{f.label}</span>
                        <span className="value">{f.value}</span>
                      </li>
                    ))}
                    {SHOW_FEE && c.fee && c.feePromo && (
                      <li className="lectures-feature ldp-promo">
                        <i className="fa fa-gift" />
                        <span className="label">Ưu đãi</span>
                        <span className="value">Chưa bao gồm ưu đãi trong tháng</span>
                      </li>
                    )}
                  </ul>
                </div>
                <div className="btn-part">
                  <ConsultTrigger className="btn readon2" prefill={{ course: c.name }}>Đăng Ký Khóa Này</ConsultTrigger>
                  <a className="ldp-call" href={`tel:${CONTACT.phoneRaw}`}><i className="fa fa-phone" /> {CONTACT.phone}</a>
                </div>
              </div>
            </div>
          </div>
          <div className="ldp-related">
            <h4 className="ldp-faq-title">Khóa học liên quan</h4>
            <div className="row">
              {related.map((x) => (
                <CourseCard key={x.url} course={x} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <Newsletter title="Đăng Ký Tư Vấn Miễn Phí" gray />
    </>
  );
}
