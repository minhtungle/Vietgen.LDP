"use client";

import { useMemo, useState } from "react";
import CourseCard from "@/components/blocks/CourseCard";
import ConsultTrigger from "@/components/ui/ConsultTrigger";
import FilterBar from "@/components/ui/FilterBar";
import { COURSES, type LangKey } from "@/data/courses";

const GROUP_FILTERS = ["Giao tiếp", "Chứng chỉ", "Quốc tịch", "CELPIP", "IELTS"];

/** Tất cả khóa học: lọc theo ngôn ngữ và nhóm. */
export default function CourseExplorer() {
  const [lang, setLang] = useState<"all" | LangKey>("all");
  const [grp, setGrp] = useState("all");

  const byLang = (l: LangKey) => COURSES.filter((c) => c.group.lang === l).length;
  const shown = useMemo(
    () => COURSES.filter((c) => (lang === "all" || c.group.lang === lang) && (grp === "all" || c.group.short === grp)),
    [lang, grp],
  );

  return (
    <>
      <FilterBar
        large
        value={lang}
        onChange={(k) => setLang(k as "all" | LangKey)}
        options={[
          { key: "all", label: "Tất cả", count: COURSES.length },
          { key: "tieng-anh", label: "Tiếng Anh", count: byLang("tieng-anh") },
          { key: "tieng-duc", label: "Tiếng Đức", count: byLang("tieng-duc") },
        ]}
      />
      <FilterBar value={grp} onChange={setGrp} options={[{ key: "all", label: "Mọi nhóm" }, ...GROUP_FILTERS.map((g) => ({ key: g, label: g }))]} />
      <p className="ldp-count" aria-live="polite">
        <span>{shown.length}</span> khóa phù hợp
      </p>
      <div className="row">
        {shown.map((c) => (
          <CourseCard key={c.url} course={c} />
        ))}
      </div>
      {shown.length === 0 && (
        <div className="ldp-empty">
          Chưa có khóa phù hợp với lựa chọn này. <ConsultTrigger className="readon">Nhận tư vấn</ConsultTrigger>
        </div>
      )}
    </>
  );
}
