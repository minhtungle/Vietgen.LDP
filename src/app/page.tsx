import CertSlider from "@/components/ui/CertSlider";
import type { Metadata } from "next";
import Link from "next/link";
import CourseCard from "@/components/blocks/CourseCard";
import Newsletter from "@/components/blocks/Newsletter";
import { HeadRow, SecTitle, SecTitle2 } from "@/components/blocks/Section";
import TeamCard from "@/components/blocks/TeamCard";
import { StatsBand } from "@/components/ui/Counters";
import ConsultTrigger from "@/components/ui/ConsultTrigger";
import SwiperRow from "@/components/ui/SwiperRow";
import TypingWord from "@/components/ui/TypingWord";
import { BLOG_POSTS_SORTED } from "@/data/blog";
import { COURSES, GROUPS, groupUrl } from "@/data/courses";
import { HOME_STATS, PARTNER_LOGOS, PARTNER_QUOTES } from "@/data/content";
import { CONTACT } from "@/data/site";
import { TEACHERS } from "@/data/teachers";

export const metadata: Metadata = {
  title: { absolute: "VIETGEN - Học tiếng Anh, tiếng Đức 1 kèm 1 online" },
  description:
    "VIETGEN – học tiếng Anh, tiếng Đức, CELPIP, IELTS và ôn thi quốc tịch 1 kèm 1 online, lộ trình riêng, lịch học linh động 24/7.",
  alternates: { canonical: "/" },
};

const featured = [
  COURSES.find((c) => c.slug === "lv1")!,
  COURSES.find((c) => c.slug === "celpip-0-2")!,
  COURSES.find((c) => c.slug === "on-thi-quoc-tich-canada-my")!,
  COURSES.find((c) => c.group.lang === "tieng-duc" && c.group.slug === "giao-tiep" && c.slug === "a1")!,
  COURSES.find((c) => c.group.lang === "tieng-duc" && c.group.slug === "chung-chi" && c.slug === "a1")!,
  COURSES.find((c) => c.slug === "lid")!,
];

const LANGS = [
  { lang: "tieng-anh", name: "Tiếng Anh", flag: "co_nuoc_anh.jpg", tone: "uk" },
  { lang: "tieng-duc", name: "Tiếng Đức", flag: "co_nuoc_duc.jpg", tone: "de" },
];
const CAT_ICON: Record<string, string> = {
  "giao-tiep": "fa-comments-o",
  ielts: "fa-graduation-cap",
  celpip: "fa-file-text-o",
  "chung-chi": "fa-certificate",
  "quoc-tich": "fa-id-card-o",
};

const FORMATS = [
  { img: "zoom.jpg", overlay: "vg-overlay-orange", big: ["1 KÈM 1", "ONLINE"], small: "Zoom / Meet", title: "Học trực tuyến 1 kèm 1", desc: "Một giáo viên – một học viên, trao đổi trực tiếp, sửa lỗi ngay trong buổi học." },
  { img: "video.jpg", overlay: "vg-overlay-blue", big: ["LỊCH HỌC", "24/7"], small: "Linh động", title: "Lịch học linh động 24/7", desc: "Học viên tự chọn thời gian phù hợp với lịch trình cá nhân và các cam kết khác." },
  { img: "partner.jpg", overlay: "vg-overlay-orange", big: ["LỘ TRÌNH", "RIÊNG"], small: "Cá nhân hóa", title: "Lộ trình riêng từng học viên", desc: "Thiết kế theo mục tiêu, sở thích và trình độ hiện tại, từ người mới bắt đầu đến nâng cao." },
];

const STEPS = [
  { icon: "fa fa-pencil-square-o", n: "01", title: "Đăng ký tư vấn", desc: "Để lại thông tin, tư vấn viên liên hệ trong thời gian sớm nhất." },
  { icon: "fa fa-map-signs", n: "02", title: "Xếp lộ trình & học thử", desc: "Xác định trình độ, mục tiêu và chọn khóa phù hợp, học thử trải nghiệm." },
  { icon: "fa fa-video-camera", n: "03", title: "Học 1 kèm 1", desc: "Học cùng giáo viên theo lịch bạn chọn, được hỗ trợ trong suốt quá trình học." },
];

