import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PlacementTest from "@/components/sections/PlacementTest";

export const metadata: Metadata = {
  title: "Test trình độ tiếng Anh, tiếng Đức miễn phí | VIETGEN",
  description: "Làm bài test trình độ tiếng Anh hoặc tiếng Đức miễn phí: ngữ pháp, từ vựng, đọc hiểu. Nhận kết quả, lộ trình và khóa học phù hợp ngay sau khi làm bài.",
  alternates: { canonical: "/test-trinh-do" },
};

export default function TestPage() {
  return (
    <>
      <PageHeader title="Test Trình Độ" />
      <div className="rs-services-style2 pt-80 pb-80 md-pt-60 md-pb-60">
        <PlacementTest />
      </div>
    </>
  );
}
