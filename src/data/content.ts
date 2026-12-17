/** Nội dung dùng chung nhiều trang (số liệu, đối tác, cảm nhận). Lấy từ các trang cũ của site. */

export const STATS = [
  { value: 12000, label: "Học viên đã theo học", suffix: "+" },
  { value: 7200, label: "Học viên tiếng Anh", suffix: "+" },
  { value: 4800, label: "Học viên tiếng Đức", suffix: "+" },
  { value: 16, label: "Đơn vị hợp tác", suffix: "" },
];

/** Dải số liệu nổi dưới banner trang chủ. */
export const HOME_STATS = [
  { value: 10, suffix: "+", label: "Năm kinh nghiệm", icon: "fa-trophy" },
  { value: 7200, suffix: "+", label: "Học viên tiếng Anh", icon: "fa-graduation-cap" },
  { value: 4800, suffix: "+", label: "Học viên tiếng Đức", icon: "fa-users" },
  { value: 16, suffix: "", label: "Đơn vị hợp tác", icon: "fa-handshake-o" },
];

export const PARTNER_LOGOS = [1, 2, 3, 4, 5, 6].map((i) => ({ src: `/images/clients/client${i}.png`, alt: `Đối tác ${i}` }));

export type PartnerQuote = { text: string; image: string; field: string };
export const PARTNER_QUOTES: PartnerQuote[] = [
  {
    text: "Chúng tôi muốn gửi lời cảm ơn chân thành nhất tới toàn thể đội ngũ của VIETGEN đã phối hợp hỗ trợ học viện giảng dạy tiếng Anh cho học viên. Sự hỗ trợ chuyên nghiệp và chất lượng của quý trung tâm đã giúp chúng tôi đạt được những mục tiêu đào tạo một cách hiệu quả và thành công.",
    image: "/images/clients/img_1.jpg",
    field: "Đào tạo tiếng Anh",
  },
  {
    text: "Việc có được các khóa học chất lượng từ VIETGEN không chỉ giúp nhân sự của chúng tôi nâng cao trình độ ngôn ngữ mà còn mở ra cơ hội mới trong công việc và sự phát triển mỗi cá nhân. Chúng tôi rất đánh giá cao sự linh hoạt trong việc tùy chỉnh nội dung đào tạo.",
    image: "/images/clients/img_2.jpg",
    field: "Đào tạo tiếng Anh",
  },
  {
    text: "Những giáo viên tận tâm và giàu kinh nghiệm của trung tâm đã tạo ra một môi trường học tập tích cực và động viên, giúp nhân sự của chúng tôi tự tin hơn khi sử dụng tiếng Đức trong công việc hàng ngày.",
    image: "/images/clients/img_3.jpg",
    field: "Đào tạo tiếng Đức",
  },
];

/** Ảnh chụp phản hồi của học viên (hiện chỉ có tiếng Anh). */
export const FEEDBACK_IMAGES = [1, 2, 3, 4, 5, 6].map((i) => ({
  src: `/images/feedback/tienganh/img_${i}.png`,
  alt: `Phản hồi của học viên ${i}`,
}));

export const BRANCHES = [
  { name: "Hà Nội", address: "Tòa nhà Ecolife, 58 Tố Hữu, Hà Đông" },
  { name: "TP. Hồ Chí Minh", address: "Quận 10 & Bình Thạnh" },
  { name: "Học Online", address: "Qua Zoom, toàn quốc" },
];

export const RECRUIT_EMAIL = "tuyendung@vietgeneducation.edu.vn";

/** Các vị trí đang tuyển, lấy từ trang Tuyển dụng cũ. */
export const JOBS = [
  {
    title: "Giáo viên tiếng Anh - online",
    tags: ["🙋 Giáo viên", "🌍 Tiếng Anh", "💻 Làm việc online", "👥 20 vị trí"],
    paras: ["VIETGEN đang tìm kiếm các bạn giáo viên đã và đang sinh sống tại mọi quốc gia trên thế giới.", "Giáo viên fulltime, giáo viên parttime, các trình độ."],
  },
  {
    title: "Giáo viên tiếng Đức - online",
    tags: ["🙋 Giáo viên", "🌍 Tiếng Đức", "💻 Làm việc online", "👥 20 vị trí"],
    paras: ["VIETGEN đang tìm kiếm các bạn giáo viên đã và đang sinh sống tại mọi quốc gia trên thế giới.", "Giáo viên fulltime, giáo viên parttime, các trình độ."],
  },
  {
    title: "CTV tư vấn và chăm sóc học viên",
    tags: ["🙋 Cộng tác viên", "🌍 Tư vấn và chăm sóc", "💻 Làm việc online & offline", "👥 20 vị trí"],
    paras: ["VIETGEN đang tìm kiếm các bạn CTV đã và đang sinh sống tại mọi quốc gia trên thế giới.", "CTV fulltime, CTV parttime."],
  },
];
