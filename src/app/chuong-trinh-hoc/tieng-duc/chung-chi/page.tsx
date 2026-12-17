import PageHeader from "@/components/PageHeader";
import ChuongTrinhHocSidebar from "@/components/ChuongTrinhHocSidebar";
import { CollapseToggle, Collapse } from "@/components/ui/Collapse";

export default function ChungChiPage() {
  return (
    <>
      <PageHeader title="Chương trình học" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <ChuongTrinhHocSidebar active="tiengduc_chung_chi" />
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
                          target="chung_chi_collapse_lv1"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 Lộ trình A1
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      defaultOpen
                      group="chung_chi_g1"
                      id="chung_chi_collapse_lv1"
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
                              Đây là trình độ căn bản dành cho học viên vỡ lòng. Ở trình độ này, học
                              viên được học:
                            </p>
                            <p>
                              <span className="text-danger">Từ vựng:</span> những từ vựng phổ biến
                              như đại từ nhân xưng, các câu chào hỏi thông thường, các văn bản rất
                              ngắn, đơn giản, từ và cụm từ quen thuộc và đọc lại theo yêu cầu.
                            </p>
                            <p>
                              <span className="text-danger">Ngữ pháp:</span> các câu đơn trong giao
                              tiếp, ngữ pháp cơ bản, cách sử dụng từ nối, linh hoạt diễn đạt các câu
                              giao tiếp trong quá khứ, hiện tại, tương lai.
                            </p>
                            <p>
                              <span className="text-danger">Phát âm:</span> bảng chữ cái, các quy
                              tắc phát âm của nguyên âm phụ âm.
                            </p>
                            <p>
                              Được làm quen các đề thi ở trình độ A1. Ở trình độ này đề thi Telc hay
                              goethe đều giống nhau.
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
                                      target="chung_chi_collapse_lv1_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 36 (A1.2)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="chung_chi_g2"
                                  id="chung_chi_collapse_lv1_noidung_1"
                                  aria-labelledby="heading_lv1_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nắm được các ngữ pháp một cách chắc chắn để bản thân vận dụng
                                      được vào quá trình đặt câu.
                                    </p>
                                    <p>
                                      Đọc hiểu được các đoạn văn cơ bản, mở rộng vốn từ để áp dụng
                                      vào việc viết tin nhắn ngắn cho người khác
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
                          target="chung_chi_collapse_lv2"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 Lộ trình A2
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="chung_chi_g1"
                      id="chung_chi_collapse_lv2"
                      aria-labelledby="heading_lv2"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 48 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1</p>
                            <p>
                              Lịch học: <span className="text-danger">Do học viên lựa chọn</span>.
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
                              Đây là trình độ sơ cấp dành cho học viên vỡ lòng đã biết tiếng Đức. Ở
                              trình độ này học viên sẽ được học:
                            </p>
                            <p>
                              <span className="text-danger">Từ vựng:</span> đa dạng nhiều chủ đề hơn
                              tuy nhiên vẫn chỉ là những từ đơn cơ bản ít âm tiết, các đoạn văn ngắn
                              và đơn giản về các vấn đề quen thuộc trong công việc hoặc đời sống.
                            </p>
                            <p>
                              <span className="text-danger">Ngữ pháp:</span> Chủ yếu sử dụng câu đơn
                              trong giao tiếp, ngữ pháp cơ bản, diễn đạt được câu trả lời dài hơn,
                              đầy đủ thông tin, biết cách sử dụng từ nối, linh hoạt diễn đạt các câu
                              giao tiếp trong quá khứ, hiện tại, tương lai.
                            </p>
                            <p>
                              <span className="text-danger">Phát âm:</span> ôn luyện lại các âm khó,
                              luyện đọc theo "zungenbrecher".
                            </p>
                            <p>
                              Được làm quen với các dạng đề thi tùy theo nhu cầu học viên (Goethe,
                              Telc, ...) ở trình độ A2.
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
                                      target="chung_chi_collapse_lv2_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 24 (A2.1)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="chung_chi_g3"
                                  id="chung_chi_collapse_lv2_noidung_1"
                                  aria-labelledby="heading_lv2_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nắm được các ngữ pháp phức tạp hơn, mở rộng vốn từ, có thể đọc
                                      hiểu các đoạn quảng cáo, biển báo, …
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv2_noidung_2"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="chung_chi_collapse_lv2_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 48 (A2.2)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="chung_chi_g3"
                                  id="chung_chi_collapse_lv2_noidung_2"
                                  aria-labelledby="heading_lv2_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Biết cách bày tỏ quan điểm ý kiến cá nhân, sử dụng các liên từ
                                      để hình thành được các câu văn trôi chảy có tính liên kết hơn.
                                      Đồng thời biết cách đặt câu hỏi để tìm hiểu sâu hơn các thông
                                      tin mà mình muốn biết.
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
                    <div className="card-header p-0 bg-transparent" id="heading_lv3">
                      <h2 className="mb-0">
                        <CollapseToggle
                          target="chung_chi_collapse_lv3"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 Lộ trình B1
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="chung_chi_g1"
                      id="chung_chi_collapse_lv3"
                      aria-labelledby="heading_lv3"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 60 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1</p>
                            <p>
                              Lịch học: <span className="text-danger">Do học viên lựa chọn</span>.
                            </p>
                            <p>Học phí: 470.000/buổi</p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-6 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Đây là trình độ trung cấp mà người học thể sử dụng tiếng Đức một cách
                              chủ động, độc lập. Ở trình độ này học viên được học:
                            </p>
                            <p>
                              <span className="text-danger">Từ vựng:</span> bổ sung thêm từ vựng
                              theo dang các cụm từ, danh động từ thay vì từ vựng đơn lẻ. Có đủ từ
                              vựng để có thể giao tiếp trong đời sống hàng ngày.
                            </p>
                            <p>
                              <span className="text-danger">Ngữ pháp:</span> đa dạng về ngữ pháp như
                              câu điều kiện, mệnh đề quan hệ, câu bị động, so sánh để nâng trình
                              diễn đạt ngôn ngữ sao cho tự nhiên và hay nhất. Được luyện cách diễn
                              đạt gần gũi với văn phong giao tiếp bản địa.
                            </p>
                            <p>
                              <span className="text-danger">Phát âm:</span> cách nhấn nhá, ngữ điệu
                              tự nhiên để nói được câu dài vẫn trôi chảy, lưu loát.
                            </p>
                            <p>
                              Làm quen các mẫu đề thi tùy theo nhu cầu của học viên (Goethe, Telc,
                              ECL, …) ở trình độ B1.
                            </p>
                          </div>
                          <div className="col-md-6 mt-5 mt-md-0">
                            <h3 className="column-title-small">️🎯 Kết quả đạt được</h3>
                            <div
                              className="accordion accordion-group accordion-classic"
                              id="construction-accordion-giaotiep_lv3_noidung"
                            >
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv3_noidung_1"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="chung_chi_collapse_lv3_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 30 (B1.1)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="chung_chi_g4"
                                  id="chung_chi_collapse_lv3_noidung_1"
                                  aria-labelledby="heading_lv3_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nắm được hầu hết các ngữ pháp chính để có thể bước đầu làm các
                                      đề thi mẫu.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv3_noidung_2"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="chung_chi_collapse_lv3_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 60 (B1.2)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="chung_chi_g4"
                                  id="chung_chi_collapse_lv3_noidung_2"
                                  aria-labelledby="heading_lv3_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Hiểu sâu các ngữ pháp cần thiết để vận dụng được vào trong đề
                                      thi. Có vốn từ nhất định để đọc hiểu được các văn bản dài và
                                      phức tạp hơn. Có thể sử dụng tiếng Đức một cách chủ động.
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
                    <div className="card-header p-0 bg-transparent" id="heading_lv4">
                      <h2 className="mb-0">
                        <CollapseToggle
                          target="chung_chi_collapse_lv4"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 Lộ trình B2
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="chung_chi_g1"
                      id="chung_chi_collapse_lv4"
                      aria-labelledby="heading_lv4"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 80 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1</p>
                            <p>
                              Lịch học: <span className="text-danger">Do học viên lựa chọn</span>.
                            </p>
                            <p>Học phí: 470.000/buổi</p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-6 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Đây là trình độ trung trung cấp mà người học gần như không gặp các vấn
                              đề với tiếng Đức. Ở trình độ này học viên được học:
                            </p>
                            <p>
                              <span className="text-danger">Từ vựng:</span> các từ mang tính chất
                              học thuật, chuyên môn liên quan đến những ngành nghề nhất định như
                              điều dưỡng, bệnh viện, môi trường, …
                            </p>
                            <p>
                              <span className="text-danger">Ngữ pháp:</span> học chuyên sâu vào các
                              tiền tố, hậu tố, cũng như các cấu trúc câu dài, tương đối phức tạp để
                              áp dụng vào các bài viết mang tính chất trang trọng, lịch sự hơn.
                            </p>
                            <p>
                              <span className="text-danger">Phát âm:</span> sửa các lỗi phát âm còn
                              thiếu sót, học tập cách nói của người bản xứ.
                            </p>
                            <p>
                              Làm quen với các đề thi tùy theo nhu cầu của học viên (Goethe, Telc,
                              …) ở trình độ B2.
                            </p>
                          </div>
                          <div className="col-md-6 mt-5 mt-md-0">
                            <h3 className="column-title-small">️🎯 Kết quả đạt được</h3>
                            <div
                              className="accordion accordion-group accordion-classic"
                              id="construction-accordion-giaotiep_lv4_noidung"
                            >
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv4_noidung_1"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="chung_chi_collapse_lv4_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 40 (B2.1)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="chung_chi_g5"
                                  id="chung_chi_collapse_lv4_noidung_1"
                                  aria-labelledby="heading_lv4_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nắm vững các ngữ pháp quan trọng từ trình độ A1 - B1, sử dụng
                                      tiếng Đức một cách chủ động thành thạo.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv4_noidung_2"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="chung_chi_collapse_lv4_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 80 (B2.2)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="chung_chi_g5"
                                  id="chung_chi_collapse_lv4_noidung_2"
                                  aria-labelledby="heading_lv4_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Hiểu và tư duy hầu hết mọi vấn đề, từ vựng bằng tiếng Đức thay
                                      vì thụ động dịch sang tiếng Việt. Có thể đọc hiểu các văn bản
                                      khó, có tính chuyên môn.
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
