import Toastify from "toastify-js";

type Status = "success" | "warning" | "error" | "info";

const STYLE: Record<Status, { background: string; icon: string }> = {
  success: { background: "#198754", icon: "✅" },
  warning: { background: "#fd7e14", icon: "⚠️" },
  error: { background: "#dc3545", icon: "❌" },
  info: { background: "#0dcaf0", icon: "🗨️" },
};

/** Thông báo dạng toast (thay cho `sys.alert` của bản jQuery cũ). */
export function alertToast(message: string, status: Status = "info", timeout = 3000) {
  const { background, icon } = STYLE[status];
  const toast = Toastify({
    text: `${icon} ${message}`,
    duration: timeout,
    style: { background },
    stopOnFocus: true,
    ariaLive: "polite",
    onClick: () => toast.hideToast(),
  });
  toast.showToast();
}
