"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import ConsultModal from "@/components/ConsultModal";

type Ctx = { show: () => void; hide: () => void };
const ConsultContext = createContext<Ctx | null>(null);

export function useConsult() {
  const ctx = useContext(ConsultContext);
  if (!ctx) throw new Error("useConsult phải nằm trong <ConsultProvider>");
  return ctx;
}

/** Giữ trạng thái đóng/mở của modal đăng ký tư vấn cho toàn site. */
export default function ConsultProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ show, hide }), [show, hide]);

  return (
    <ConsultContext.Provider value={value}>
      {children}
      <ConsultModal open={open} onClose={hide} />
    </ConsultContext.Provider>
  );
}
