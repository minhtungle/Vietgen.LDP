"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import ConsultModal, { type ConsultPrefill } from "@/components/ConsultModal";

const AUTO_OPEN_KEY = "vg-consult-auto-opened";
const AUTO_OPEN_DELAY_MS = 2500;

type Ctx = { show: (prefill?: ConsultPrefill) => void; hide: () => void };
const ConsultContext = createContext<Ctx | null>(null);

export function useConsult() {
  const ctx = useContext(ConsultContext);
  if (!ctx) throw new Error("useConsult phải nằm trong <ConsultProvider>");
  return ctx;
}

/** Giữ trạng thái đóng/mở của modal đăng ký tư vấn cho toàn site. */
export default function ConsultProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<ConsultPrefill | undefined>();
  const show = useCallback((p?: ConsultPrefill) => {
    setPrefill(p);
    setOpen(true);
  }, []);
  const hide = useCallback(() => setOpen(false), []);
  const pathname = usePathname();

  // Trang chủ tự mở popup sau ít giây, mỗi phiên duyệt web chỉ một lần để không làm phiền.
  useEffect(() => {
    if (pathname !== "/") return;
    try {
      if (sessionStorage.getItem(AUTO_OPEN_KEY)) return;
    } catch {
      return;
    }
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(AUTO_OPEN_KEY, "1");
      } catch {}
      setOpen(true);
    }, AUTO_OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, [pathname]);

  const value = useMemo(() => ({ show, hide }), [show, hide]);

  return (
    <ConsultContext.Provider value={value}>
      {children}
      <ConsultModal open={open} onClose={hide} prefill={prefill} />
    </ConsultContext.Provider>
  );
}
