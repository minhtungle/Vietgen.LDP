import type { Metadata } from "next";
import Newsletter from "@/components/blocks/Newsletter";
import TeamCard from "@/components/blocks/TeamCard";
import PageHeader from "@/components/PageHeader";
import { TEACHERS } from "@/data/teachers";

export const metadata: Metadata = {
  title: "Đội ngũ giáo viên",
  description: "Đội ngũ giáo viên VIETGEN có chứng chỉ quốc tế, kinh nghiệm giảng dạy trực tuyến và thời gian sinh sống, làm việc ở nước ngoài.",
  alternates: { canonical: "/gioi-thieu/doi-ngu-giao-vien" },
};

export default function TeachersPage() {
  return (
    <>
      <PageHeader title="Đội Ngũ Giáo Viên" trail={[{ label: "Giới thiệu", to: "/gioi-thieu/ve-chung-toi" }]} />
      <div id="rs-team" className="rs-team style1 pt-94 pb-100 md-pt-64 md-pb-70 white-bg">
        <div className="container">
          <div className="sec-title text-center mb-45">
            <span className="sub-title">Giáo viên</span>
            <h2 className="title">Đạt Chuẩn Chất Lượng Quốc Tế</h2>
            <p className="desc pt-20">Đội ngũ giáo viên có chứng chỉ quốc tế, kinh nghiệm giảng dạy trực tuyến và thời gian sinh sống, làm việc ở nước ngoài.</p>
          </div>
          <div className="row">
            {TEACHERS.map((t) => (
              <div className="col-lg-4 col-sm-6 mb-30" key={t.name}>
                <TeamCard teacher={t} withBio />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Newsletter />
    </>
  );
}
