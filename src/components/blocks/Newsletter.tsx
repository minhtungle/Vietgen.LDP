import QuickSignup from "@/components/ui/QuickSignup";

/** Dải xanh "để lại số điện thoại" ở cuối trang (template `rs-newsletter`). */
export default function Newsletter({ title = "Đăng Ký Nhận Tư Vấn Lộ Trình", gray = false }: { title?: string; gray?: boolean }) {
  return (
    <div className={`rs-newsletter style1 ${gray ? "gray-bg" : ""} mb--90 sm-mb-0 sm-pb-70`}>
      <div className="container">
        <div className="newsletter-wrap">
          <div className="row y-middle">
            <div className="col-lg-6 col-md-12 md-mb-30">
              <div className="content-part">
                <div className="sec-title">
                  <div className="title-icon md-mb-15">
                    <img src="/assets/images/newsletter.png" alt="" />
                  </div>
                  <h2 className="title mb-0 white-color">{title}</h2>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <QuickSignup />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
