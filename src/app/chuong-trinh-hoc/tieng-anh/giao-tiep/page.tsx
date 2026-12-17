import PageHeader from "@/components/PageHeader";
import ChuongTrinhHocSidebar from "@/components/ChuongTrinhHocSidebar";
import { CollapseToggle, Collapse } from "@/components/ui/Collapse";

export default function GiaoTiepPage() {
  return (
    <>
      <PageHeader title="Chương trình học" />
      <section id="giao_tiep" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <ChuongTrinhHocSidebar active="tienganh_giao_tiep" />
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
                          📣 GIAO TIẾP LEVEL 1 - MỚI BẮT ĐẦU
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
                          <div className="col-md-6 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Hiểu và sử dụng các cụm từ và cấu trúc câu đơn giản hàng ngày nhằm đáp
                              ứng những yêu cầu giao tiếp cụ thể.
                            </p>
                            <p>
                              Giới thiệu bản thân và người khác, hỏi người khác về thông tin cá nhân
                              của họ (ví dụ họ sống ở đâu, biết những gì, có khả năng làm được những
                              gì …).
                            </p>
                            <p>
                              Giao tiếp một cách đơn giản với người có tốc độ nói chậm rãi, rõ ràng
                              và sẵn sàng giúp đỡ trong việc diễn đạt ý kiến của mình.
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
                                      📌 Kỹ năng nghe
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
                                      Có thể nhận ra các từ quen thuộc và các cụm từ rất căn bản về
                                      bản thân, gia đình và môi trường xung quanh khi người nói nói
                                      rõ ràng và chậm rãi.
                                    </p>
                                    <p>
                                      Có vốn từ căn bản với các từ và cụm từ đơn giản miêu tả bản
                                      thân và người khác trong các tình huống cụ thể.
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
                                      target="giao_tiep_collapse_noidung_2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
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
                                      Có thể tương tác một cách đơn giản khi người nghe sẵn lòng
                                      nhắc lại, nói rõ ràng, chậm rãi và hỗ trợ diễn đạt ý.
                                    </p>
                                    <p>
                                      Có thể hỏi và trả lời các câu hỏi đơn giản về những chủ đề
                                      quen thuộc, ví dụ như nơi ở, những người quen biết, trang
                                      phục, đồ ăn, thức uống, thời tiết, sở thích, mua bán, đặt
                                      phòng khách sạn, gọi món trong nhà hàng, hỏi đường ...
                                    </p>
                                    <p>
                                      Khi nói có thể ngập ngừng, lúng túng để tìm cách diễn đạt đúng
                                      ý cần nói, có thể còn mắc lỗi ngữ pháp, từ vựng.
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
                                      target="giao_tiep_collapse_noidung_3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g2"
                                  id="giao_tiep_collapse_noidung_3"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Hiểu được những tên gọi quen thuộc, từ vựng và những câu rất
                                      đơn giản, ví dụ như trên các thông báo, biển quảng cáo, poster
                                      hoặc catalog.
                                    </p>
                                    <p>
                                      Hiểu được nội dung các tài liệu, lời mô tả đơn giản, nhất là
                                      khi có hình ảnh minh họa kèm theo.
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
                                      target="giao_tiep_collapse_noidung_4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g2"
                                  id="giao_tiep_collapse_noidung_4"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Viết được các nội dung ngắn gọn, đơn giản như bưu thiếp, thiệp
                                      chúc mừng.
                                    </p>
                                    <p>
                                      Điền vào các bản đăng ký thông tin cá nhân (tên, quốc tịch,
                                      địa chỉ…) ví dụ như khi đặt phòng khách sạn.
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
                          📣 GIAO TIẾP LEVEL 2 - CƠ BẢN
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
                          <div className="col-md-6 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Hiểu các câu và cách diễn đạt thường dùng về các lĩnh vực có liên quan
                              trực tiếp đến bản thân (ví dụ: thông tin cơ bản về cá nhân và gia
                              đình).
                            </p>
                            <p>
                              Có thể giao tiếp đơn giản, thực hiện các yêu cầu cơ bản và nắm bắt
                              được thông tin khi giao tiếp trong các bối cảnh quen thuộc.
                            </p>
                            <p>
                              Có thể sử dụng những thuật ngữ đơn giản để mô tả về các vấn đề trong
                              quá khứ, môi trường và các vấn đề liên quan đến nhu cầu trước mắt của
                              mình.
                            </p>
                            <p>
                              Có thể dùng từ vựng đơn giản để miêu tả những nhu cầu cấp bách, xin
                              trợ giúp y tế.
                            </p>
                            <p>
                              Có thể giao tiếp và hiểu được các chủ đề như kỳ nghỉ, trang phục, phim
                              ảnh, hoạt động giải trí, mua sắm, địa điểm yêu thích, việc làm, ...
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
                                      📌 Kỹ năng nghe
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
                                      Nghe hiểu các cụm từ và các biểu đạt thông dụng liên quan đến
                                      bản thân.
                                    </p>
                                    <p>
                                      Có thể nghe được ý chính trong các thông báo, tin nhắn ngắn
                                      gọn, đơn giản và có nội dung thông tin rõ ràng.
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
                                      target="giao_tiep_collapse_noidung_2__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g3"
                                  id="giao_tiep_collapse_noidung_2__2"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể thực hiện các cuộc đối thoại ngắn, sử dụng các mẫu câu
                                      đơn giản trong các tình huống quen thuộc hoặc các sự việc diễn
                                      ra hàng ngày.
                                    </p>
                                    <p>
                                      Có thể nói về các chủ đề quen thuộc như bộ phim ưa thích, hoạt
                                      động giải trí cuối tuần, kể những câu chuyện hay ...
                                    </p>
                                    <p>
                                      Khi nói có thể có một chút ngập ngừng khi tìm cách diễn đạt
                                      đúng ý cần nói, vẫn có thể mắc lỗi ngữ pháp.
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
                                      target="giao_tiep_collapse_noidung_3__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g3"
                                  id="giao_tiep_collapse_noidung_3__2"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>Có thể đọc những văn bản ngắn gọn, đơn giản.</p>
                                    <p>
                                      Có thể tìm được thông tin cụ thể trong các văn bản thường ngày
                                      như quảng cáo, thực đơn, thời gian biểu, thư cá nhân có nội
                                      dung ngắn gọn.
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
                                      target="giao_tiep_collapse_noidung_4__2"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g3"
                                  id="giao_tiep_collapse_noidung_4__2"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể viết các ghi chú và lời nhắn ngắn gọn, đơn giản liên
                                      quan đến các như cầu trực tiếp của bản thân.
                                    </p>
                                    <p>
                                      Có thể viết thư có nội dung đơn giản, ví dụ như để cảm ơn ai
                                      vì điều gì.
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
                          📣 GIAO TIẾP LEVEL 3 - NÂNG CAO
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
                          <div className="col-md-6 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Có đủ ngôn ngữ để diễn đạt về các chủ đề thông dụng ở công việc, gia
                              đình, những sở thích cá nhân hay khi du lịch nhưng vẫn có sự ngập
                              ngừng và nói lặp lại hoặc vòng quanh.
                            </p>
                            <p>
                              Sử dụng hợp lý, chính xác vốn từ và những mẫu câu quen thuộc đi kèm
                              với nhiều tình huống có thể đoán trước được.
                            </p>
                            <p>
                              Có thể trình bày dễ hiểu, dù vẫn có những quãng dừng rõ ràng để phân
                              tích từ vựng và ngữ pháp, nhất là đối với những đoạn hội thoại tự do.
                            </p>
                            <p>
                              Có khả năng bắt đầu, duy trì và kết thúc những cuộc trò chuyện trực
                              tiếp về những chủ đề quen thuộc hoặc những thứ bạn quan tâm. Có thể
                              lặp lại một phần những gì người khác nói để xác nhận những cách hiểu
                              chung.
                            </p>
                            <p>
                              Có thể liên kết một chuỗi những yếu tố ngắn, rời rạc, đơn giản một
                              cách mạch lạc, phối hợp các thành tố trở nên trơn tru.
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
                                      📌 Kỹ năng nghe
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
                                      Nghe hiểu được ý chính khi người nói trình bày các vấn đề quen
                                      thuộc.
                                    </p>
                                    <p>
                                      Nghe hiểu nội dung chính của các chương trình tiếng Anh trên
                                      TV và đài phát thanh về các vấn đề đương thời, hoặc chủ đề
                                      liên quan đến cá nhân, công việc ở tốc độ tương đối chậm và
                                      rõ.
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
                                      target="giao_tiep_collapse_noidung_2__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g4"
                                  id="giao_tiep_collapse_noidung_2__3"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể xử lý hầu hết các tình huống phát sinh khi đi du lịch ở
                                      nước nói tiếng Anh.
                                    </p>
                                    <p>
                                      Có thể tham gia các cuộc hội thoại về các chủ đề quen thuộc
                                      như sở thích, hoạt động hàng ngày, gia đình, công việc, thông
                                      tin thời sự …. mà không cần chuẩn bị về mặt ngôn ngữ.
                                    </p>
                                    <p>
                                      Có thể miêu tả trải nghiệm, cảm xúc, hy vọng, ước muốn của bản
                                      thân, kể chuyện hoặc tóm tắt nội dung sách.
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
                                      target="giao_tiep_collapse_noidung_3__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g4"
                                  id="giao_tiep_collapse_noidung_3__3"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể hiểu những văn bản bao gồm từ vựng thông dụng hoặc liên
                                      quan đến công việc.
                                    </p>
                                    <p>
                                      Có thể hiểu được lời miêu tả các sự kiện, cảm xúc và mong muốn
                                      trong thư từ cá nhân.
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
                                      target="giao_tiep_collapse_noidung_4__3"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g4"
                                  id="giao_tiep_collapse_noidung_4__3"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể viết thư từ cá nhân miêu tả trải nghiệm hoặc ấn tượng
                                      của bản thân.
                                    </p>
                                    <p>
                                      Có khả năng viết về một câu chuyện, những bài luận đơn giản,
                                      ngắn gọn về các chủ đề thuộc mối quan tâm cá nhân.
                                    </p>
                                    <p>
                                      Có thể viết những báo cáo rất ngắn gọn và trình bày lý do cho
                                      những kiến nghị đưa ra trong báo cáo.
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
                          target="giao_tiep_collapse_lv4"
                          className="btn btn-block text-left collapsed"
                          type="button"
                        >
                          📣 GIAO TIẾP LEVEL 4 - SIÊU NHÂN
                        </CollapseToggle>
                      </h2>
                    </div>
                    <Collapse
                      group="giao_tiep_g1"
                      id="giao_tiep_collapse_lv4"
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
                          <div className="col-md-6 text-jusstify">
                            <h3 className="column-title-small">📚 Nội dung</h3>
                            <p>
                              Có một phạm vi ngôn ngữ đủ để có thể đưa ra các mô tả rõ ràng, thể
                              hiện quan điểm về hầu hết các chủ đề chung, tổng quát, mà không gặp
                              khó khăn về từ vựng, có thể sử dụng một số dạng câu phức tạp.
                            </p>
                            <p>
                              Có sự thông thạo ngữ pháp tương đối cao. Không mắc nhiều lỗi có thể
                              dẫn đến sự hiểu sai và có thể tự sửa hầu hết các lỗi của bản thân.
                            </p>
                            <p>
                              Có thể nói các câu dài với nhịp độ khá đều; mặc dù đôi khi vẫn do dự
                              khi tìm kiếm các mẫu câu và cách diễn đạt và vẫn có những quãng dừng
                              dài.
                            </p>
                            <p>
                              Có thể thuyết trình, có thể mở đầu và kết thúc cuộc trò chuyện, dù
                              không phải lúc nào cũng trơn tru. Có thể dễ dàng thảo luận các chủ đề
                              căn bản, hoặc mời người khác vào trò chuyện.
                            </p>
                            <p>
                              Có thể sử dụng một cách mạch lạc (về mặt ngữ pháp và từ vựng) những từ
                              nối để tạo thành những đoạn trình bày rõ ràng, dễ hiểu, dù đôi lúc vẫn
                              có những đoạn thay đổi thất thường.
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
                                      target="giao_tiep_collapse_lv4_noidung_1"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nghe
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  defaultOpen
                                  group="giao_tiep_g5"
                                  id="giao_tiep_collapse_lv4_noidung_1"
                                  aria-labelledby="heading_lv4_noidung_1"
                                >
                                  <div className="card-body">
                                    <p>
                                      Nghe hiểu được ý chính khi người nói trình bày các vấn đề quen
                                      thuộc.
                                    </p>
                                    <p>Nghe hiểu hầu hết các bản tin thời sự.</p>
                                    <p>Nghe hiểu phần lớn các bộ phim nói giọng tiêu chuẩn.</p>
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
                                      target="giao_tiep_collapse_noidung_2__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng nói
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g5"
                                  id="giao_tiep_collapse_noidung_2__4"
                                  aria-labelledby="heading_noidung_2"
                                >
                                  <div className="card-body">
                                    <p>Có thể tương tác trôi chảy và liền mạch với người bản xứ.</p>
                                    <p>
                                      Có thể tham gia thảo luận sôi nổi các chủ đề quen thuộc, trình
                                      bày, giải thích và bảo vệ quan điểm cá nhân.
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
                                      target="giao_tiep_collapse_noidung_3__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng đọc
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g5"
                                  id="giao_tiep_collapse_noidung_3__4"
                                  aria-labelledby="heading_noidung_3"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể đọc các bài báo và báo cáo liên quan đến các vấn đề
                                      đương thời mà tác giả trình bày ở một khía cạnh nhất định.
                                    </p>
                                    <p>Có thể đọc hiểu tác tác phẩm văn học đương thời.</p>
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
                                      target="giao_tiep_collapse_noidung_4__4"
                                      className="btn btn-block text-left"
                                      type="button"
                                    >
                                      📌 Kỹ năng viết
                                    </CollapseToggle>
                                  </h2>
                                </div>
                                <Collapse
                                  group="giao_tiep_g5"
                                  id="giao_tiep_collapse_noidung_4__4"
                                  aria-labelledby="heading_noidung_4"
                                >
                                  <div className="card-body">
                                    <p>
                                      Có thể viết thư từ, tin nhắn cho bạn bè, đồng nghiệp miêu tả
                                      những sự kiện hoặc trải nghiệm của bản thân, hay trao đổi
                                      thông tin.
                                    </p>
                                    <p>
                                      Có thể viết các văn bản ngắn về các chủ đề quen thuộc, kể lại
                                      những sự việc, ví dụ như một chuyến du lịch.
                                    </p>
                                    <p>
                                      Có thể viết các bức thư ngắn có văn phong trang trọng để yêu
                                      cầu hoặc cung cấp thông tin.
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
