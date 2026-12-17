"use client";

import { useState } from "react";
import Accordion from "@/components/ui/Accordion";
import FilterBar from "@/components/ui/FilterBar";
import type { FaqGroup } from "@/data/faq";

/** Danh sách câu hỏi thường gặp, lọc theo nhóm, mỗi nhóm là một accordion. */
export default function FaqExplorer({ groups }: { groups: FaqGroup[] }) {
  const [group, setGroup] = useState("all");
  return (
    <>
      <FilterBar
        value={group}
        onChange={setGroup}
        options={[{ key: "all", label: "Tất cả" }, ...groups.map((g, i) => ({ key: `g${i}`, label: g.title }))]}
      />
      {groups.map((g, gi) =>
        group === "all" || group === `g${gi}` ? (
          <div className="ldp-faq-group" key={g.title}>
            <h4 className="ldp-faq-title">{g.title}</h4>
            <Accordion
              defaultOpen={gi === 0 ? 0 : null}
              items={g.items.map((it) => ({ title: it.q, body: <div dangerouslySetInnerHTML={{ __html: it.a }} /> }))}
            />
          </div>
        ) : null,
      )}
    </>
  );
}
