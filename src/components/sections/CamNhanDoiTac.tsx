import Slider from "@/components/ui/Slider";

export default function CamNhanDoiTac() {
  return (
    <>
      <section className="content">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <h3 className="column-title">Đối tác chia sẻ về chúng tôi ...</h3>
              <Slider variant="testimonial" id="testimonial-slide" className="testimonial-slide">
                <div className="item">
                  <div className="quote-item">
                    <span className="quote-text">
                      Chúng tôi muốn gửi lời cảm ơn chân thành nhất tới toàn thể đội ngũ của VIETGEN
                      đã phối hợp hỗ trợ học viện giảng dạy tiếng Anh cho học viên. Sự hỗ trợ chuyên
                      nghiệp và chất lượng của quý trung tâm đã giúp chúng tôi đạt được những mục
                      tiêu đào tạo một cách hiệu quả và thành công.
                    </span>
                    <div className="quote-item-footer">
                      <img
                        loading="lazy"
                        className="testimonial-thumb"
                        src="/images/clients/img_1.jpg"
                        alt="testimonial"
                      />
                      <div className="quote-item-info">
                        <h3 className="quote-author">Ông Lê Đình Trung</h3>
                        <span className="quote-subtext">Giám đốc - Học viện KTQS tại Nga</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="quote-item">
                    <span className="quote-text">
                      Việc có được các khóa học chất lượng từ VIETGEN không chỉ giúp nhân sự của
                      chúng tôi nâng cao trình độ ngôn ngữ mà còn mở ra cơ hội mới trong công việc
                      và sự phát triển mỗi cá nhân. Chúng tôi rất đánh giá cao sự linh hoạt trong
                      việc tùy chỉnh nội dung đào tạo để phù hợp với nhu cầu cụ thể của phòng khám
                      chúng tôi.
                    </span>
                    <div className="quote-item-footer">
                      <img
                        loading="lazy"
                        className="testimonial-thumb"
                        src="/images/clients/img_2.jpg"
                        alt="testimonial"
                      />
                      <div className="quote-item-info">
                        <h3 className="quote-author">Bà Trần Hải Anh</h3>
                        <span className="quote-subtext">CEO - GIAP Dental Clinic</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="quote-item">
                    <span className="quote-text">
                      Những giáo viên tận tâm và giàu kinh nghiệm của trung tâm đã tạo ra một môi
                      trường học tập tích cực và động viên, giúp nhân sự của chúng tôi tự tin hơn
                      khi sử dụng tiếng Đức trong công việc hàng ngày. Chúng tôi hi vọng có thể tiếp
                      tục hợp tác với VIETGEN trong tương lai và xây dựng mối quan hệ đào tạo bền
                      vững hơn nữa. Một lần nữa, chân thành cảm ơn sự hỗ trợ và cam kết của quý
                      trung tâm.
                    </span>
                    <div className="quote-item-footer">
                      <img
                        loading="lazy"
                        className="testimonial-thumb"
                        src="/images/clients/img_3.jpg"
                        alt="testimonial"
                      />
                      <div className="quote-item-info">
                        <h3 className="quote-author">Mr Kevin Hung</h3>
                        <span className="quote-subtext">Chủ nhà hàng tại Đức</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
            <div className="col-lg-6 mt-5 mt-lg-0">
              <h3 className="column-title">Một số đơn vị đang phối hợp</h3>
              <div className="row all-clients">
                <div className="col-sm-4 col-6">
                  <figure className="clients-logo">
                    <a href="#!">
                      <img
                        loading="lazy"
                        className="img-fluid"
                        src="/images/clients/client1.png"
                        alt="clients-logo"
                      />
                    </a>
                  </figure>
                </div>
                <div className="col-sm-4 col-6">
                  <figure className="clients-logo">
                    <a href="#!">
                      <img
                        loading="lazy"
                        className="img-fluid"
                        src="/images/clients/client2.png"
                        alt="clients-logo"
                      />
                    </a>
                  </figure>
                </div>
                <div className="col-sm-4 col-6">
                  <figure className="clients-logo">
                    <a href="#!">
                      <img
                        loading="lazy"
                        className="img-fluid"
                        src="/images/clients/client3.png"
                        alt="clients-logo"
                      />
                    </a>
                  </figure>
                </div>
                <div className="col-sm-4 col-6">
                  <figure className="clients-logo">
                    <a href="#!">
                      <img
                        loading="lazy"
                        className="img-fluid"
                        src="/images/clients/client4.png"
                        alt="clients-logo"
                      />
                    </a>
                  </figure>
                </div>
                <div className="col-sm-4 col-6">
                  <figure className="clients-logo">
                    <a href="#!">
                      <img
                        loading="lazy"
                        className="img-fluid"
                        src="/images/clients/client5.png"
                        alt="clients-logo"
                      />
                    </a>
                  </figure>
                </div>
                <div className="col-sm-4 col-6">
                  <figure className="clients-logo">
                    <a href="#!">
                      <img
                        loading="lazy"
                        className="img-fluid"
                        src="/images/clients/client6.png"
                        alt="clients-logo"
                      />
                    </a>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
