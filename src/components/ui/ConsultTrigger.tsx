"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useConsult } from "@/components/ConsultProvider";

/** Phần tử bấm vào sẽ mở form "Đăng ký nhận tư vấn". */
export default function ConsultTrigger({ as: _as = "a", children, ...rest }: { as?: "a" } & ComponentPropsWithoutRef<"a">) {
  const { show } = useConsult();
  return (
    <a
      role="button"
      tabIndex={0}
      {...rest}
      onClick={show}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          show();
        }
      }}
    >
      {children}
    </a>
  );
}
