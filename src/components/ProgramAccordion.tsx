import { Collapse, CollapseToggle } from "@/components/ui/Collapse";
import { FACEBOOK_URL } from "@/lib/config";
import type { Block, Course, Entry } from "@/data/programs/types";

const DEFAULT_FORMAT = "1 kèm 1 - Skype/Zoom/Meet";
const DEFAULT_SCHEDULE = "Linh động 24/7";

function EntryText({ entry }: { entry: Entry }) {
  if (typeof entry === "string") return <>{entry}</>;
  return (
    <>
      <span className="text-danger">{entry.label}:</span> {entry.text}
    </>
  );
}

function ContentBlock({ block }: { block: Block }) {
  return (
    <>
      {(block.heading || block.intro) && (
        <p>
          {block.heading && <span className="text-danger">{block.heading}:</span>}
          {block.heading && block.intro && " "}
          {block.intro}
        </p>
      )}
      {block.items && (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>
              <EntryText entry={item} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function CourseInfo({ course }: { course: Course }) {
  const { sessions, fee, feePromo } = course;
  const format = course.format ?? DEFAULT_FORMAT;
  const schedule = course.schedule ?? DEFAULT_SCHEDULE;
  return (
    <div className="row">
      <div className="col-md-12 text-jusstify">
        {sessions && <p>Số buổi: {sessions}</p>}
        <p>Hình thức: {format}</p>
        <p>
          Lịch học: <span className="text-danger">{schedule}</span>.
        </p>
        {fee && (
          <p>
            Học phí: {fee}
            {feePromo && (
              <>
                {" "}
                - <span className="text-danger">chưa bao gồm các ưu đãi trong tháng</span> 🎁.
              </>
            )}
          </p>
        )}
      </div>
    </div>
  );
}

function CourseResults({ course, id }: { course: Course; id: string }) {
  return (
    <>
      <h3 className="column-title-small">️🎯 Kết quả đạt được</h3>
      <div className="accordion accordion-group accordion-classic" id={`${id}-results`}>
        {course.results!.map((result, ri) => {
          const rid = `${id}_r${ri}`;
          return (
            <div className="card" key={rid}>
              <div className="card-header p-0 bg-transparent" id={`heading_${rid}`}>
                <h2 className="mb-0">
                  <CollapseToggle target={rid} className="btn btn-block text-left" type="button">
                    📌 {result.title}
                  </CollapseToggle>
                </h2>
              </div>
              <Collapse
                defaultOpen={ri === 0}
                group={`${id}_results`}
                id={rid}
                aria-labelledby={`heading_${rid}`}
              >
                <div className="card-body">
                  {result.items.map((item, i) => (
                    <p key={i}>
                      <EntryText entry={item} />
                    </p>
                  ))}
                </div>
              </Collapse>
            </div>
          );
        })}
      </div>
    </>
  );
}

function ConsultCta() {
  return (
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
              href={FACEBOOK_URL}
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
  );
}

/**
 * Danh sách khóa học dạng accordion (thẻ mở/đóng), dựng từ dữ liệu trong src/data/programs.
 * Khóa đầu tiên mở sẵn; mở một khóa sẽ đóng các khóa còn lại.
 */
export default function ProgramAccordion({ slug, courses }: { slug: string; courses: Course[] }) {
  return (
    <div
      className="accordion accordion-group accordion-classic"
      id={`construction-accordion-${slug}`}
    >
      {courses.map((course, ci) => {
        const id = `${slug}_c${ci}`;
        const hasContent = Boolean(course.intro || course.content?.length);
        const hasResults = Boolean(course.results?.length);
        return (
          <div className="card" key={id}>
            <div className="card-header p-0 bg-transparent" id={`heading_${id}`}>
              <h2 className="mb-0">
                <CollapseToggle target={id} className="btn btn-block text-left" type="button">
                  📣 {course.title}
                </CollapseToggle>
              </h2>
            </div>
            <Collapse
              defaultOpen={ci === 0}
              group={`${slug}_courses`}
              id={id}
              aria-labelledby={`heading_${id}`}
            >
              <div className="card-body">
                <CourseInfo course={course} />
                <div className="gap-20"></div>
                <div className="row">
                  {hasContent && (
                    <div
                      className={hasResults ? "col-md-6 text-jusstify" : "col-md-12 text-jusstify"}
                    >
                      <h3 className="column-title-small">📚 Nội dung</h3>
                      {course.intro && <p>{course.intro}</p>}
                      {course.content?.map((block, bi) => (
                        <ContentBlock block={block} key={bi} />
                      ))}
                    </div>
                  )}
                  {hasResults && (
                    <div
                      className={hasContent ? "col-md-6 mt-5 mt-md-0" : "col-md-12 mt-5 mt-md-0"}
                    >
                      <CourseResults course={course} id={id} />
                    </div>
                  )}
                </div>
                <div className="gap-40"></div>
                <ConsultCta />
              </div>
            </Collapse>
          </div>
        );
      })}
    </div>
  );
}
