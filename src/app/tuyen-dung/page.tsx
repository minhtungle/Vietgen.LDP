import type { Metadata } from "next";
import Newsletter from "@/components/blocks/Newsletter";
import PageHeader from "@/components/PageHeader";
import Accordion from "@/components/ui/Accordion";
import { JOBS, RECRUIT_EMAIL } from "@/data/content";

export const metadata: Metadata = {
  title: "Tuyển dụng",
  description: "Các vị trí đang tuyển dụng tại VIETGEN: giáo viên tiếng Anh, giáo viên tiếng Đức, cộng tác viên tư vấn và chăm sóc học viên.",
  alternates: { canonical: "/tuyen-dung" },
};

export default function CareersPage() {
  return (
    <>
      <PageHeader title="Tuyển Dụng" />
      <div className="gray-bg pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 md-mb-40">
              <div className="sec-title mb-40">
                <div className="sub-title primary">Cơ hội nghề nghiệp</div>
                <h2 className="title">Các Vị Trí Đang Tuyển</h2>
              </div>
              <Accordion
                items={JOBS.map((j) => ({
                  title: j.title,
                  body: (
                    <>
                      <p><strong>{j.tags.join(" · ")}</strong></p>
                      {j.paras.map((t) => <p key={t}>{t}</p>)}
                      <a className="readon" href={`mailto:${RECRUIT_EMAIL}?subject=${encodeURIComponent("Ứng tuyển " + j.title)}`}>Ứng tuyển ngay</a>
                    </>
                  ),
                }))}
              />
            </div>
            <div className="col-lg-4">
              <div className="ldp-side-card">
                <img src="/images/news/tuyen_dung.png" alt="Tuyển dụng VIETGEN" style={{ width: "100%", borderRadius: 8, marginBottom: 14 }} loading="lazy" />
                <h4>Không thấy vị trí phù hợp?</h4>
                <p>Gửi CV về <a href={`mailto:${RECRUIT_EMAIL}`}>{RECRUIT_EMAIL}</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Newsletter />
    </>
  );
}
