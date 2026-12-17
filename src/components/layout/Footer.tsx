import { FACEBOOK_URL } from "@/lib/config";

const SOCIALS = [
  { label: "Facebook", icon: "fab fa-facebook-f" },
  { label: "Twitter", icon: "fab fa-twitter" },
  { label: "Instagram", icon: "fab fa-instagram" },
];

export default function Footer() {
  return (
    <footer id="footer" className="footer bg-overlay">
      <div className="footer-main">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-4 col-md-6 footer-widget footer-about">
              <h3 className="widget-title">Doanh nghiệp</h3>
              <img
                loading="lazy"
                width="200px"
                className="footer-logo"
                src="/images/footer-logo.png"
                alt="Constra"
              />
              <div className="footer-social">
                <ul>
                  {SOCIALS.map((s) => (
                    <li key={s.label}>
                      <a
                        href={FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                      >
                        <i className={s.icon}></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 footer-widget mt-5 mt-md-0">
              <h3 className="widget-title">Giờ làm việc</h3>
              <div className="working-hours text-justify">Tổng đài giải đáp mọi thắc mắc 24/7.</div>
            </div>

            <div className="col-lg-4 col-md-6 mt-5 mt-lg-0 footer-widget">
              <h3 className="widget-title">Liên hệ</h3>
              <ul className="list-arrow">
                <li>
                  <a href="mailto:tuyensinh@vietgeneducation.edu.vn">
                    📧 tuyensinh@vietgeneducation.edu.vn
                  </a>
                </li>
                <li>
                  <a href="mailto:tuyendung@vietgeneducation.edu.vn">
                    📧 tuyendung@vietgeneducation.edu.vn
                  </a>
                </li>
                <li>
                  <a href="/#">
                    🏢 Tầng 24 tòa văn phòng A3 - Chung cư Ecolife - 58 Tố Hữu - Nam Từ Liêm - Hà
                    Nội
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
