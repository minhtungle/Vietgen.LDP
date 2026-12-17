/** Thông tin trung tâm dùng chung (khung site, popup, email). Dùng chung với dự án VSTEP. */
export const CONTACT = {
  email: "tuyensinh@vietgeneducation.edu.vn",
  phone: "0866.538.942",
  phoneRaw: "0866538942",
  locations: "Hà Nội - TP.HCM - Học online toàn quốc",
  facebook: "https://www.facebook.com/vietgeneducation",
  zalo: "https://zalo.me/0866538942",
  whatsapp: "https://wa.me/840866538942",
} as const;

export type NavItem = { label: string; to: string; children?: NavItem[]; /** Nút nổi bật (cam, nhún nhẹ) trên thanh menu. */ highlight?: boolean };

/**
 * Menu chính. Ở P1 chỉ trỏ tới các trang đang có; các mục Tin tức / Liên hệ /
 * Đội ngũ giáo viên sẽ được thêm cùng với trang tương ứng (P2–P3).
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", to: "/" },
  { label: "Test trình độ", to: "/test-trinh-do", highlight: true },
  {
    label: "Giới thiệu",
    to: "/gioi-thieu/ve-chung-toi",
    children: [
      { label: "Về chúng tôi", to: "/gioi-thieu/ve-chung-toi" },
      { label: "Câu hỏi thường gặp", to: "/gioi-thieu/cau-hoi-thuong-gap" },
    ],
  },
  {
    label: "Chương trình",
    to: "/chuong-trinh-hoc/tieng-anh/giao-tiep",
    children: [
      {
        label: "Tiếng Anh",
        to: "/chuong-trinh-hoc/tieng-anh/giao-tiep",
        children: [
          { label: "Giao tiếp", to: "/chuong-trinh-hoc/tieng-anh/giao-tiep" },
          { label: "IELTS", to: "/chuong-trinh-hoc/tieng-anh/ielts" },
          { label: "CELPIP", to: "/chuong-trinh-hoc/tieng-anh/celpip" },
          { label: "Quốc tịch", to: "/chuong-trinh-hoc/tieng-anh/quoc-tich" },
        ],
      },
      {
        label: "Tiếng Đức",
        to: "/chuong-trinh-hoc/tieng-duc/giao-tiep",
        children: [
          { label: "Giao tiếp", to: "/chuong-trinh-hoc/tieng-duc/giao-tiep" },
          { label: "Chứng chỉ", to: "/chuong-trinh-hoc/tieng-duc/chung-chi" },
          { label: "Quốc tịch", to: "/chuong-trinh-hoc/tieng-duc/quoc-tich" },
        ],
      },
    ],
  },
  { label: "Tin tức", to: "/tin-tuc" },
  { label: "Liên hệ", to: "/lien-he" },
];

export const FOOTER_LINKS = {
  explore: [
    { label: "Về chúng tôi", to: "/gioi-thieu/ve-chung-toi" },
    { label: "Câu hỏi thường gặp", to: "/gioi-thieu/cau-hoi-thuong-gap" },
    { label: "Test trình độ miễn phí", to: "/test-trinh-do" },
    { label: "Cảm nhận học viên", to: "/cam-nhan-hoc-vien" },
    { label: "Tin tức", to: "/tin-tuc" },
  ],
  programs: [
    { label: "Tiếng Anh giao tiếp", to: "/chuong-trinh-hoc/tieng-anh/giao-tiep" },
    { label: "IELTS", to: "/chuong-trinh-hoc/tieng-anh/ielts" },
    { label: "CELPIP", to: "/chuong-trinh-hoc/tieng-anh/celpip" },
    { label: "Tiếng Anh quốc tịch", to: "/chuong-trinh-hoc/tieng-anh/quoc-tich" },
    { label: "Tiếng Đức giao tiếp", to: "/chuong-trinh-hoc/tieng-duc/giao-tiep" },
    { label: "Tiếng Đức chứng chỉ", to: "/chuong-trinh-hoc/tieng-duc/chung-chi" },
    { label: "Tiếng Đức quốc tịch", to: "/chuong-trinh-hoc/tieng-duc/quoc-tich" },
  ],
  branches: [
    "Hà Nội – Ecolife, 58 Tố Hữu",
    "TP.HCM – Quận 10 & Bình Thạnh",
    "Học online toàn quốc",
  ],
} as const;

/**
 * Hiện học phí (giá/buổi, ưu đãi tháng) ở thẻ khóa và trang chi tiết hay không.
 * Đang tắt: dữ liệu giá vẫn nằm trong src/data/programs/*, bật lại bằng `true`.
 */
export const SHOW_FEE = false;
