import PageHeader from "@/components/PageHeader";
import ChuongTrinhHocSidebar from "@/components/ChuongTrinhHocSidebar";
import { CollapseToggle, Collapse } from "@/components/ui/Collapse";

export default function QuocTichPage() {
  return (
    <>
      <PageHeader title="Chương trình học" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <ChuongTrinhHocSidebar active="tienganh_quoc_tich" />
            </div>
            <div className="col-xl-8 col-lg-8">
              <div className="content-inner-page">
                <div
                  className="accordion accordion-group accordion-classic"
                  id="construction-accordion-giaotiep"
                >
                  <div className="card">
                    <div className="card-header p-0 bg-transparent" id="heading_lv1">
                      <h2 className="mb-0">
                        <CollapseToggle
                          target="quoc_tich_collapse_lv1"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 Lộ trình luyện đề
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      defaultOpen
                      group="quoc_tich_g1"
                      id="quoc_tich_collapse_lv1"
                      aria-labelledby="heading_lv1"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 36 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>
                              Học phí: 500.000/buổi -{" "}
                              <span className="text-danger">
                                chưa bao gồm các ưu đãi trong tháng
                              </span>{" "}
                              🎁.
                            </p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Khóa học custom cho từng học sinh (vì thông tin của mỗi người khác
                              nhau). Nội dung cơ bản của khóa như sau:
                            </p>
                            <p>
                              Chọn topic cho phần 1 với học viên, luyện các câu hỏi đáp theo topic
                              học viên chọn.
                            </p>
                            <p>
                              Thực hành hỏi đáp và cung cấp kiến thức từ vựng, ngữ pháp cơ bản cho
                              học viên với 6 topics của phần 2.
                            </p>
                          </div>
                        </div>
                        <div className="gap-40"></div>
                        <div className="call-to-action classic">
                          <div className="row align-items-center">
                            <div className="col-md-8 text-center text-md-left">
                              <div className="call-to-action-text">
                                <h3 className="action-title">Lộ trình này có phù hợp với bạn ?</h3>
                              </div>
                            </div>
                            <div className="col-md-4 text-center text-md-right mt-3 mt-md-0">
                              <div className="call-to-action-btn">
                                <a
                                  href="https://www.facebook.com/vietgenacademy"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn-primary"
                                >
                                  🔔 Nhận tư vấn
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Collapse>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
