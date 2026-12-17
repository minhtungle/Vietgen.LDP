import Link from "next/link";
import { CONTACT, FOOTER_LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer id="rs-footer" className="rs-footer">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-12 col-sm-12 footer-widget md-mb-50">
              <h4 className="widget-title">Khám Phá</h4>
              <ul className="site-map">
                {FOOTER_LINKS.explore.map((l) => (
                  <li key={l.to}>
                    <Link href={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-12 col-sm-12 footer-widget md-mb-50">
              <h4 className="widget-title">Chương Trình</h4>
              <ul className="site-map">
                {FOOTER_LINKS.programs.map((l) => (
                  <li key={l.to}>
                    <Link href={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-12 col-sm-12 footer-widget md-mb-50">
              <h4 className="widget-title">Cơ Sở</h4>
              <ul className="site-map">
                {FOOTER_LINKS.branches.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-12 col-sm-12 footer-widget">
              <h4 className="widget-title">Liên Hệ</h4>
              <ul className="address-widget">
                <li>
                  <i className="flaticon-location" />
                  <div className="desc">{CONTACT.locations}</div>
                </li>
                <li>
                  <i className="flaticon-call" />
                  <div className="desc">
                    <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
                  </div>
                </li>
                <li>
                  <i className="flaticon-email" />
                  <div className="desc">
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="row y-middle">
            <div className="col-lg-4 md-mb-20">
              <div className="footer-logo md-text-center">
                <Link href="/">
                  <img src="/assets/images/vstep/logo-horizontal-white.png" alt="VIETGEN" />
                </Link>
              </div>
            </div>
            <div className="col-lg-4 md-mb-20">
              <div className="copyright text-center md-text-start">
                <p>&copy; 2026 VIETGEN Language Education. All Rights Reserved.</p>
              </div>
            </div>
            <div className="col-lg-4 text-end md-text-start">
              <ul className="footer-social">
                <li>
                  <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className="fa fa-facebook" />
                  </a>
                </li>
                <li>
                  <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer" aria-label="Zalo">
                    <i className="fa fa-comments" />
                  </a>
                </li>
                <li>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    <i className="fa fa-whatsapp" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
