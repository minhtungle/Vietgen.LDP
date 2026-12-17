"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useConsult } from "@/components/ConsultProvider";
import type { ConsultPrefill } from "@/components/ConsultModal";

/** Phần tử bấm vào sẽ mở form "Đăng ký nhận tư vấn" (có thể điền sẵn khóa học). */
export default function ConsultTrigger({
  as: _as = "a",
  prefill,
  children,
  ...rest
}: { as?: "a"; prefill?: ConsultPrefill } & ComponentPropsWithoutRef<"a">) {
  const { show } = useConsult();
  return (
    <a
      role="button"
      tabIndex={0}
      {...rest}
      onClick={() => show(prefill)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          show(prefill);
        }
      }}
    >
      {children}
    </a>
  );
}
