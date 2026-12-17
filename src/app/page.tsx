import Link from "next/link";
import ThongKeSoLieu from "@/components/sections/ThongKeSoLieu";
import ChuongTrinhHoc from "@/components/sections/ChuongTrinhHoc";
import CamNhanHocVien from "@/components/sections/CamNhanHocVien";
import CamNhanDoiTac from "@/components/sections/CamNhanDoiTac";
import Slider from "@/components/ui/Slider";
import { CollapseToggle, Collapse } from "@/components/ui/Collapse";

export default function HomePage() {
  return (
    <>
      <Slider variant="banner" className="banner-carousel banner-carousel-1 mb-0">
        <div
          className="banner-carousel-item"
          style={{ backgroundImage: "url(/images/banner/banner1.png)" }}
        >
          <div className="slider-content">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12 text-center">
                  <h2 className="slide-title text-shadow" data-animation-in="slideInLeft">
                    Hơn 4 năm kinh nghiệm đào tạo
                  </h2>
                  <h3 className="slide-sub-title" data-animation-in="slideInRight">
                    <span>Tiếng Anh</span> <span className="text-waring">-</span>{" "}
                    <span>Tiếng Đức</span>
                  </h3>
                  <p className="text-center" data-animation-in="slideInLeft" data-duration-in="1.2">
                    <Link
                      href="/chuong-trinh-hoc/tieng-anh/giao-tiep"
                      className="slider btn btn-primary"
                    >
                      Giao tiếp
                    </Link>{" "}
                    <Link
                      href="/chuong-trinh-hoc/tieng-anh/ielts"
                      className="slider btn btn-primary border"
                    >
                      Ôn thi chứng chỉ
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="banner-carousel-item"
          style={{ backgroundImage: "url(/images/banner/banner2.png)" }}
        >
          <div className="slider-content text-left">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12">
                  <h2 className="slide-title-box" data-animation-in="slideInDown">
                    Lộ trình thiết kế riêng từng học viên
                  </h2>
                  <h3 className="slide-title text-shadow" data-animation-in="fadeIn">
                    Đội ngũ giảng viên chuyên nghiệp
                  </h3>
                  <h3 className="slide-sub-title text-shadow" data-animation-in="slideInLeft">
                    Học trực tuyến 1 kèm 1
                  </h3>
                  <p data-animation-in="slideInRight">
                    <Link
                      href="/chuong-trinh-hoc/tieng-anh/giao-tiep"
                      className="slider btn btn-primary border"
                    >
                      Xem chi tiết
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="banner-carousel-item"
          style={{ backgroundImage: "url(/images/banner/banner3.png)" }}
        >
          <div className="slider-content text-right">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12">
                  <h2 className="slide-title text-shadow" data-animation-in="slideInDown">
                    🎁 Tặng bộ tài liệu tự ôn luyện
                  </h2>
                  <h3 className="slide-sub-title text-shadow" data-animation-in="fadeIn">
                    Học thử trải nghiệm
                  </h3>
                  <p
                    className="slider-description lead text-shadow text-right"
                    data-animation-in="slideInRight"
                  >
                    Hỗ trợ học viên 24/7
                  </p>
                  <div data-animation-in="slideInLeft">
                    <Link
                      href="/chuong-trinh-hoc/tieng-anh/giao-tiep"
                      className="slider btn btn-primary border"
                      aria-label="learn-more-about-us"
                    >
                      Xem chi tiết
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slider>
      <section className="call-to-action-box no-padding">
        <div className="container">
          <div className="action-style-box" style={{ borderRadius: "1rem" }}>
            <div className="row align-items-center">
              <div className="col-md-8 text-center text-md-left">
                <div className="call-to-action-text">
                  <h2 className="action-title fa-fade">
                    <span className="text-danger">
                      <span style={{ fontSize: "x-large" }}>🎁</span>
                    </span>{" "}
                    Đăng ký kiểm tra trình độ miễn phí để nhận ưu đãi
                  </h2>
                </div>
              </div>
              <div className="col-md-4 text-center text-md-right mt-3 mt-md-0">
                <div className="call-to-action-btn">
                  <a
                    href="https://www.facebook.com/vietgeneducation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="slider btn btn-primary border"
                  >
                    Đăng ký ngay
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="ts-features" className="ts-features">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="ts-intro">
                <h3 className="into-sub-title">Khóa học dành cho ...</h3>
                <p>
                  <span className="text-danger font-bold">Người mới bắt đầu</span>,{" "}
                  <span className="text-danger font-bold">đang đi làm</span>, hoặc muốn{" "}
                  <span className="text-danger font-bold">cải thiện trình độ</span> là cơ hội để cải
                  thiện toàn diện <span className="text-danger font-bold">4 kỹ năng</span>: nghe,
                  nói, đọc, viết và chuẩn bị cho các kỳ thi chứng chỉ. VIETGEN cam kết mang đến sự
                  tự tin và khả năng thực hành ngôn ngữ trong mọi tình huống, từ đời sống thường
                  nhật đến các kỳ thi quốc tế.
                </p>
              </div>
              <div className="gap-20"></div>
              <div className="row">
                <div className="col-md-6">
                  <div className="ts-service-box">
                    <span className="ts-service-icon">🌱</span>
                    <div className="ts-service-box-content">
                      <h3 className="service-box-title text-left">Người mới bắt đầu</h3>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="ts-service-box">
                    <span className="ts-service-icon">📈</span>
                    <div className="ts-service-box-content">
                      <h3 className="service-box-title text-left">Muốn cải thiện trình độ</h3>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="ts-service-box">
                    <span className="ts-service-icon">🏃</span>
                    <div className="ts-service-box-content">
                      <h3 className="service-box-title text-left">Không có nhiều thời gian</h3>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="ts-service-box">
                    <span className="ts-service-icon">📚</span>
                    <div className="ts-service-box-content">
                      <h3 className="service-box-title text-left">Cần lộ trình riêng, sát nhất</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 mt-4 mt-lg-0">
              <h3 className="into-sub-title">Lý do nên học tại VIETGEN</h3>
              <p className="text-justify">
                Với kinh nghiệm đào tạo hàng chục ngàn học viên sinh sống tại 11 quốc gia. Chúng tôi
                luôn lắng nghe và thấu hiểu từng học viên để cải thiện chất lượng dịch vụ từng ngày.
              </p>
              <div className="accordion accordion-group" id="our-values-accordion">
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="headingOne">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="index_collapseOne"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        <span>📛</span> Bảo mật thông tin tuyệt đối
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse group="index_g1" id="index_collapseOne" aria-labelledby="headingOne">
                    <div className="card-body">
                      <p className="text-justify">
                        Trung tâm cam kết bảo mật tuyệt đối thông tin cá nhân của học viên, bao gồm
                        thông tin cá nhân, thanh toán và tiến trình học tập. Họ sử dụng các biện
                        pháp an ninh thông tin hàng đầu để đảm bảo rằng dữ liệu của học viên được
                        bảo vệ một cách an toàn và không bị đánh cắp hoặc lộ ra bên ngoài.
                      </p>
                      <p className="text-justify">
                        Sau mỗi khóa học, trung tâm sẽ xin phép học viên chia sẻ thành quả cũng như
                        cảm nhận. Nếu được phép, chúng tôi sẽ sử dụng với mục đích tuyên dương trên{" "}
                        <span className="text-danger">bảng vàng thành tích</span>.
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="headingThree">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="index_collapseThree"
                        className="btn btn-block text-left collapsed"
                        type="button"
                      >
                        <span>️🥇</span> Phương pháp đào tạo độc quyền
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    defaultOpen
                    group="index_g1"
                    id="index_collapseThree"
                    aria-labelledby="headingThree"
                  >
                    <div className="card-body">
                      <p className="text-justify">
                        <span className="text-danger font-bold">
                          MSM (Memory simulating method)
                        </span>{" "}
                        là một phương pháp học tập tiên tiến đang được áp dụng ở hầu hết các nước
                        phát triển trên thế giới. Bằng kiến thức khoa học về não bộ, học viên sẽ
                        nâng cao khả năng ghi nhớ, tiếp thu và tiết kiệm rất nhiều thời gian so với
                        phương pháp học truyền thống.
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="headingTwo">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="index_collapseTwo"
                        className="btn btn-block text-left collapsed"
                        type="button"
                      >
                        <span>💯</span> Lộ trình thiết kế riêng
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse group="index_g1" id="index_collapseTwo" aria-labelledby="headingTwo">
                    <div className="card-body">
                      <p className="text-justify">
                        Đơn vị có đội ngũ giáo viên và quản lý chất lượng thiết kế lộ trình chuyên
                        sâu và linh hoạt để đáp ứng nhu cầu học tập của từng học viên. Lộ trình học
                        được cá nhân hóa để đáp ứng sở thích, mục tiêu học tập và trình độ hiện tại
                        của mỗi học viên.
                      </p>
                      <p className="text-justify">
                        <span className="text-danger font-bold">Phù hợp trình độ:</span> Đảm bảo
                        rằng các gói học được thiết kế để phù hợp với trình độ hiện tại của mỗi học
                        viên. Từ người mới bắt đầu đến những người có trình độ cao hơn, mọi người
                        đều có cơ hội tìm thấy các chương trình học phù hợp với mình.
                      </p>
                      <p className="text-justify">
                        <span className="text-danger font-bold">Ưu đãi:</span> Các chính sách ưu đãi
                        và giảm giá cho các dịp đặc biệt như ngày lễ, kỷ niệm, hoặc mùa hè. Điều này
                        giúp học viên tiết kiệm chi phí và tận hưởng các cơ hội học tập tốt nhất
                        trong thời gian này.
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="headingFour">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="index_collapseFour"
                        className="btn btn-block text-left collapsed"
                        type="button"
                      >
                        <span>⏰</span> Linh hoạt thời gian
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse group="index_g1" id="index_collapseFour" aria-labelledby="headingFour">
                    <div className="card-body">
                      <p className="text-justify">
                        Trung tâm cung cấp các lịch học linh hoạt, cho phép học viên tự chọn thời
                        gian học phù hợp với lịch trình cá nhân và các cam kết khác.
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_5">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="index_collapse_5"
                        className="btn btn-block text-left collapsed"
                        type="button"
                      >
                        <span>🎓</span> Đội ngũ giảng viên chuyên nghiệp
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse group="index_g1" id="index_collapse_5" aria-labelledby="heading_5">
                    <div className="card-body">
                      <p className="text-justify">
                        Đội ngũ giảng viên có kinh nghiệm giảng dạy dày dặn thông qua hình thức
                        online trực tuyến.
                      </p>
                      <p className="text-justify">
                        Đầy đủ chứng chỉ quốc tế về ngôn ngữ giảng dạy, đạt các thành tích cao trong
                        đào tạo và có thời gian sinh sống, làm việc ở nước ngoài.
                      </p>
                      <p>
                        <span className="text-danger font-bold">Tiếng Anh:</span> &gt; 7.5 IELTS
                      </p>
                      <p>
                        <span className="text-danger font-bold">Tiếng Đức:</span> &gt; Chứng chỉ B2
                      </p>
                    </div>
                  </Collapse>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ThongKeSoLieu />
      <ChuongTrinhHoc />
      <CamNhanHocVien />
      <section
        className="facts-area dark-bg"
        style={{ margin: "0 0 0 2rem", borderRadius: "1rem 0 0 1rem", padding: "1.5rem" }}
      >
        <div className="container">
          <div className="action-style-box" style={{ borderRadius: "1rem" }}>
            <div className="row align-items-center">
              <div className="col-md-8 text-center text-md-right">
                <div className="call-to-action-text">
                  <h3 className="action-title">
                    <span className="text-danger">
                      <span className="fa-fade" style={{ fontSize: "x-large" }}>
                        🎁
                      </span>
                    </span>{" "}
                    Đăng ký tư vấn và học thử để nhận ưu đãi
                  </h3>
                </div>
              </div>
              <div className="col-md-4 text-center text-md-left mt-3 mt-md-0">
                <a
                  href="https://www.facebook.com/vietgeneducation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="slider btn btn-primary border"
                >
                  Đăng ký ngay
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CamNhanDoiTac />
    </>
  );
}
