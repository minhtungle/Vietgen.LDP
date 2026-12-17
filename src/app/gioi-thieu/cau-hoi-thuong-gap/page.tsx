import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { CollapseToggle, Collapse } from "@/components/ui/Collapse";

export default function CauHoiThuongGapPage() {
  return (
    <>
      <PageHeader title="Câu hỏi thường gặp" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h3>🎓 Về chương trình học</h3>
              <div
                className="accordion accordion-group accordion-classic"
                id="construction-accordion-giaotiep_lv1_noidung"
              >
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_lv1_noidung_1">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_lv1_noidung_1"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Tôi muốn đăng ký học thì làm như thế nào ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    defaultOpen
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_lv1_noidung_1"
                    aria-labelledby="heading_lv1_noidung_1"
                  >
                    <div className="card-body">
                      <p>
                        Anh chị có thể{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary text-decoration-underline"
                        >
                          nhấn vào đây
                        </a>{" "}
                        hoặc tham khảo mục{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary text-decoration-underline"
                        >
                          chương trình học
                        </a>{" "}
                        để xem thông tin chi tiết về các lộ trình tại trung tâm và ưu đãi đang áp
                        dụng.
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                        .
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_2">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_2"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Làm sao để thanh toán ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_2"
                    aria-labelledby="heading_noidung_2"
                  >
                    <div className="card-body">
                      <p>
                        Nhân viên tư vấn sẽ hướng dẫn anh chị thanh toán ngay trong quá trình giải
                        đáp về chương trình học. <br /> - Đối với học viên sinh sống tại Việt Nam:
                        Hỗ trợ mọi phương thức thanh toán (Tiền mặt - Chuyển khoản) <br /> - Đôi với
                        học viên sinh sống tại nước ngoài: Hỗ trợ thanh toán qua PayPal, CAD, ...
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_3">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_3"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Mình đang mất gốc thì học như thế nào để giao tiếp thành thạo ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_3"
                    aria-labelledby="heading_noidung_3"
                  >
                    <div className="card-body">
                      <p>
                        Bạn cần ôn luyện kỹ ngữ pháp trước sau đó sẽ là nghe nói. Đầu tiên là bạn
                        cần có mục tiêu rõ ràng về việc học giao tiếp để làm gì (sử dụng đi làm, đi
                        chơi, du học,…), sau đó khi đã ôn các dạng đề, dạng bài của từng kỹ năng thì
                        tiến hành làm đề, bấm thời gian như đi thi thật để rèn luyện.
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_4">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_4"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Học xong một khóa ở bên mình thì có được cấp bằng chứng nhận hoàn thành
                        khóa học hay không ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_4"
                    aria-labelledby="heading_noidung_4"
                  >
                    <div className="card-body">
                      <p>
                        Bên mình có cấp chứng nhận hoàn thành khóa học (có dấu đỏ của Trung tâm) để
                        bạn nộp cho cơ quan làm việc (thường học viên sẽ cần chứng nhận này để công
                        ty trả tiền học cho)
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_4">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_4__2"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Mình đang mất gốc thì học như thế nào để giao tiếp thành thạo ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_4__2"
                    aria-labelledby="heading_noidung_4"
                  >
                    <div className="card-body">
                      <p>
                        Bạn cần ôn luyện kỹ ngữ pháp trước sau đó sẽ là nghe nói. Đầu tiên là bạn
                        cần có mục tiêu rõ ràng về việc học giao tiếp để làm gì (sử dụng đi làm, đi
                        chơi, du học,…), sau đó khi đã ôn các dạng đề, dạng bài của từng kỹ năng thì
                        tiến hành làm đề, bấm thời gian như đi thi thật để rèn luyện.
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_4">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_4__3"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Em không có nhiều tiền để học tiếng Đức nên chị chỉ em cách tự học được
                        không ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_4__3"
                    aria-labelledby="heading_noidung_4"
                  >
                    <div className="card-body">
                      <p>
                        Về cơ bản thì Tiếng Đức cũng như các ngôn ngữ khác. Em cần chăm chỉ theo dõi
                        các video hướng dẫn tự học trên youtube, luyện nghe và nói, viết và sau đó
                        có thể nhờ ai đó am hiểu về tiếng chữa bài hộ. Đặc biệt lưu ý học từ mới mỗi
                        ngày
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_4">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_4__4"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Muốn học chủ yếu về giao tiếp, vậy nếu chỉ học A1 có đủ không ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_4__4"
                    aria-labelledby="heading_noidung_4"
                  >
                    <div className="card-body">
                      <p>
                        Trên lý thuyết, học giao tiếp sẽ không phân tách rõ ràng theo band nào, để
                        giao tiếp tốt nhất thường các học viên sẽ học khoảng 2-3 khóa theo giáo
                        trình Lagune – bao gồm các chủ đề hàng ngày trong cuộc sống. Còn nếu chỉ học
                        A1 vẫn có thể giao tiếp được ở mức hết sức cơ bản và từ vựng khá hạn chế.
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_4">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_4__5"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Trung tâm có nhận luyện riêng các kỹ năng như nói và viết không ạ, em đã
                        thi đỗ các kỹ năng kia nhưng còn 2 kỹ năng này hiện tại đang thiếu điểm ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_4__5"
                    aria-labelledby="heading_noidung_4"
                  >
                    <div className="card-body">
                      <p>
                        Bên mình sẵn sàng ôn riêng các kỹ năng lẻ như vậy. Lộ trình học sẽ tùy thuộc
                        vào thời gian học viên cần đạt mục tiêu của học viên cũng như khả năng của
                        học viên.
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_4">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_4__6"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Có khóa nào giao tiếp chuyên sâu cho người làm Nails không ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_4__6"
                    aria-labelledby="heading_noidung_4"
                  >
                    <div className="card-body">
                      <p>
                        Thực ra về bản chất khi thợ làm Nails khi giao tiếp với KH thì chỉ hỏi những
                        cụm từ chuyên môn rất ít, còn đâu là nói chuyện phiếm, giao tiếp về các chủ
                        đề hàng ngày trong cuộc sống. Do vậy cần giải thích cho học viên hiểu bản
                        chất, chỉ cần học giao tiếp các chủ đề hàng ngày là đã đủ, vẫn sẽ có các nội
                        dung liên quan tới Nails nhưng sẽ là một vài bài thôi.
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_4">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_4__7"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Mình muống định cư ở Đức hiện tại nên thi kì thi nào ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_4__7"
                    aria-labelledby="heading_noidung_4"
                  >
                    <div className="card-body">
                      <p>
                        Học viên có 2 lựa chọn đó là thi DTZ hoặc chứng chỉ tiếng Đức đạt B1 trở lên
                        (thường là B1 TELC). Thi B1 DTZ thì dễ hơn nhưng điều kiện để thi chứng chỉ
                        này là học viên phải đăng ký học ở trường bên Đức, do vậy sẽ rất khó để thực
                        hiện. Đa số học viên hiện nay đã lựa chọn thi B1 TELC.
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_4">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_4__8"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Bằng cấp loại gì thì sang được Đức và chi phí khoảng bao nhiêu ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g1"
                    id="cau_hoi_thuong_gap_collapse_noidung_4__8"
                    aria-labelledby="heading_noidung_4"
                  >
                    <div className="card-body">
                      <p>
                        Nếu bạn đi theo du học nghề thì bạn cần tối thiểu bằng B1, sau đó là hợp
                        đồng làm ở bên Đức và giấy nhập học của trường bên Đức. <br /> - Nếu bạn đi
                        du học đại học thì điểm đại học không có môn nào bị liệt, tổng 6 môn ít nhất
                        24 điểm và phải đỗ một trường địa học mà được UNI ASISST (cơ quan thẩm định
                        hồ sơ giấy tờ) công nhận và cuối cùng là phải vượt qua vòng phỏng vấn.{" "}
                        <br /> - Nếu nhưu chưa học hết 4 kỳ học ở Trường Đại học ở VN hoặc tốt
                        nghiệp cao đằng thì sẽ phải phỏng vấn Test AS. Còn nếu như đã hoàn thành
                        trên 4 kỳ học ở VN thì sẽ phỏng vấn APS. <br /> - Khi bạn đạt B1 hoặc B2 thì
                        bạn có quyền nộp hồ sơ vào các trường Đại học để xin giấy mời tham gia các
                        kỳ thi tuyển sinh bên Đức. Khi bạn có giấy mời thì sẽ đến đại sứ quán tham
                        gia phỏng vấn một lần nữa
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyensinh@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
              </div>
            </div>
            <div className="col-md-12 mt-5">
              <h3>💼 Về tuyển dụng</h3>
              <div
                className="accordion accordion-group accordion-classic"
                id="construction-accordion-giaotiep_lv1_noidung"
              >
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_lv1_noidung_1">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_lv1_noidung_1__2"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Tôi muốn tìm hiểu về các vị trí mà trung tâm đang tuyển dụng ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    defaultOpen
                    group="cau_hoi_thuong_gap_g2"
                    id="cau_hoi_thuong_gap_collapse_lv1_noidung_1__2"
                    aria-labelledby="heading_lv1_noidung_1"
                  >
                    <div className="card-body">
                      <p>
                        Các vị trí hiện tại trung tâm đang tuyển dụng đều được cung cấp chi tiết tại
                        mục{" "}
                        <Link href="/tuyen-dung" className="text-primary text-decoration-underline">
                          tuyển dụng
                        </Link>
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyendung@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
                <div className="card">
                  <div className="card-header p-0 bg-transparent" id="heading_noidung_2">
                    <h2 className="mb-0">
                      <CollapseToggle
                        target="cau_hoi_thuong_gap_collapse_noidung_2__2"
                        className="btn btn-block text-left"
                        type="button"
                      >
                        🤔 Điều kiện để trở thành giáo viên của trung tâm là gì ?
                      </CollapseToggle>
                    </h2>
                  </div>
                  <Collapse
                    group="cau_hoi_thuong_gap_g2"
                    id="cau_hoi_thuong_gap_collapse_noidung_2__2"
                    aria-labelledby="heading_noidung_2"
                  >
                    <div className="card-body">
                      <p>
                        Hiện tại, với tất cả giáo viên đang công tác lại trung tâm, chúng tôi yêu
                        cầu các yếu tố sau: <br /> - Trình độ: Tiếng Anh (
                        <span className="text-danger">IELTS &gt; 7.5</span>
                        ), Tiếng Đức (<span className="text-danger">&gt; B1</span>) <br /> - Có kinh
                        nghiệm sinh sống và làm việc tại nước ngoài là một lợi thế. <br /> - Có kinh
                        nghiệm trong giảng dạy. <br /> - Tính cách hòa đồng, trung thực. <br /> Các
                        thông tin chi tiết, bạn vui lòng xem thêm tại mục{" "}
                        <Link href="/tuyen-dung" className="text-primary text-decoration-underline">
                          tuyển dụng
                        </Link>{" "}
                        để biết thêm thông tin chi tiết. <br />
                      </p>
                      <p>
                        Mọi thắc mắc xin vui lòng liên hệ: <br /> Hotline: (+9) 847-291-4353 <br />{" "}
                        Gmail: tuyendung@vietgeneducation.edu.vn <br /> Facebook:{" "}
                        <a
                          href="https://www.facebook.com/vietgeneducation"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary"
                        >
                          fb:vietgeneducation
                        </a>
                      </p>
                    </div>
                  </Collapse>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
