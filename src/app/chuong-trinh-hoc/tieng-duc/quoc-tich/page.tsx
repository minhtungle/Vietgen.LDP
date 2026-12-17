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
              <ChuongTrinhHocSidebar active="tiengduc_quoc_tich" />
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
                          📣 Lộ trình ôn thi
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
                            <p>Số buổi: 15 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>
                              Học phí: 470.000/buổi -{" "}
                              <span className="text-danger">
                                chưa bao gồm các ưu đãi trong tháng
                              </span>{" "}
                              🎁.
                            </p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-6 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Học viên sẽ được ôn tập lại các mảng ngữ pháp, đi sâu vào các vấn đề
                              thực chiến có trong đề thi. Đồng thời được ôn tập, làm các mẫu đề thi
                              gần nhất với các đề thi thực tế.
                            </p>
                            <p>
                              Bên cạnh đó hv được trải nghiệm 1 buổi mô phòng kì thi thực tế để bản
                              thân hình dung quá trình của kì thi diễn ra như thế nào, cũng như chủ
                              động làm chủ thời gian trong quá trình làm bài thi.
                            </p>
                          </div>
                          <div className="col-md-6 mt-5 mt-md-0">
                            <h3 className="column-title-small">️🎯 Kết quả đạt được</h3>
                            <div
                              className="accordion accordion-group accordion-classic"
                              id="construction-accordion-giaotiep_lv1_noidung"
                            >
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv1_noidung_1"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="quoc_tich_collapse_lv1_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 5
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="quoc_tich_g2"
                                  id="quoc_tich_collapse_lv1_noidung_1"
                                  aria-labelledby="heading_lv1_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Ôn lại các mảng ngữ pháp, hiểu rõ các vấn đề ngữ pháp còn đang
                                      khúc mắc.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_2"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="quoc_tich_collapse_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 15
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="quoc_tich_g2"
                                  id="quoc_tich_collapse_noidung_2"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Chủ động giải được hầu hết các mẫu đề thi, đạt được tối thiểu
                                      điểm để đỗ cho các chứng chỉ.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                            </div>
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
                  <div className="card">
                    <div className="card-header p-0 bg-transparent" id="heading_lv2">
                      <h2 className="mb-0">
                        <CollapseToggle
                          target="quoc_tich_collapse_lv2"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 Lộ trình quốc tịch
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="quoc_tich_g1"
                      id="quoc_tich_collapse_lv2"
                      aria-labelledby="heading_lv2"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 15 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>
                              Học phí: 470.000/buổi -{" "}
                              <span className="text-danger">
                                chưa bao gồm các ưu đãi trong tháng
                              </span>{" "}
                              🎁.
                            </p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-6 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Học viên sẽ được học các mẫu câu hỏi thường gặp khi đi gia hạn, đồng
                              thời được hướng dẫn các vấn đề liên quan đến cách chuẩn bị hồ sơ.
                            </p>
                            <p>
                              Bên cạnh đó được giải đáp các câu hỏi trong bộ đề Leben in
                              Deutschland.
                            </p>
                          </div>
                          <div className="col-md-6 mt-5 mt-md-0">
                            <h3 className="column-title-small">️🎯 Kết quả đạt được</h3>
                            <div
                              className="accordion accordion-group accordion-classic"
                              id="construction-accordion-giaotiep_lv2_noidung"
                            >
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv2_noidung_1"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="quoc_tich_collapse_lv2_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 15
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="quoc_tich_g3"
                                  id="quoc_tich_collapse_lv2_noidung_1"
                                  aria-labelledby="heading_lv2_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Chủ động trả lời được các câu hỏi mà sở ngoại kiều đặt ra,
                                      không còn gặp trở ngại khi lên gặp sở ngoại kiều.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                            </div>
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
