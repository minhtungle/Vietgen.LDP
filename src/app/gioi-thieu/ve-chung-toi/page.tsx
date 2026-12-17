import type { Metadata } from "next";
import Newsletter from "@/components/blocks/Newsletter";
import TeamCard from "@/components/blocks/TeamCard";
import AboutTabs from "@/components/sections/AboutTabs";
import PageHeader from "@/components/PageHeader";
import Counters from "@/components/ui/Counters";
import SwiperRow from "@/components/ui/SwiperRow";
import Link from "next/link";
import { PARTNER_QUOTES, STATS } from "@/data/content";
import { CONTACT } from "@/data/site";
import { TEACHERS } from "@/data/teachers";

export const metadata: Metadata = {
  title: "Về chúng tôi",
  description: "Về VIETGEN – trung tâm tiếng Anh, tiếng Đức 1 kèm 1 online cho cộng đồng người Việt trong và ngoài nước.",
  alternates: { canonical: "/gioi-thieu/ve-chung-toi" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Về Chúng Tôi" trail={[{ label: "Giới thiệu", to: "/gioi-thieu/ve-chung-toi" }]} />

      <div id="rs-about" className="rs-about style1 pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 order-last padding-0 md-pl-15 md-pr-15 md-mb-30">
              <div className="img-part"><img src="/images/team/meeting_1.jpg" alt="Lễ ký kết hợp đồng" loading="lazy" /></div>
            </div>
            <div className="col-lg-6 pr-70 md-pr-15">
              <div className="sec-title">
                <div className="sub-title primary">Về VIETGEN</div>
                <h2 className="title mb-17">Giáo dục không biên giới</h2>
                <div className="bold-text mb-22">Đồng hành cùng người Việt trên khắp thế giới chinh phục ngoại ngữ.</div>
                <div className="desc">
                  Xuất phát từ lớp học tự kèm cho các du học sinh nhằm nâng cao khả năng giao tiếp tiếng Anh cho nhau ở các nước Úc, Anh, Mỹ, VIETGEN ngày nay đào tạo tiếng Anh và tiếng Đức theo mô hình 1 giáo viên – 1 học viên cho cộng đồng người Việt trong và ngoài nước.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rs-cta style2">
        <div className="partition-bg-wrap inner-page">
          <div className="container">
            <div className="row y-bottom">
              <div className="col-lg-6 pb-50 md-pt-70 md-pb-70">
                <div className="video-wrap">
                  <a className="popup-videos" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                    <i className="fa fa-play" />
                    <h4 className="title mb-0">Xem hoạt động của VIETGEN</h4>
                  </a>
                </div>
              </div>
              <div className="col-lg-6 pl-62 pt-134 pb-150 md-pt-50 md-pb-50 md-pl-15">
                <div className="sec-title mb-40 md-mb-20">
                  <h2 className="title mb-16">Bắt đầu hành trình cùng VIETGEN</h2>
                  <div className="desc">Đăng ký tư vấn để được xếp lộ trình học phù hợp với mục tiêu của bạn.</div>
                </div>
                <div className="btn-part"><Link className="readon2" href="/lien-he">Liên hệ ngay</Link></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="rs-counter" className="rs-counter style2-about pt-100 md-pt-70 ldp-counters">
        <div className="container">
          <Counters stats={STATS.slice(0, 3)} cols="col-md-4" bgImages={[1, 2, 3].map((n) => `/assets/images/counter/bg${n}.png`)} />
        </div>
      </div>

      <AboutTabs />

      <div id="rs-team" className="rs-team style1 pt-94 pb-100 md-pt-64 md-pb-70 gray-bg">
        <div className="container">
          <div className="sec-title mb-50 md-mb-30">
            <div className="sub-title primary">Giáo viên</div>
            <h2 className="title mb-0">Đạt Chuẩn Chất Lượng Quốc Tế</h2>
          </div>
          <SwiperRow perView={{ 0: 1, 576: 2, 992: 4 }} slides={TEACHERS.map((t) => <TeamCard key={t.name} teacher={t} />)} />
        </div>
      </div>

      <div className="rs-testimonial style2 pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 pr-90 md-pr-15 md-mb-30">
              <div className="donation-part">
                <img src="/images/team/meeting_3.jpg" alt="" loading="lazy" />
                <h3 className="title mb-10">Đối tác tin tưởng VIETGEN</h3>
                <div className="desc mb-38">Hợp tác đào tạo với {STATS[3].value} đơn vị lớn nhỏ.</div>
                <div className="btn-part"><Link className="readon2" href="/cam-nhan-hoc-vien">Xem cảm nhận</Link></div>
              </div>
            </div>
            <div className="col-lg-7 lg-pl-0 ml--15 md-ml-0">
              {[PARTNER_QUOTES[0], PARTNER_QUOTES[2]].map((q, i) => (
                <div className={"testi-wrap" + (i === 0 ? " mb-50" : "")} key={q.image}>
                  <div className="img-part"><img src={q.image} alt="" loading="lazy" /></div>
                  <div className="content-part new-content pt-12">
                    <div className="desc">{q.text}</div>
                    <div className="info">
                      <h5 className="name">Đơn vị hợp tác</h5>
                      <div className="designation">{q.field}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Newsletter />
    </>
  );
}
