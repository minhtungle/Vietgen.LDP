import type { Metadata } from "next";
import Newsletter from "@/components/blocks/Newsletter";
import PageHeader from "@/components/PageHeader";
import FaqExplorer from "@/components/sections/FaqExplorer";
import ConsultTrigger from "@/components/ui/ConsultTrigger";
import { FAQ_GROUPS } from "@/data/faq";
import { CONTACT } from "@/data/site";

export const metadata: Metadata = {
  title: "Câu hỏi thường gặp",
  description: "Giải đáp các thắc mắc thường gặp khi đăng ký học tại VIETGEN: chương trình, thanh toán, lịch học, thi chứng chỉ.",
  alternates: { canonical: "/gioi-thieu/cau-hoi-thuong-gap" },
};

export default function FaqPage() {
  return (
    <>
      <PageHeader title="Câu Hỏi Thường Gặp" trail={[{ label: "Giới thiệu", to: "/gioi-thieu/ve-chung-toi" }]} />
      <div className="rs-faq gray-bg pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 md-mb-50">
              <FaqExplorer groups={FAQ_GROUPS} />
            </div>
            <div className="col-lg-4">
              <div className="ldp-side-card">
                <h4>Cần tư vấn thêm?</h4>
                <p>Gọi hotline hoặc để lại thông tin, tư vấn viên sẽ liên hệ.</p>
                <p><i className="fa fa-phone" /> <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a></p>
                <ConsultTrigger className="readon">Đăng ký tư vấn</ConsultTrigger>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Newsletter />
    </>
  );
}
