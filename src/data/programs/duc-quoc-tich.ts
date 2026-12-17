import type { Course } from "./types";

export const ducQuocTich: Course[] = [
  // "Lộ trình ôn thi": tài liệu mới không đề cập → giữ nguyên nội dung hiện có.
  {
    title: "Lộ trình ôn thi",
    sessions: "15 buổi, mỗi buổi 75 phút.",
    fee: "470.000/buổi",
    feePromo: true,
    content: [
      {
        intro:
          "Học viên sẽ được ôn tập lại các mảng ngữ pháp, đi sâu vào các vấn đề thực chiến có trong đề thi. Đồng thời được ôn tập, làm các mẫu đề thi gần nhất với các đề thi thực tế.",
      },
      {
        intro:
          "Bên cạnh đó hv được trải nghiệm 1 buổi mô phòng kì thi thực tế để bản thân hình dung quá trình của kì thi diễn ra như thế nào, cũng như chủ động làm chủ thời gian trong quá trình làm bài thi.",
      },
    ],
    results: [
      {
        title: "Ngày 5",
        items: ["Ôn lại các mảng ngữ pháp, hiểu rõ các vấn đề ngữ pháp còn đang khúc mắc."],
      },
      {
        title: "Ngày 15",
        items: [
          "Chủ động giải được hầu hết các mẫu đề thi, đạt được tối thiểu điểm để đỗ cho các chứng chỉ.",
        ],
      },
    ],
  },
  {
    title:
      "Khóa học tiếng Đức luyện thi Leben in Deutschland (LiD) online – Dành cho người mới bắt đầu từ con số 0",
    sessions: "6 buổi, mỗi buổi 90 phút.",
    content: [
      {
        intro:
          "Học viên được làm quen và đọc hiểu, nhận diện từ khóa các câu hỏi trong đề LiD, bao gồm:",
        items: [
          {
            label: "Tổng quan kỳ thi Leben in Deutschland",
            text: "Cấu trúc đề thi, hình thức thi, cách tính điểm và những lưu ý quan trọng.",
          },
          {
            label: "Kiến thức chính trị Đức",
            text: "Hệ thống nhà nước, luật pháp, quyền và nghĩa vụ công dân.",
          },
          {
            label: "Lịch sử và xã hội Đức",
            text: "Các sự kiện lịch sử, văn hóa, tôn giáo và đời sống xã hội tại Đức.",
          },
          {
            label: "Kiến thức về bang đang sinh sống",
            text: "Ôn tập các câu hỏi riêng của từng bang (Bundesland).",
          },
          {
            label: "Luyện giải bộ 300 câu hỏi",
            text: "Hệ thống kiến thức trọng tâm, phân tích đáp án và mẹo ghi nhớ nhanh.",
          },
          {
            label: "Luyện đề thi thực tế",
            text: "Thực hành đề thi mô phỏng 33 câu, củng cố kiến thức và rèn kỹ năng làm bài, hướng tới đạt kết quả đậu kỳ thi Leben in Deutschland.",
          },
        ],
      },
    ],
  },
];
