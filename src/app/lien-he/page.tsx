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
          <div className="ldp-contact-tiles">
            {[
              { icon: "fa-phone", label: "Hotline tư vấn", value: CONTACT.phone, href: `tel:${CONTACT.phoneRaw}`, note: "Gọi để được tư vấn ngay" },
              { icon: "fa-envelope-o", label: "Email tuyển sinh", value: CONTACT.email, href: `mailto:${CONTACT.email}`, note: "Gửi câu hỏi hoặc hồ sơ cần tư vấn" },
              { icon: "fa-comments-o", label: "Nhắn tin trực tiếp", value: "Zalo · Facebook", href: CONTACT.zalo, note: "Chat với tư vấn viên" },
            ].map((t) => (
              <a className="ldp-contact-tile" href={t.href} key={t.label} {...(t.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="ldp-contact-ico"><i className={`fa ${t.icon}`} aria-hidden="true" /></span>
                <span className="ldp-contact-txt">
                  <small>{t.label}</small>
                  <b>{t.value}</b>
                  <em>{t.note}</em>
                </span>
              </a>
            ))}
          </div>

          <div className="row ldp-contact-where">
            <div className="col-lg-5 md-mb-30">
              <h3 className="ldp-contact-h">Cơ sở &amp; hình thức học</h3>
              <ul className="ldp-branch-list">
                {BRANCHES.map((b, i) => (
                  <li key={b.name}>
                    <span className="ldp-branch-ico"><i className={`fa ${i === 2 ? "fa-laptop" : "fa-map-marker"}`} aria-hidden="true" /></span>
                    <div><b>{b.name}</b><span>{b.address}</span></div>
                  </li>
                ))}
              </ul>
              <p className="ldp-contact-note">Học viên ở bất kỳ đâu đều có thể học 1 kèm 1 trực tuyến. Đăng ký để được xếp lịch học thử.</p>
            </div>
            <div className="col-lg-7">
              <div className="ldp-contact-map">
                <iframe
                  title="Bản đồ VIETGEN"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=58+T%E1%BB%91+H%E1%BB%AFu,+H%C3%A0+%C4%90%C3%B4ng,+H%C3%A0+N%E1%BB%99i&output=embed"
                />
              </div>
            </div>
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
