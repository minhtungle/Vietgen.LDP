import PageHeader from "@/components/PageHeader";
import ChuongTrinhHocSidebar from "@/components/ChuongTrinhHocSidebar";
import { CollapseToggle, Collapse } from "@/components/ui/Collapse";

export default function CelpipPage() {
  return (
    <>
      <PageHeader title="Chương trình học" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <ChuongTrinhHocSidebar active="tienganh_celpip" />
            </div>
            <div className="col-xl-8 col-lg-8">
              <div className="content-inner-page">
                <div
                  className="accordion accordion-group accordion-classic"
                  id="construction-accordion-giaotiep"
                >
                  <div className="card">
                    <div className="card-header p-0 bg-transparent" id="heading_lv0">
                      <h2 className="mb-0">
                        <CollapseToggle
                          target="celpip_collapse_lv0"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 LỘ TRÌNH CLB 0 ➡️ CLB 2
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      defaultOpen
                      group="celpip_g1"
                      id="celpip_collapse_lv0"
                      aria-labelledby="heading_lv0"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 20 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>
                              Học phí: 340.000/buổi -{" "}
                              <span className="text-danger">
                                chưa bao gồm các ưu đãi trong tháng
                              </span>{" "}
                              🎁.
                            </p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-12 mt-5 mt-md-0">
                            <h3 className="column-title-small">️🎯 Kết quả đạt được</h3>
                            <div className="card">
                              <div
                                className="card-header p-0 bg-transparent"
                                id="heading_lv0_noidung_1"
                              >
                                <h2 className="mb-0">
                                  <CollapseToggle
                                    target="celpip_collapse_lv0_noidung_1"
                                    className="btn btn-block text-left"
                                    type="button"
                                  >
                                    📌 Từ vựng cơ bản
                                  </CollapseToggle>
                                </h2>
                              </div>
                              <Collapse
                                defaultOpen
                                id="celpip_collapse_lv0_noidung_1"
                                aria-labelledby="heading_lv0_noidung_1"
                              >
                                <div className="card-body">
                                  <p>
                                    Mở rộng vốn từ vựng cơ bản liên quan đến các chủ đề thông dụng
                                    như gia đình, công việc, du lịch, mua sắm, thể thao, ...
                                  </p>
                                  <p>
                                    Nắm vững các từ ngữ thông dụng, cũng như các từ đồng nghĩa, gần
                                    nghĩa.
                                  </p>
                                  <p>
                                    Làm quen với các từ vựng học thuật và chuyên ngành cần thiết.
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
                                    target="celpip_collapse_noidung_2"
                                    className="btn btn-block text-left"
                                    type="button"
                                  >
                                    📌 Ngữ pháp nền tảng
                                  </CollapseToggle>
                                </h2>
                              </div>
                              <Collapse
                                id="celpip_collapse_noidung_2"
                                aria-labelledby="heading_noidung_2"
                              >
                                <div className="card-body">
                                  <p>
                                    Ôn tập kỹ các thì của động từ (hiện tại, quá khứ, tương lai)
                                  </p>
                                  <p>
                                    Hiểu rõ cấu trúc của các thành phần ngữ pháp như danh từ, động
                                    từ, tính từ, trạng từ.
                                  </p>
                                  <p>
                                    Luyện tập sử dụng đúng ngữ pháp trong các bài viết và bài nói.
                                  </p>
                                </div>
                              </Collapse>
                            </div>
                            <div className="card">
                              <div
                                className="card-header p-0 bg-transparent"
                                id="heading_noidung_3"
                              >
                                <h2 className="mb-0">
                                  <CollapseToggle
                                    target="celpip_collapse_noidung_3"
                                    className="btn btn-block text-left"
                                    type="button"
                                  >
                                    📌 Chiến lược và kỹ năng
                                  </CollapseToggle>
                                </h2>
                              </div>
                              <Collapse
                                id="celpip_collapse_noidung_3"
                                aria-labelledby="heading_noidung_3"
                              >
                                <div className="card-body">
                                  <p>
                                    Rèn luyện kỹ năng đọc hiểu, nghe hiểu, viết và nói tiếng Anh ở
                                    mức độ cơ bản.
                                  </p>
                                  <p>
                                    Tập làm quen với các dạng câu hỏi và bài tập điển hình trong kỳ
                                    thi CELPIP.
                                  </p>
                                  <p>
                                    Học cách sử dụng từ điển, tra cứu từ vựng và ngữ pháp một cách
                                    hiệu quả.
                                  </p>
                                  <p>
                                    Phát triển kỹ năng quản lý thời gian, tập trung và tự tin trong
                                    quá trình làm bài.
                                  </p>
                                </div>
                              </Collapse>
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
                    <div className="card-header p-0 bg-transparent" id="heading_lv1">
                      <h2 className="mb-0">
                        <CollapseToggle
                          target="celpip_collapse_lv1"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 LỘ TRÌNH CLB 0 ➡️ CLB 2
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="celpip_g1"
                      id="celpip_collapse_lv1"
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
                              Học phí: 340.000/buổi -{" "}
                              <span className="text-danger">
                                chưa bao gồm các ưu đãi trong tháng
                              </span>{" "}
                              🎁.
                            </p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-12 mt-5 mt-md-0">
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
                                      target="celpip_collapse_lv1_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  id="celpip_collapse_lv1_noidung_1"
                                  aria-labelledby="heading_lv1_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể hiểu được các câu hỏi, chỉ dẫn và thông tin cơ bản
                                      trong các đoạn nghe đơn giản.
                                    </p>
                                    <p>
                                      Nhận biết được các từ và cụm từ quen thuộc trong các tình
                                      huống giao tiếp hàng ngày.
                                    </p>
                                    <p>
                                      Có thể theo dõi và hiểu được các cuộc hội thoại ngắn, đơn giản
                                      về những chủ đề rất quen thuộc.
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
                                      target="celpip_collapse_noidung_2__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_2__2"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể giao tiếp được các câu hỏi và câu trả lời đơn giản về
                                      bản thân và cuộc sống hàng ngày.
                                    </p>
                                    <p>
                                      Trình bày được các thông tin cơ bản như tên, nghề nghiệp, sở
                                      thích.
                                    </p>
                                    <p>
                                      Tham gia được vào các cuộc hội thoại ngắn, đơn giản về những
                                      chủ đề rất quen thuộc.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_3"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="celpip_collapse_noidung_3__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_3__2"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể đọc hiểu các văn bản ngắn, đơn giản như biển báo, nhãn
                                      mác, thông báo.
                                    </p>
                                    <p>
                                      Xác định được các thông tin cơ bản và rõ ràng như tên, địa
                                      chỉ, số điện thoại trong các văn bản đơn giản.
                                    </p>
                                    <p>
                                      Có thể hiểu được ý chính của các đoạn văn ngắn và đơn giản về
                                      những chủ đề rất quen thuộc.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_4"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="celpip_collapse_noidung_4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_4"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể viết các câu đơn giản, ngắn gọn để diễn đạt thông tin
                                      cá nhân như tên, địa chỉ, nghề nghiệp.
                                    </p>
                                    <p>
                                      Viết được các thông điệp ngắn, đơn giản như ghi chú, tin nhắn,
                                      email.
                                    </p>
                                    <p>
                                      Sử dụng được một số từ vựng và cấu trúc ngữ pháp cơ bản một
                                      cách chính xác.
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
                          target="celpip_collapse_lv2"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 LỘ TRÌNH CLB 2 ➡️ CLB 4
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="celpip_g1"
                      id="celpip_collapse_lv2"
                      aria-labelledby="heading_lv2"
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
                              Học phí: 340.000/buổi -{" "}
                              <span className="text-danger">
                                chưa bao gồm các ưu đãi trong tháng
                              </span>{" "}
                              🎁.
                            </p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-12 mt-5 mt-md-0">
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
                                      target="celpip_collapse_lv2_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  id="celpip_collapse_lv2_noidung_1"
                                  aria-labelledby="heading_lv2_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Hiểu được các bài nghe về các chủ đề học thuật và chuyên môn,
                                      cũng như các cuộc thảo luận, diễn thuyết và các tình huống
                                      giao tiếp phức tạp.
                                    </p>
                                    <p>
                                      Xác định được các ý chính, các chi tiết quan trọng và các
                                      thông tin ngụ ý trong các bài nghe.
                                    </p>
                                    <p>
                                      Hiểu được các mối liên hệ logic, diễn biến sự việc và các yếu
                                      tố phi ngôn ngữ (như giọng điệu, cách diễn đạt)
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
                                      target="celpip_collapse_noidung_2__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_2__3"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Giao tiếp linh hoạt, lưu loát trong các tình huống học thuật,
                                      chuyên môn và xã hội phức tạp.
                                    </p>
                                    <p>
                                      Trình bày và phát triển các ý tưởng, lập luận một cách logic,
                                      rõ ràng và thuyết phục.
                                    </p>
                                    <p>
                                      Sử dụng vốn từ vựng, ngữ pháp và các chiến lược giao tiếp phù
                                      hợp với bối cảnh.
                                    </p>
                                    <p>
                                      Phản ứng và tương tác một cách linh hoạt trong các cuộc thảo
                                      luận.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_3"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="celpip_collapse_noidung_3__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_3__3"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Đọc hiểu các văn bản học thuật, chuyên môn và các loại văn bản
                                      phức tạp khác.
                                    </p>
                                    <p>
                                      Xác định được các ý chính, ý phụ, các luận điểm và các chi
                                      tiết quan trọng.
                                    </p>
                                    <p>
                                      Hiểu được các mối liên hệ logic, các lập luận và các thông tin
                                      ngụ ý trong văn bản.
                                    </p>
                                    <p>
                                      Đánh giá được các ý kiến, lập trường và quan điểm của tác giả.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_4"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="celpip_collapse_noidung_4__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_4__2"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Viết được các bài luận, báo cáo và tài liệu chuyên ngành có
                                      cấu trúc logic và phát triển ý một cách rõ ràng.
                                    </p>
                                    <p>
                                      Trình bày các luận điểm chính, cung cấp bằng chứng và phân
                                      tích sâu sắc.
                                    </p>
                                    <p>
                                      Sử dụng vốn từ vựng và ngữ pháp phức tạp một cách chính xác và
                                      thích hợp.
                                    </p>
                                    <p>
                                      Thể hiện được sự hiểu biết sâu sắc về chủ đề và khả năng phân
                                      tích, lập luận.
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
                          target="celpip_collapse_lv3"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 LỘ TRÌNH CLB 4 ➡️ CLB 6
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="celpip_g1"
                      id="celpip_collapse_lv3"
                      aria-labelledby="heading_lv3"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 39 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>Học phí: 400.000/buổi</p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-12 mt-5 mt-md-0">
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
                                      target="celpip_collapse_lv3_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  id="celpip_collapse_lv3_noidung_1"
                                  aria-labelledby="heading_lv3_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể hiểu được các thông tin phức tạp, chi tiết trong các
                                      bài nghe về nhiều chủ đề học thuật và chuyên môn.
                                    </p>
                                    <p>
                                      Nhận biết và hiểu được ý chính, mục đích, quan điểm, cảm xúc,
                                      giọng điệu và ngụ ý của người nói.
                                    </p>
                                    <p>
                                      Theo dõi và hiểu được các cuộc thảo luận, tranh luận, thuyết
                                      trình và các tình huống giao tiếp phức tạp.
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
                                      target="celpip_collapse_noidung_2__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_2__4"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Giao tiếp một cách lưu loát, chính xác trong các tình huống
                                      phức tạp liên quan đến học tập, nghề nghiệp và xã hội.
                                    </p>
                                    <p>
                                      Thuyết trình, tranh luận và thảo luận về các chủ đề học thuật,
                                      chuyên môn và xã hội một cách hiệu quả.
                                    </p>
                                    <p>
                                      Sử dụng được các chiến lược giao tiếp tinh vi như lập luận,
                                      đưa ra ví dụ, làm rõ ý kiến.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_3"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="celpip_collapse_noidung_3__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_3__4"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Đọc hiểu được các văn bản phức tạp và chuyên sâu như các báo
                                      cáo nghiên cứu, bài luận, tài liệu chuyên ngành.
                                    </p>
                                    <p>
                                      Xác định được các thông tin chính, chi tiết, ngụ ý và các lập
                                      luận trong các văn bản.
                                    </p>
                                    <p>
                                      Phân tích, đánh giá được ý chính, quan điểm, lập luận, bằng
                                      chứng và mục đích của tác giả.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_4"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="celpip_collapse_noidung_4__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_4__3"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Viết được các loại văn bản phức tạp như báo cáo, bài luận, bài
                                      nghiên cứu.
                                    </p>
                                    <p>
                                      Sử dụng được các cấu trúc câu, đoạn văn phức tạp, chính xác và
                                      phù hợp với mục đích.
                                    </p>
                                    <p>
                                      Trình bày ý tưởng một cách rõ ràng, logic, có sự phát triển và
                                      thuyết phục.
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
                          target="celpip_collapse_lv4"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 LỘ TRÌNH CLB 6 ➡️ CLB 8
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="celpip_g1"
                      id="celpip_collapse_lv4"
                      aria-labelledby="heading_lv4"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 39 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>Học phí: 430.000/buổi</p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-12 mt-5 mt-md-0">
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
                                      target="celpip_collapse_lv4_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  id="celpip_collapse_lv4_noidung_1"
                                  aria-labelledby="heading_lv4_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể hiểu và phân tích các thông tin phức tạp, chi tiết
                                      trong các bài nghe về nhiều chủ đề học thuật, chuyên môn và xã
                                      hội.
                                    </p>
                                    <p>
                                      Nhận biết và phân tích sâu các ý chính, mục đích, quan điểm,
                                      cảm xúc, giọng điệu và ngụ ý của người nói.
                                    </p>
                                    <p>
                                      Theo dõi và hiểu được các cuộc thảo luận, tranh luận, thuyết
                                      trình và các tình huống giao tiếp phức tạp, có tính phân tích
                                      và đánh giá.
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
                                      target="celpip_collapse_noidung_2__5"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_2__5"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Giao tiếp một cách lưu loát, chính xác và tinh tế trong các
                                      tình huống phức tạp liên quan đến học tập, nghề nghiệp và xã
                                      hội.
                                    </p>
                                    <p>
                                      Thuyết trình, tranh luận và thảo luận về các chủ đề học thuật,
                                      chuyên môn và xã hội một cách hiệu quả và có tính phân tích
                                      sâu.
                                    </p>
                                    <p>
                                      Sử dụng linh hoạt và tinh tế các chiến lược giao tiếp như lập
                                      luận, đưa ra ví dụ, làm rõ ý kiến, phản bác.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_3"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="celpip_collapse_noidung_3__5"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_3__5"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Đọc hiểu và phân tích các văn bản phức tạp và chuyên sâu như
                                      các bài báo khoa học, chính luận, tài liệu chuyên ngành.
                                    </p>
                                    <p>
                                      Xác định, phân tích và đánh giá các thông tin chính, chi tiết,
                                      ngụ ý và các lập luận trong các văn bản.
                                    </p>
                                    <p>
                                      Phân tích, đánh giá sâu ý chính, quan điểm, lập luận, bằng
                                      chứng và mục đích của tác giả.
                                    </p>
                                  </div>
                                </Collapse>
                              </div>
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_noidung_4"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="celpip_collapse_noidung_4__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  id="celpip_collapse_noidung_4__4"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Viết được các loại văn bản phức tạp và chuyên sâu như bài luận
                                      nghiên cứu, báo cáo chuyên môn, bài phân tích.
                                    </p>
                                    <p>
                                      Sử dụng linh hoạt các cấu trúc câu, đoạn văn phức tạp, chính
                                      xác và phù hợp với mục đích.
                                    </p>
                                    <p>
                                      Trình bày ý tưởng một cách rõ ràng, logic, có sự phát triển
                                      sâu sắc và thuyết phục.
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
