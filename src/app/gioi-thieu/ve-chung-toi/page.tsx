import PageHeader from "@/components/PageHeader";
import ThongKeSoLieu from "@/components/sections/ThongKeSoLieu";
import Slider from "@/components/ui/Slider";

export default function VeChungToiPage() {
  return (
    <>
      <PageHeader title="Giới thiệu" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-sm-12 p-4">
              <Slider variant="page" id="page-slider" className="page-slider small-bg">
                <div
                  className="item"
                  style={{ backgroundImage: "url(/images/team/meeting_1.jpg)" }}
                >
                  <div className="container">
                    <div className="box-slider-content">
                      <div className="box-slider-text">
                        <h2 className="box-slide-title">Lễ ký kết hợp đồng</h2>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="item"
                  style={{ backgroundImage: "url(/images/team/meeting_2.jpg)" }}
                >
                  <div className="container">
                    <div className="box-slider-content">
                      <div className="box-slider-text">
                        <h2 className="box-slide-title">Lễ ký kết hợp đồng</h2>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="item"
                  style={{ backgroundImage: "url(/images/team/meeting_3.jpg)" }}
                >
                  <div className="container">
                    <div className="box-slider-content">
                      <div className="box-slider-text">
                        <h2 className="box-slide-title">Lễ ký kết hợp đồng</h2>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="item"
                  style={{ backgroundImage: "url(/images/team/meeting_4.jpg)" }}
                >
                  <div className="container">
                    <div className="box-slider-content">
                      <div className="box-slider-text">
                        <h2 className="box-slide-title">Lễ ký kết hợp đồng</h2>
                      </div>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
            <div className="col-lg-6 col-sm-12 gioithieu-congty">
              <h4>🌏 Tầm nhìn</h4>
              <p>
                Bằng khát vọng tiên phong cùng chiến lược đầu tư bền vững, VIETGEN định hướng phát
                triển thành một tập đoàn đa sản phẩm giáo dục cho người Việt trên toàn cầu và trong
                nước. Không ngừng đổi mới, sáng tạo để kiến tạo hệ sinh thái các sản phẩm giáo dục
                chất lượng. Quyết tâm trở thành thương hiệu giảng dạy đáng tin của mọi thế hệ.
              </p>
              <h4>🔱 Sứ mệnh</h4>
              <blockquote>
                <p>
                  Đồng hành cùng người Việt trên khắp thế giới chinh phục ngoại ngữ - Giáo dục không
                  biên giới.
                </p>
              </blockquote>
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-12 gioithieu-congty">
              <h4>💎 Giá trị cốt lõi</h4>
              <blockquote>
                <p>
                  <span className="font-bold blue-text">VIET (VietNam):</span> VIETGEN tự hào lan
                  toả nét đẹp giá trị, tinh thần của người Việt. Luôn sáng tạo, chăm chỉ, vượt khó,
                  tương trợ giúp đỡ đồng bào trong và ngoài nước. <br />{" "}
                  <span className="font-bold yellow-text">G (Global):</span> VIETGEN luôn hướng tới
                  sống và làm việc đạt tiêu chuẩn công dân toàn cầu. Không ngừng nâng cao năng lực
                  để phụng sự khách hàng, các tổ chức xã hội với một chất lượng chuyên môn tốt nhất
                  và một trái tim nhiệt huyết nhất. <br />{" "}
                  <span className="font-bold yellow-text">E (Education):</span> VIETGEN luôn muốn
                  học hỏi thêm những điều mới dù là nhỏ nhất để góp phần nâng cao giá trị bản thân
                  theo thời gian. Không có thất bại, không có vấp ngã, tất cả chỉ là thêm một bài
                  học mới. <br /> <span className="font-bold yellow-text">N (Net):</span> VIETGEN
                  xoá nhoà đi khoảng cách về địa lý trong học tập. Hướng tới xây dựng mạng lưới dạy
                  ngôn ngữ cho cộng đồng người Việt trên toàn cầu.
                </p>
              </blockquote>
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-sm-12 col-md-4 gioithieu-congty">
              <h4>🔥 Tính cách thương hiệu</h4>
              <blockquote>
                <p>
                  Học Hỏi - Sáng Tạo <br /> Chủ Động - Nhiệt Huyết <br /> Trách Nhiệm - Tận Tâm{" "}
                  <br /> Tiên Phong - Kiến Tạo
                </p>
              </blockquote>
            </div>
            <div className="col-sm-12 col-md-4 gioithieu-congty">
              <h4>🔥 Triết lý làm việc</h4>
              <blockquote>
                <p>
                  Không tư lợi - Chỉ tập thể <br /> Không lý do - Chỉ kết quả <br /> Không đố kỵ -
                  Chỉ đoàn kết <br /> Mỗi ngày làm việc là một ngày vinh quang
                </p>
              </blockquote>
            </div>
            <div className="col-sm-12 col-md-4 gioithieu-congty">
              <h4>🔥 Triết lý kinh doanh</h4>
              <blockquote>
                <p>
                  Nhân viên là hạt nhân <br /> Khách hàng là tâm điểm <br /> Lãnh đạo là những tấm
                  gương <br /> Tập thể làm nên tất cả
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
      <ThongKeSoLieu />
      <section id="timeline-container" className="timeline-container">
        <div className="container">
          <Slider variant="banner" className="banner-carousel banner-carousel-1 mb-0">
            <div
              className="banner-carousel-item"
              style={{ backgroundImage: "url(/images/banner/banner5.png)", height: "550px" }}
            >
              <div className="slider-content">
                <div className="container h-100">
                  <div className="row align-items-center h-100">
                    <div className="col-md-12 text-center">
                      <h2 className="slide-title text-shadow" data-animation-in="slideInLeft">
                        2020 - 2021
                      </h2>
                      <h5
                        className="text-white text-justify"
                        data-animation-in="fadeIn"
                        style={{ padding: "0 5rem 0 5rem" }}
                      >
                        Xuất phát từ lớp học tự kèm cho các du học sinh nhằm nâng cao khả năng giao
                        tiếp Tiếng Anh cho nhau ở các nước Úc, Anh, Mỹ. Tháng 5/2020, group Cộng
                        đồng Người Việt ở nước ngoài học Tiếng Anh được ra đời, sáng lập bởi Thầy
                        Tùng, Cô Minh, và các du học sinh khác.
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="banner-carousel-item"
              style={{ backgroundImage: "url(/images/banner/banner4.png)", height: "550px" }}
            >
              <div className="slider-content">
                <div className="container h-100">
                  <div className="row align-items-center h-100">
                    <div className="col-md-12 text-center">
                      <h2 className="slide-title text-shadow" data-animation-in="slideInLeft">
                        2021 - 2022
                      </h2>
                      <h5
                        className="text-white text-justify"
                        data-animation-in="fadeIn"
                        style={{ padding: "0 5rem 0 5rem" }}
                      >
                        Ra đời khoá học tiếng Đức trực tuyến, áp dụng mô hình 1 giáo viên dạy cho 1
                        học viên. Nhận được sự tin tưởng và phản hồi tích cực từ cộng đồng người
                        Việt ở nước ngoài.
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="banner-carousel-item"
              style={{ backgroundImage: "url(/images/banner/banner5.png)", height: "550px" }}
            >
              <div className="slider-content">
                <div className="container h-100">
                  <div className="row align-items-center h-100">
                    <div className="col-md-12 text-center">
                      <h2 className="slide-title text-shadow" data-animation-in="slideInLeft">
                        2022 - 2023
                      </h2>
                      <h5
                        className="text-white text-justify"
                        data-animation-in="fadeIn"
                        style={{ padding: "0 5rem 0 5rem" }}
                      >
                        Không còn đơn thuần là các lớp học giao tiếp nữa, VIETGEN đã phát triển thêm
                        những sản phẩm khóa học đa dạng hơn đáp ứng nhu cầu của học viên. Các lớp
                        học luyện thi IELTS, TOEIC, CELPIP và các lớp ôn thi Quốc tịch Hoa Kỳ, Úc,
                        Đức cũng lần lượt ra đời.
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="banner-carousel-item"
              style={{ backgroundImage: "url(/images/banner/banner5.png)", height: "550px" }}
            >
              <div className="slider-content">
                <div className="container h-100">
                  <div className="row align-items-center h-100">
                    <div className="col-md-12 text-center">
                      <h2 className="slide-title text-shadow" data-animation-in="slideInLeft">
                        2023 - Nay
                      </h2>
                      <h5
                        className="text-white text-justify"
                        data-animation-in="fadeIn"
                        style={{ padding: "0 5rem 0 5rem" }}
                      >
                        Cán mốc 6730 học viên theo học các khóa Tiếng Anh, 9140 học viên theo học
                        các khóa Tiếng Đức trên 8 quốc gia và vùng lãnh thổ, bắt tay hợp tác đào tạo
                        cho 16 đơn vị lớn nhỏ.
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Slider>
        </div>
      </section>
      <section id="ts-team" className="ts-team" style={{ paddingTop: "0rem" }}>
        <div className="container">
          <div className="row text-center">
            <div className="col-lg-12">
              <h2 className="section-title">Đội ngũ giáo viên</h2>
              <h3 className="section-sub-title">Đạt chuẩn chất lượng quốc tế</h3>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <Slider variant="team" id="team-slide" className="team-slide">
                <div className="item">
                  <div className="ts-team-wrapper">
                    <div className="team-img-wrapper">
                      <img
                        loading="lazy"
                        className="w-100"
                        src="/images/giao_vien/giao_vien_1.png"
                        alt="team-img"
                      />
                    </div>
                    <div className="ts-team-content">
                      <h3 className="ts-name">Khúc Kiều Trang</h3>
                      <p className="ts-designation">IELTS 8.5</p>
                      <p className="ts-designation">
                        Học MA Communications tại University of Greenwich. <br /> – Sống tại London,
                        UK từ 2016 <br /> – Tốt nghiệp Sư phạm Tiếng Anh, 8 năm kinh nghiệm dạy
                        IELTS
                      </p>
                      <p className="ts-description">5 🌟</p>
                      <div className="team-social-icons">
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-facebook-f"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-twitter"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-google-plus"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="ts-team-wrapper">
                    <div className="team-img-wrapper">
                      <img
                        loading="lazy"
                        className="w-100"
                        src="/images/giao_vien/giao_vien_2.jpg"
                        alt="team-img"
                      />
                    </div>
                    <div className="ts-team-content">
                      <h3 className="ts-name">Nguyễn Quang Huy</h3>
                      <p className="ts-designation">C2 tiếng Đức &amp; IELTS 8.5</p>
                      <p className="ts-designation">
                        Thạc sĩ chuyên ngành Giáo dục Đại học với chuyên ngành tiếng Đức – Sinh sống
                        và giảng dạy tại Berlin 8 năm <br /> – Chuyên ôn thi giao tiếp và quốc tịch
                        Đức
                      </p>
                      <p className="ts-description">5 🌟</p>
                      <div className="team-social-icons">
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-facebook-f"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-twitter"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="ts-team-wrapper">
                    <div className="team-img-wrapper">
                      <img
                        loading="lazy"
                        className="w-100"
                        src="/images/giao_vien/giao_vien_3.png"
                        alt="team-img"
                      />
                    </div>
                    <div className="ts-team-content">
                      <h3 className="ts-name">Trần Lệ My</h3>
                      <p className="ts-designation">IELTS 8.0</p>
                      <p className="ts-designation">
                        Tốt nghiệp: Đại học Southern New Hampshire Mỹ, Đại học Ngoại ngữ, ĐH Quốc
                        gia Hà Nội - Sống và làm việc tại: New Hampshire, Mỹ <br /> - Chứng chỉ
                        giảng dạy ngôn ngữ TESOL <br /> - Có kinh nghiệm ôn thi Quốc Tịch Mỹ
                      </p>
                      <p className="ts-description">5 🌟</p>
                      <div className="team-social-icons">
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-twitter"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-google-plus"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="ts-team-wrapper">
                    <div className="team-img-wrapper">
                      <img
                        loading="lazy"
                        className="w-100"
                        src="/images/giao_vien/giao_vien_4.png"
                        alt="team-img"
                      />
                    </div>
                    <div className="ts-team-content">
                      <h3 className="ts-name">Trịnh Kiều Anh</h3>
                      <p className="ts-designation">C1 tiếng Đức &amp; 8.0 IELTS</p>
                      <p className="ts-designation">
                        Tốt nghiệp Master of TESOL, National Chiao Tung University, Taiwan <br /> -
                        Tốt nghiệp đại học Ngoại Thương <br /> - Có kinh nghiệm ôn Tiếng Anh và
                        Tiếng Đức giao tiếp 6 năm
                      </p>
                      <p className="ts-description">5 🌟</p>
                      <div className="team-social-icons">
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-facebook-f"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-twitter"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-google-plus"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="ts-team-wrapper">
                    <div className="team-img-wrapper">
                      <img
                        loading="lazy"
                        className="w-100"
                        src="/images/giao_vien/giao_vien_5.png"
                        alt="team-img"
                      />
                    </div>
                    <div className="ts-team-content">
                      <h3 className="ts-name">Trần Tuệ Minh</h3>
                      <p className="ts-designation">IELTS 8.5</p>
                      <p className="ts-designation">
                        - Tốt nghiệp MA TESOL tại Victoria University of Wellington, Đại học Hà Nội{" "}
                        <br /> - Kinh học tập và làm việc tại New Zealand 5 năm <br /> - Có kinh
                        nghiệm ôn thi IELTS, chuyên sâu Writing, Speaking
                      </p>
                      <p className="ts-description">5 🌟</p>
                      <div className="team-social-icons">
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-twitter"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-google-plus"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="ts-team-wrapper">
                    <div className="team-img-wrapper">
                      <img
                        loading="lazy"
                        className="w-100"
                        src="/images/giao_vien/giao_vien_6.png"
                        alt="team-img"
                      />
                    </div>
                    <div className="ts-team-content">
                      <h3 className="ts-name">Như Thạch Thảo</h3>
                      <p className="ts-designation">IELTS 9.0</p>
                      <p className="ts-designation">
                        – Từng học tại TCU Texas Christian University <br /> – Sống tại Fort Worth,
                        Texas <br /> – Tốt nghiệp Sư phạm Tiếng Anh, 10 năm kinh nghiệm dạy IELTS
                      </p>
                      <p className="ts-description">5 🌟</p>
                      <div className="team-social-icons">
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-facebook-f"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-twitter"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-google-plus"></i>
                        </a>{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
