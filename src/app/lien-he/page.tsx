import type { Metadata } from "next";
import Newsletter from "@/components/blocks/Newsletter";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/sections/ContactForm";
import { BRANCHES } from "@/data/content";
import { CONTACT } from "@/data/site";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Liên hệ VIETGEN: hotline 0866.538.942, chi nhánh Hà Nội, TP.HCM và học online toàn quốc.",
  alternates: { canonical: "/lien-he" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Liên Hệ" />
      <div className="contact-page-section pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="rs-contact-img mb-90">
            <div className="row">
              <div className="col-lg-6 md-mb-30">
                <div className="img-part"><img src="/images/banner/banner4.png" alt="VIETGEN" loading="lazy" /></div>
              </div>
              <div className="col-lg-6 pl-50 md-pl-15">
                <div className="contact-map3">
                  <iframe
                    title="Bản đồ VIETGEN"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{ border: 0, width: "100%", height: 340, borderRadius: 8 }}
                    src="https://www.google.com/maps?q=58+T%E1%BB%91+H%E1%BB%AFu,+H%C3%A0+%C4%90%C3%B4ng,+H%C3%A0+N%E1%BB%99i&output=embed"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row mb-90 md-mb-50">
            {BRANCHES.map((b, i) => (
              <div className={"col-lg-4 col-md-12" + (i < 2 ? " md-mb-30" : "")} key={b.name}>
                <div className="rs-contact-wrap">
                  <div className="inner-part text-center"><h2 className="title2">{b.name}</h2></div>
                  <div className="address-item">
                    <div className="address-icon"><i className="flaticon-location" /></div>
                    <div className="address-text"><span className="label">Địa chỉ</span><span className="des">{b.address}</span></div>
                  </div>
                  <div className="address-item">
                    <div className="address-icon"><i className="flaticon-call" /></div>
                    <div className="address-text"><span className="label">Hotline</span><span className="des"><a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a></span></div>
                  </div>
                  <div className="address-item">
                    <div className="address-icon"><i className="flaticon-email" /></div>
                    <div className="address-text"><span className="label">Email</span><span className="des"><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rs-quick-contact">
            <div className="inner-part text-center mb-50">
              <h2 className="title mb-15">Gửi Thông Tin Cho VIETGEN</h2>
              <p>Để lại thông tin, tư vấn viên sẽ liên hệ trong thời gian sớm nhất.</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
      <Newsletter />
    </>
  );
}
