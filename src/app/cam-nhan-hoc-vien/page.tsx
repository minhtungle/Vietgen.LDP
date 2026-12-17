import type { Metadata } from "next";
import Newsletter from "@/components/blocks/Newsletter";
import { SecTitle } from "@/components/blocks/Section";
import PageHeader from "@/components/PageHeader";
import Counters from "@/components/ui/Counters";
import Gallery from "@/components/ui/Gallery";
import SwiperRow from "@/components/ui/SwiperRow";
import { FEEDBACK_IMAGES, PARTNER_QUOTES, STATS } from "@/data/content";

export const metadata: Metadata = {
  title: "Cảm nhận học viên",
  description: "Cảm nhận của học viên và đơn vị hợp tác về các khóa học tại VIETGEN.",
  alternates: { canonical: "/cam-nhan-hoc-vien" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader title="Cảm Nhận Học Viên" />
      <div className="rs-testimonial home-style1 pt-100 pb-70 md-pt-70">
        <div className="container">
          <SecTitle sub="Đối tác" title="Đơn Vị Hợp Tác Nói Gì" className="mb-50 md-mb-30 text-center" />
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

      <div className="gray-bg pt-80 pb-80">
        <div className="container">
          <div className="sec-title mb-40 text-center">
            <h2 className="title mb-0">Phản Hồi Từ Học Viên</h2>
            <div className="desc mt-12">Ảnh chụp phản hồi thật của học viên các khóa tiếng Anh.</div>
          </div>
          <Gallery images={FEEDBACK_IMAGES} large />
        </div>
      </div>

      <div className="rs-counter ldp-counters pt-80 pb-80">
        <div className="container"><Counters stats={STATS} /></div>
      </div>
      <Newsletter title="Bạn Cũng Muốn Đạt Mục Tiêu?" />
    </>
  );
}
