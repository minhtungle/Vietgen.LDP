import type { Metadata } from "next";
import Newsletter from "@/components/blocks/Newsletter";
import PageHeader from "@/components/PageHeader";
import CourseExplorer from "@/components/sections/CourseExplorer";
import { COURSES } from "@/data/courses";

export const metadata: Metadata = {
  title: "Chương trình học",
  description: `${COURSES.length} khóa tiếng Anh, tiếng Đức, CELPIP, IELTS và ôn thi quốc tịch, học 1 kèm 1 online, lịch linh động 24/7.`,
  alternates: { canonical: "/chuong-trinh-hoc" },
};

export default function AllCoursesPage() {
  return (
    <>
      <PageHeader title="Chương Trình Học" />
      <div id="rs-popular-courses" className="rs-popular-courses style3 pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <CourseExplorer />
        </div>
      </div>
      <Newsletter />
    </>
  );
}