const MONTHS = (iso: string) => {
  const [, m, d] = iso.split("-");
  return { month: `Th${+m}`, day: +d };
};

export default function HomePage() {
  const posts = BLOG_POSTS_SORTED;
  return (
    <>
      <div id="rs-banner" className="rs-banner style1">
        <div className="container">
          <div className="banner-content text-center">
            <h1 className="banner-title capitalize vg-type-title">
              10 năm đồng hành cùng người Việt chinh phục <br />
              <TypingWord words={["Tiếng Anh", "Tiếng Đức", "CELPIP", "Ôn thi quốc tịch"]} />
            </h1>
            <div className="desc mb-35">
              Học 1 kèm 1 online · Lộ trình thiết kế riêng cho từng học viên{" "}
              <br />
              Giáo viên chuyên nghiệp · Lịch học linh động 24/7
            </div>
            <div className="banner-btn">
              <ConsultTrigger className="readon banner-style">Đăng Ký Tư Vấn</ConsultTrigger>{" "}
              <Link className="readon banner-style vg-btn-outline" href="/test-trinh-do">
                Test Trình Độ
              </Link>
            </div>
          </div>
        </div>
      </div>

      <StatsBand stats={HOME_STATS} />

      <div id="rs-about" className="vg-intro-schedule pt-80 pb-80 md-pt-55 md-pb-55">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 md-mb-40">
              <div className="about-part">
                <div className="sec-title mb-30">
                  <div className="sub-title primary">Về VIETGEN</div>
                  <h2 className="title">Đồng hành cùng người Việt chinh phục ngoại ngữ</h2>
                  <div className="desc">
                    VIETGEN đào tạo tiếng Anh và tiếng Đức trực tuyến theo mô hình 1 giáo viên – 1 học viên, giúp bạn hoàn thiện toàn diện 4 kỹ năng nghe, nói, đọc, viết và chuẩn bị cho các kỳ thi chứng chỉ, quốc tịch. Với hơn 10 năm kinh nghiệm đào tạo hàng chục ngàn học viên người Việt trên khắp thế giới, chúng tôi luôn lắng nghe và thấu hiểu từng học viên để cải thiện chất lượng mỗi ngày.
                  </div>
                </div>
                <div className="btn-part mt-25">
                  <Link className="readon" href="/gioi-thieu/ve-chung-toi">
                    Tìm hiểu thêm
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="vg-schedule-box">
                <h3 className="vg-schedule-title">Vì sao chọn VIETGEN</h3>
                <ul className="vg-schedule-list">
                  {[
                    ["1:1", "kèm", "Học 1 giáo viên – 1 học viên, trực tuyến qua Zoom/Meet"],
                    ["24/7", "lịch", "Tự chọn giờ học phù hợp với lịch cá nhân"],
                    ["4", "kỹ năng", "Nghe – Nói – Đọc – Viết, lộ trình thiết kế riêng"],
                  ].map(([a, b, c]) => (
                    <li key={a}>
                      <div className="vg-schedule-date">
                        <span>{a}</span>
                        {b}
                      </div>
                      <div className="vg-schedule-desc">{c}</div>
                    </li>
                  ))}
                </ul>
                <ConsultTrigger className="readon banner-style vg-schedule-cta">Đăng Ký Tư Vấn</ConsultTrigger>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="vg-cert-section pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="vg-cert-box">
            <div className="row align-items-center">
              <div className="col-lg-6 md-mb-40">
                <h2 className="vg-cert-title">Chứng chỉ &amp; Ôn thi quốc tịch</h2>
                <h4 className="vg-cert-subtitle">Chọn đúng kỳ thi, học đúng lộ trình</h4>
                <p className="vg-cert-desc">VIETGEN luyện thi các chứng chỉ ngôn ngữ và ôn thi quốc tịch cho người Việt, bám sát cấu trúc đề thi của từng kỳ thi.</p>
                <h5 className="vg-cert-list-title">Tiếng Đức</h5>
                <ul className="vg-cert-list">
                  <li><i className="fa fa-check-circle" /> <strong>Chứng chỉ A1–B2:</strong> Goethe, telc, ECL</li>
                  <li><i className="fa fa-check-circle" /> <strong>Quốc tịch:</strong> ôn thi và Leben in Deutschland (LiD)</li>
                </ul>
                <h5 className="vg-cert-list-title">Tiếng Anh</h5>
                <ul className="vg-cert-list vg-cert-list-alt">
                  <li><i className="fa fa-check-circle" /> <strong>CELPIP</strong> 0 → 9+</li>
                  <li><i className="fa fa-check-circle" /> <strong>IELTS</strong> 0.0 → 7+</li>
                  <li><i className="fa fa-check-circle" /> <strong>Quốc tịch</strong> Canada/Mỹ</li>
                </ul>
                <ConsultTrigger className="readon banner-style uppercase">Nhận tư vấn lộ trình</ConsultTrigger>
              </div>
              <div className="col-lg-6">
                <div className="vg-cert-img">
                  <CertSlider
                    slides={[
                      { src: "/images/chung-chi/toeic-910.jpg", alt: "Chứng chỉ TOEIC 910 của học viên" },
                      { src: "/images/chung-chi/ielts-7-5.jpg", alt: "Bảng điểm IELTS Overall 7.5 của học viên" },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="rs-categories" className="rs-categories gray-bg style1 pt-94 pb-70 md-pt-64 md-pb-40">
        <div className="container">
          <HeadRow sub="Chương trình" title="Chọn Nhóm Chương Trình" action={<ConsultTrigger className="readon">Tư vấn miễn phí</ConsultTrigger>} />
          <div className="row">
            {LANGS.map((l, li) => {
              const groups = GROUPS.filter((g) => g.lang === l.lang);
              const total = groups.reduce((n, g) => n + g.raw.length, 0);
              return (
                <div className={"col-lg-6" + (li === 0 ? " md-mb-30" : "")} key={l.lang}>
                  <div className="ldp-cat-panel">
                    <div className={`ldp-course-head tone-${l.tone}`}>
                      <img src={`/images/${l.flag}`} alt="" loading="lazy" />
                      <span>
                        <small>{total} khóa học</small>
                        <b>{l.name}</b>
                      </span>
                    </div>
                    <ul className="ldp-cat-list">
                      {groups.map((g) => (
                        <li key={g.slug}>
                          <Link href={groupUrl(g)} className="ldp-cat-row">
                            <span className="ico"><i className={`fa ${CAT_ICON[g.slug]}`} /></span>
                            <span className="txt">
                              <b>{g.lang === "tieng-anh" && g.slug === "quoc-tich" ? "Quốc tịch Canada/Mỹ" : g.short}</b>
                              <small>{g.raw.length} khóa</small>
                            </span>
                            <i className="fa fa-angle-right go" />
                          </Link>
                        </li>
                      ))}
                      {groups.length < 4 && (
                        <li>
                          <Link href="/chuong-trinh-hoc" className="ldp-cat-row all">
                            <span className="ico"><i className="fa fa-th-large" /></span>
                            <span className="txt">
                              <b>Xem tất cả chương trình</b>
                              <small>{COURSES.length} khóa học</small>
                            </span>
                            <i className="fa fa-angle-right go" />
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div id="rs-popular-courses" className="rs-popular-courses bg6 style1 pt-94 pb-70 md-pt-64 md-pb-40">
        <div className="container">
          <HeadRow sub="Khóa học" title="Khóa Học Nổi Bật" action={<Link href="/chuong-trinh-hoc" className="readon">Xem tất cả</Link>} />
          <div className="row">
            {featured.map((c) => (
              <CourseCard key={c.url} course={c} />
            ))}
          </div>
        </div>
      </div>

      <div className="vg-format-section pt-100 pb-100 md-pt-70 md-pb-70 gray-bg">
        <div className="container">
          <SecTitle2 lead="Hình Thức" accent="Đào Tạo" desc="Lộ trình thiết kế riêng, giáo viên có kinh nghiệm giảng dạy trực tuyến và lịch học linh động theo quỹ thời gian của từng học viên." />
          <div className="row">
            {FORMATS.map((f, i) => (
              <div className={"col-lg-4 col-md-6" + (i < 2 ? " md-mb-30" : "")} key={f.title}>
                <div className="vg-format-card">
                  <div className="vg-format-img" style={{ backgroundImage: `url('/assets/images/vstep/formats/${f.img}')` }}>
                    <div className={`vg-format-overlay ${f.overlay}`}>
                      <h4>{f.big[0]}<br />{f.big[1]}</h4>
                      <span>{f.small}</span>
                    </div>
                  </div>
                  <div className="vg-format-body">
                    <h4 className="title">{f.title}</h4>
                    <p className="desc">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="vg-roadmap-section pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <SecTitle2 lead="Quy Trình" accent="Nhanh Chóng" />
          <div className="row">
            {STEPS.map((s, i) => (
              <div className={"col-lg-4 col-md-4" + (i < 2 ? " md-mb-30" : "")} key={s.n}>
                <div className="vg-roadmap-item text-center">
                  <div className="vg-roadmap-icon"><i className={s.icon} /></div>
                  <div className="vg-roadmap-card">
                    <span className="vg-roadmap-number">{s.n}</span>
                    <h4 className="title">{s.title}</h4>
                    <p className="desc">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ldp-test-band">
        <div className="container">
          <div className="ldp-test-band-inner">
            <div className="txt">
              <span className="tag">Miễn phí · 20 – 25 phút</span>
              <h3>Chưa biết bắt đầu từ khóa nào?</h3>
              <p>Làm bài test trình độ để biết ngay mình đang ở mức nào và nhận gợi ý khóa học phù hợp.</p>
            </div>
            <div className="btns">
              <Link className="readon banner-style" href="/test-trinh-do?ngon-ngu=tieng-anh">Test Tiếng Anh</Link>
              <Link className="readon banner-style vg-btn-outline" href="/test-trinh-do?ngon-ngu=tieng-duc">Test Tiếng Đức</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="ldp-commit gray-bg pt-80 pb-80 md-pt-55 md-pb-55">
        <div className="container">
          <SecTitle2 lead="Cam Kết" accent="Đồng Hành" desc="VIETGEN đồng hành cùng bạn trong suốt quá trình học." className="mb-40 md-mb-30" />
          <div className="row justify-content-center">
            <div className="col-lg-5 col-md-6 md-mb-30">
              <div className="ldp-commit-card">
                <i className="fa fa-road" />
                <h4>Lộ trình học rõ ràng</h4>
                <p>Mục tiêu, số buổi và nội dung từng giai đoạn được thống nhất ngay từ đầu.</p>
              </div>
            </div>
            <div className="col-lg-5 col-md-6">
              <div className="ldp-commit-card">
                <i className="fa fa-headphones" />
                <h4>Hỗ trợ 24/7</h4>
                <p>Hỗ trợ qua hotline <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>, Zalo và Facebook trong suốt quá trình học.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rs-cta section-wrap gray-bg">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="img-part">
              <img src="/images/banner/banner3.png" alt="Học viên VIETGEN" loading="lazy" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="content">
              <div className="sec-title mb-40">
                <h2 className="title">Sẵn sàng bắt đầu?</h2>
                <div className="desc">Đăng ký tư vấn và học thử để được xếp lộ trình phù hợp và nhận ưu đãi.</div>
              </div>
              <div className="btn-part">
                <ConsultTrigger className="readon banner-style uppercase">Đăng ký ngay</ConsultTrigger>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="rs-team" className="rs-team style1 gray-bg pt-94 pb-100 md-pt-64 md-pb-70">
        <div className="container">
          <HeadRow sub="Giáo viên" title="Đội Ngũ Giáo Viên" action={<Link href="/gioi-thieu/doi-ngu-giao-vien" className="readon">Xem tất cả</Link>} />
          <SwiperRow perView={{ 0: 1, 576: 2, 992: 4 }} slides={TEACHERS.map((t) => <TeamCard key={t.name} teacher={t} />)} />
        </div>
      </div>

      <div className="rs-testimonial home-style1 pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <SecTitle sub="Cảm nhận" title="Đối Tác Nói Gì Về VIETGEN" className="mb-50 md-mb-30 text-center" />
          <SwiperRow
            perView={{ 0: 1, 768: 2 }}
            autoplayMs={6000}
            pagination
            slides={PARTNER_QUOTES.map((q) => (
              <div className="testi-item" key={q.image}>
                <div className="author-desc">
                  <div className="desc">
                    <img className="quote" src="/assets/images/testimonial/style5/quote2.png" alt="" />
                    {q.text}
                  </div>
                  <div className="author-img"><img src={q.image} alt="" loading="lazy" /></div>
                </div>
                <div className="author-part">
                  <span className="name">Đơn vị hợp tác</span>
                  <span className="designation">{q.field}</span>
                </div>
              </div>
            ))}
          />
        </div>
      </div>

      <div className="rs-partner pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <SecTitle2 lead="Đơn Vị" accent="Hợp Tác Đào Tạo" />
          <SwiperRow
            perView={{ 0: 2, 768: 3, 992: 5 }}
            autoplayMs={2500}
            slides={PARTNER_LOGOS.map((p) => (
              <div className="partner-item" key={p.src}><img src={p.src} alt={p.alt} loading="lazy" /></div>
            ))}
          />
        </div>
      </div>

      <div className="bg2">
        <div id="rs-blog" className="rs-blog style1 pt-94 pb-100 md-pt-64 md-pb-70">
          <div className="container">
            <SecTitle sub="Tin tức" title="Bài Viết Mới Nhất" className="mb-60 md-mb-30 text-center" />
            <div className="row">
              <div className="col-lg-7 col-md-12 pr-75 md-pr-15 md-mb-50">
                {posts.slice(0, 3).map((p, i) => (
                  <div className={"row align-items-center no-gutter white-bg blog-item" + (i < 2 ? " mb-30" : "")} key={p.slug}>
                    <div className="col-md-6">
                      <div className="image-part"><Link href={`/tin-tuc/${p.slug}`}><img src={p.image} alt={p.imageAlt} loading="lazy" /></Link></div>
                    </div>
                    <div className="col-md-6">
                      <div className="blog-content">
                        <ul className="blog-meta"><li><i className="fa fa-user-o" /> {p.author}</li></ul>
                        <h3 className="title"><Link href={`/tin-tuc/${p.slug}`}>{p.shortTitle}</Link></h3>
                        <div className="btn-part"><Link className="readon-arrow" href={`/tin-tuc/${p.slug}`}>Đọc tiếp</Link></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="col-lg-5 lg-pl-0">
                {posts.slice(3, 6).map((p, i) => {
                  const { month, day } = MONTHS(p.date);
                  return (
                    <div className={"events-short" + (i < 2 ? " mb-30" : "")} key={p.slug}>
                      <div className="date-part"><span className="month">{month}</span><div className="date">{day}</div></div>
                      <div className="content-part">
                        <div className="categorie"><Link href="/tin-tuc">{p.category}</Link></div>
                        <h4 className="title mb-0"><Link href={`/tin-tuc/${p.slug}`}>{p.shortTitle}</Link></h4>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <Newsletter title="Để Lại Số Điện Thoại, VIETGEN Gọi Tư Vấn" />
      </div>
    </>
  );
}
