import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Không tìm thấy trang", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageHeader title="Không Tìm Thấy Trang" />
      <div className="rs-inner-blog pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="sec-title text-center">
            <h2 className="title mb-17">Rất tiếc, không tìm thấy trang này</h2>
            <div className="desc mb-30">Đường dẫn bạn truy cập không tồn tại hoặc đã được thay đổi. Bạn có thể quay lại trang chủ hoặc xem danh sách chương trình học của VIETGEN.</div>
            <div className="btn-part">
              <Link className="readon banner-style" href="/">Về Trang Chủ</Link>{" "}
              <Link className="readon banner-style vg-btn-outline" href="/chuong-trinh-hoc">Xem Chương Trình Học</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
