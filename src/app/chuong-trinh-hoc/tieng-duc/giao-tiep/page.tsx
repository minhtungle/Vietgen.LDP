import PageHeader from "@/components/PageHeader";
import ChuongTrinhHocSidebar from "@/components/ChuongTrinhHocSidebar";
import { CollapseToggle, Collapse } from "@/components/ui/Collapse";

export default function GiaoTiepPage() {
  return (
    <>
      <PageHeader title="Chương trình học" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <ChuongTrinhHocSidebar active="tiengduc_giao_tiep" />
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
                          target="giao_tiep_collapse_lv1"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 GIAO TIẾP A1
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      defaultOpen
                      group="giao_tiep_g1"
                      id="giao_tiep_collapse_lv1"
                      aria-labelledby="heading_lv1"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 32 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>
                              Học phí: 450.000/buổi -{" "}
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
                              Đây là trình độ căn bản dành cho học viên vỡ lòng. Trong chương trình
                              này học viên sẽ được học:
                            </p>
                            <p>
                              <span className="text-danger">Từ vựng:</span> những từ vựng phổ biến
                              như đại từ nhân xưng, các câu chào hỏi thông thường các văn bản rất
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
                                      target="giao_tiep_collapse_lv1_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 16 (A1.1)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="giao_tiep_g2"
                                  id="giao_tiep_collapse_lv1_noidung_1"
                                  aria-labelledby="heading_lv1_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nắm được bảng chữ cái, quy tắc phát âm, ngữ điệu tự nhiên
                                      trong giao tiếp hàng ngày.
                                    </p>
                                    <p>
                                      Hiểu được ngữ pháp căn bản quan trọng như chia động từ,các từ
                                      để hỏi, …
                                    </p>
                                    <p>
                                      Đồng thời nghe hiểu cũng như tự diễn đạt được những mẫu câu
                                      thông dụng trong đời sống hàng ngày.
                                    </p>
                                    <p></p>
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
                                      target="giao_tiep_collapse_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 32 (A1.2)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g2"
                                  id="giao_tiep_collapse_noidung_2"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nắm được vốn từ vựng thông dụng nhất (khoảng 300 từ) thông qua
                                      các hình ảnh minh họa sinh động. <br /> Tự hình thành được các
                                      câu đơn để trình bày giới thiệu quan điểm, ý kiến cá nhân.{" "}
                                      <br /> Tăng khả năng nghe hiểu thông qua các bài nghe liên
                                      quan đến đời thường.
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
                          target="giao_tiep_collapse_lv2"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 GIAO TIẾP A2
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="giao_tiep_g1"
                      id="giao_tiep_collapse_lv2"
                      aria-labelledby="heading_lv2"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 38 buổi, mỗi buổi 75 phút.</p>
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
                              Đây là trình độ sơ cấp dành cho học viên vỡ lòng đã biết tiếng Đức. Ở
                              trình độ này học viên sẽ được học:
                            </p>
                            <p>
                              <span className="text-danger">Từ vựng:</span> đa dạng nhiều chủ đề hơn
                              tuy nhiên vẫn chỉ là những từ đơn cơ bản ít âm tiết, các đoạn văn ngắn
                              và đơn giản về các vấn đề quen thuộc trong công việc hoặc đời sống.
                            </p>
                            <p>
                              <span className="text-danger">Ngữ pháp:</span> chủ yếu sử dụng câu đơn
                              trong giao tiếp ngữ pháp cơ bản, diễn đạt được câu trả lời dài hơn,
                              đầy đủ thông tin, biết cách sử dụng từ nối, linh hoạt diễn đạt các câu
                              giao tiếp trong quá khứ, hiện tại, tương lai.
                            </p>
                            <p>
                              <span className="text-danger">Phát âm:</span> ôn luyện lại các âm khó
                              như r, s, sch, ...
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
                                      target="giao_tiep_collapse_lv2_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 19 (A2.1)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="giao_tiep_g3"
                                  id="giao_tiep_collapse_lv2_noidung_1"
                                  aria-labelledby="heading_lv2_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nắm vững các thể cách trong tiếng Đức (Nominativ, Akkusativ,
                                      Dativ, Genitiv), mở rộng vốn từ vựng về các chủ đề trong đời
                                      sống, đồng thời biết diễn đạt ý muốn bản thân một cách trôi
                                      chảy hơn.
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
                                      target="giao_tiep_collapse_lv2_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 38 (A2.2)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g3"
                                  id="giao_tiep_collapse_lv2_noidung_2"
                                  aria-labelledby="heading_lv2_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Tăng vốn từ vựng, biết cách sắp xếp các thứ tự từ trong câu,
                                      áp dụng được các cấu trúc câu phức tạp hơn.
                                    </p>
                                    <p>
                                      Phát triển kĩ năng nghe hiểu ở mức độ sơ cấp qua các tình
                                      huống trong đời sống.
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
                          target="giao_tiep_collapse_lv3"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 GIAO TIẾP B1
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="giao_tiep_g1"
                      id="giao_tiep_collapse_lv3"
                      aria-labelledby="heading_lv3"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 46 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>Học phí: 530.000/buổi</p>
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
                                      target="giao_tiep_collapse_lv3_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 18 (B1.1)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="giao_tiep_g4"
                                  id="giao_tiep_collapse_lv3_noidung_1"
                                  aria-labelledby="heading_lv3_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nắm vững ngữ pháp của các trình độ A1, A2, vận dụng được 1
                                      cách chủ động trong đời sống.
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
                                      target="giao_tiep_collapse_lv3_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Ngày 46 (B1.2)
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g4"
                                  id="giao_tiep_collapse_lv3_noidung_2"
                                  aria-labelledby="heading_lv3_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Hiểu được hầu hết các đoạn đối thoại đời thường, vận dụng linh
                                      hoạt từ mới, cấu trúc câu.
                                    </p>
                                    <p>
                                      Có thể vượt qua hầu hết các vấn đề giao tiếp khi đi du lịch,
                                      nói chuyện một cách tự nhiên trôi chảy.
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
