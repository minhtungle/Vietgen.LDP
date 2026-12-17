import PageHeader from "@/components/PageHeader";
import ChuongTrinhHocSidebar from "@/components/ChuongTrinhHocSidebar";
import { CollapseToggle, Collapse } from "@/components/ui/Collapse";

export default function IeltsPage() {
  return (
    <>
      <PageHeader title="Chương trình học" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <ChuongTrinhHocSidebar active="tienganh_ielts" />
            </div>
            <div className="col-xl-8 col-lg-8">
              <div className="content-inner-page">
                <div
                  className="accordion accordion-group accordion-classic"
                  id="construction-accordion-ielts"
                >
                  <div className="card">
                    <div className="card-header p-0 bg-transparent" id="heading_lv1">
                      <h2 className="mb-0">
                        <CollapseToggle
                          target="ielts_collapse_lv1"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 Lộ trình 0.0 ➡️ 3.0
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      defaultOpen
                      group="ielts_g1"
                      id="ielts_collapse_lv1"
                      aria-labelledby="heading_lv1"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 43 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>
                              Học phí: 390.000/buổi -{" "}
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
                              id="construction-accordion-ielts_lv1_noidung"
                            >
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv1_noidung_1"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="ielts_collapse_lv1_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="ielts_g2"
                                  id="ielts_collapse_lv1_noidung_1"
                                  aria-labelledby="heading_lv1_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Hiểu được các câu, cụm từ đơn giản trong các tình huống giao
                                      tiếp thông thường.
                                    </p>
                                    <p>
                                      Nhận biết được các từ và cụm từ quen thuộc về bản thân, gia
                                      đình và môi trường xung quanh.
                                    </p>
                                    <p>
                                      Nắm bắt được ý chính và một số thông tin cụ thể trong các bài
                                      nghe ngắn và đơn giản.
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
                                      target="ielts_collapse_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g2"
                                  id="ielts_collapse_noidung_2"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Giao tiếp được bằng các câu, cụm từ đơn giản về bản thân, gia
                                      đình và những chủ đề quen thuộc.
                                    </p>
                                    <p>
                                      Trả lời được các câu hỏi ngắn và đơn giản về thông tin cá
                                      nhân.
                                    </p>
                                    <p>
                                      Trao đổi được các thông tin cơ bản trong các tình huống giao
                                      tiếp đơn giản.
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
                                      target="ielts_collapse_noidung_3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g2"
                                  id="ielts_collapse_noidung_3"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Đọc hiểu các câu, cụm từ và thông tin đơn giản trong các văn
                                      bản ngắn và quen thuộc.
                                    </p>
                                    <p>
                                      Xác định được các từ khóa và ý chính trong các văn bản đơn
                                      giản.
                                    </p>
                                    <p>
                                      Hiểu được các thông tin cơ bản như tên, địa chỉ, số điện thoại
                                      trong các văn bản đơn giản.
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
                                      target="ielts_collapse_noidung_4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g2"
                                  id="ielts_collapse_noidung_4"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Viết được các câu, cụm từ đơn giản để mô tả bản thân, gia đình
                                      và những chủ đề quen thuộc.
                                    </p>
                                    <p>Điền được thông tin cá nhân vào các đoạn văn đơn giản.</p>
                                    <p>Viết được các tin nhắn, email ngắn và đơn giản.</p>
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
                                  href="https://www.facebook.com/vietgeneducation"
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
                          target="ielts_collapse_lv2"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 LỘ TRÌNH 3.0 ➡️ 5.0
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="ielts_g1"
                      id="ielts_collapse_lv2"
                      aria-labelledby="heading_lv2"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 45 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>
                              Học phí: 390.000/buổi -{" "}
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
                              id="construction-accordion-ielts_lv2_noidung"
                            >
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv2_noidung_1"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="ielts_collapse_lv2_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="ielts_g3"
                                  id="ielts_collapse_lv2_noidung_1"
                                  aria-labelledby="heading_lv2_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Hiểu được phần lớn nội dung chính và một số chi tiết trong các
                                      đoạn nghe có chủ đề phổ biến.
                                    </p>
                                    <p>
                                      Nắm bắt được các ý chính và một số thông tin cụ thể trong các
                                      bài nghe về các chủ đề quen thuộc như gia đình, công việc,
                                      giáo dục, ...
                                    </p>
                                    <p>
                                      Có thể theo dõi và hiểu được các câu chuyện đơn giản, các
                                      thông báo và hướng dẫn rõ ràng.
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
                                      target="ielts_collapse_noidung_2__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g3"
                                  id="ielts_collapse_noidung_2__2"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Giao tiếp được một cách tương đối lưu loát về các chủ đề quen
                                      thuộc như gia đình, công việc, sở thích, ...
                                    </p>
                                    <p>
                                      Trình bày và giải thích được các ý tưởng và kinh nghiệm cá
                                      nhân một cách rõ ràng.
                                    </p>
                                    <p>
                                      Tham gia được vào các cuộc hội thoại đơn giản, ngắn về các chủ
                                      đề phổ biến.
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
                                      target="ielts_collapse_noidung_3__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g3"
                                  id="ielts_collapse_noidung_3__2"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Đọc hiểu được ý chính và một số thông tin cụ thể trong các
                                      loại văn bản ngắn và đơn giản như bài báo, email, thư tín, ...
                                    </p>
                                    <p>
                                      Xác định được các ý chính, ý supporting và một số chi tiết
                                      quan trọng trong các văn bản có chủ đề quen thuộc.
                                    </p>
                                    <p>
                                      Sử dụng các chiến lược đọc hiểu cơ bản như đoán ý, tìm từ khóa
                                      để hiểu được nội dung chính của văn bản.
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
                                      target="ielts_collapse_noidung_4__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g3"
                                  id="ielts_collapse_noidung_4__2"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Viết được các đoạn văn ngắn, liên kết logic về các chủ đề quen
                                      thuộc như gia đình, công việc, sở thích, ...
                                    </p>
                                    <p>
                                      Sử dụng được các cấu trúc ngữ pháp và từ vựng cơ bản một cách
                                      chính xác.
                                    </p>
                                    <p>
                                      Viết được các loại văn bản đơn giản như email, thư, báo cáo
                                      ngắn.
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
                                  href="https://www.facebook.com/vietgeneducation"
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
                          target="ielts_collapse_lv3"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 LỘ TRÌNH 5.0 ➡️ 6.0
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="ielts_g1"
                      id="ielts_collapse_lv3"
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
                            <p>Học phí: 420.000/buổi</p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-12 mt-5 mt-md-0">
                            <h3 className="column-title-small">️🎯 Kết quả đạt được</h3>
                            <div
                              className="accordion accordion-group accordion-classic"
                              id="construction-accordion-ielts_lv3_noidung"
                            >
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv3_noidung_1"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="ielts_collapse_lv3_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="ielts_g4"
                                  id="ielts_collapse_lv3_noidung_1"
                                  aria-labelledby="heading_lv3_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Hiểu các thông tin chính và một số chi tiết trong các bài nghe
                                      về các chủ đề quen thuộc liên quan đến công việc, học tập và
                                      cuộc sống thường ngày.
                                    </p>
                                    <p>Hiểu được các câu chuyện, tình huống và mô tả đơn giản.</p>
                                    <p>
                                      Nhận biết được các mối liên hệ logic, diễn biến sự việc và
                                      thông tin ngụ ý.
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
                                      target="ielts_collapse_noidung_2__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g4"
                                  id="ielts_collapse_noidung_2__3"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Giao tiếp linh hoạt trong các tình huống quen thuộc liên quan
                                      đến công việc, học tập và cuộc sống.
                                    </p>
                                    <p>
                                      Trình bày và phát triển các ý tưởng một cách logic và rõ ràng.
                                    </p>
                                    <p>Sử dụng vốn từ vựng và ngữ pháp phù hợp với chủ đề.</p>
                                    <p>Phản ứng và tương tác thích hợp trong các cuộc hội thoại.</p>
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
                                      target="ielts_collapse_noidung_3__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g4"
                                  id="ielts_collapse_noidung_3__3"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Đọc hiểu các văn bản thuộc các thể loại khác nhau về các chủ
                                      đề quen thuộc.
                                    </p>
                                    <p>
                                      Xác định được các ý chính, ý phụ và các chi tiết quan trọng.
                                    </p>
                                    <p>
                                      Hiểu được các mối liên hệ logic, quan hệ giữa các ý và các
                                      thông tin ngụ ý.
                                    </p>
                                    <p>Đoán được nghĩa của từ vựng từ ngữ cảnh.</p>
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
                                      target="ielts_collapse_noidung_4__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g4"
                                  id="ielts_collapse_noidung_4__3"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Viết được các đoạn văn có cấu trúc rõ ràng và liên kết chặt
                                      chẽ.
                                    </p>
                                    <p>Trình bày và phát triển các ý chính một cách logic.</p>
                                    <p>
                                      Sử dụng vốn từ vựng và ngữ pháp phù hợp với yêu cầu của bài
                                      viết.
                                    </p>
                                    <p>
                                      Thể hiện được quan điểm, lập luận và những phân tích đơn giản.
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
                                  href="https://www.facebook.com/vietgeneducation"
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
                          target="ielts_collapse_lv4"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 LỘ TRÌNH 6.0 ➡️ 7 +
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="ielts_g1"
                      id="ielts_collapse_lv4"
                      aria-labelledby="heading_lv4"
                    >
                      <div className="card-body">
                        <div className="row">
                          <div className="col-md-12 text-jusstify">
                            <p>Số buổi: 41 buổi, mỗi buổi 75 phút.</p>
                            <p>Hình thức: 1 kèm 1 - Skype/Zoom/Meet</p>
                            <p>
                              Lịch học: <span className="text-danger">Linh động 24/7</span>.
                            </p>
                            <p>Học phí: 440.000/buổi</p>
                          </div>
                        </div>
                        <div className="gap-20"></div>
                        <div className="row">
                          <div className="col-md-12 mt-5 mt-md-0">
                            <h3 className="column-title-small">️🎯 Kết quả đạt được</h3>
                            <div
                              className="accordion accordion-group accordion-classic"
                              id="construction-accordion-ielts_lv4_noidung"
                            >
                              <div className="card">
                                <div
                                  className="card-header p-0 bg-transparent"
                                  id="heading_lv4_noidung_1"
                                >
                                  <h2 className="mb-0">
                                    <CollapseToggle
                                      target="ielts_collapse_lv4_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="ielts_g5"
                                  id="ielts_collapse_lv4_noidung_1"
                                  aria-labelledby="heading_lv4_noidung_1"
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
                                      target="ielts_collapse_noidung_2__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g5"
                                  id="ielts_collapse_noidung_2__4"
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
                                      target="ielts_collapse_noidung_3__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g5"
                                  id="ielts_collapse_noidung_3__4"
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
                                      target="ielts_collapse_noidung_4__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="ielts_g5"
                                  id="ielts_collapse_noidung_4__4"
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
                                  href="https://www.facebook.com/vietgeneducation"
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
