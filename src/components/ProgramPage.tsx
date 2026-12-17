import ChuongTrinhHocSidebar from "@/components/ChuongTrinhHocSidebar";
import PageHeader from "@/components/PageHeader";
import ProgramAccordion from "@/components/ProgramAccordion";
import type { Course } from "@/data/programs/types";

/** Khung chung của các trang "Chương trình học": banner + sidebar + danh sách khóa học. */
export default function ProgramPage({
  active,
  slug,
  courses,
}: {
  active: string;
  slug: string;
  courses: Course[];
}) {
  return (
    <>
      <PageHeader title="Chương trình học" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <ChuongTrinhHocSidebar active={active} />
            </div>
            <div className="col-xl-8 col-lg-8">
              <div className="content-inner-page">
                <ProgramAccordion slug={slug} courses={courses} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
