import type { TestLang, TestLevel, TestSection } from "./types";

export type TestConfig = {
  lang: TestLang;
  /** Tên ngôn ngữ hiển thị. */
  name: string;
  title: string;
  durationMinutes: number;
  /** Số câu rút ra từ mỗi phần của ngân hàng đề. */
  blueprint: Record<string, number>;
  /** Tỉ lệ các bậc A1/A2/B1/B2 khi rút câu để mỗi đề có độ khó tương đương. */
  ratios: Record<string, number>;
  levels: TestLevel[];
  notes: string[];
  /** Nạp ngân hàng câu hỏi khi cần (tách khỏi bundle ban đầu). */
  loadBank: () => Promise<TestSection[]>;
};

const GT = "/chuong-trinh-hoc/tieng-anh/giao-tiep";
const DG = "/chuong-trinh-hoc/tieng-duc/giao-tiep";
const DC = "/chuong-trinh-hoc/tieng-duc/chung-chi";

export const TEST_CONFIGS: Record<TestLang, TestConfig> = {
  "tieng-anh": {
    lang: "tieng-anh",
    name: "Tiếng Anh",
    title: "Test trình độ tiếng Anh",
    durationMinutes: 25,
    blueprint: { grammar: 12, vocabulary: 9, reading: 9 },
    ratios: { A2: 0.3, B1: 0.4, B2: 0.3 },
    notes: [
      "Phần 1 và 3 là trắc nghiệm, phần 2 là điền từ vào chỗ trống.",
      "Bài test đánh giá Ngữ pháp, Từ vựng và Đọc hiểu. Nghe, Nói, Viết sẽ được giáo viên kiểm tra khi bạn học thử.",
      "Cuối bài bạn để lại thông tin để xem kết quả chi tiết và nhận bản kết quả qua email.",
    ],
    loadBank: async () => (await import("./en")).EN_BANK,
    levels: [
      {
        minPercent: 0,
        code: "A1-A2",
        label: "Sơ cấp (A1 – A2)",
        summary: "Bạn đã nắm được một số cấu trúc cơ bản nhưng nền tảng ngữ pháp và từ vựng còn mỏng.",
        advice: "Bạn nên bắt đầu từ lớp nền tảng để củng cố ngữ pháp, từ vựng cốt lõi và phản xạ giao tiếp trước khi tăng tốc lên các lộ trình luyện thi.",
        course: "Tiếng Anh LV1 (giao tiếp 1 kèm 1)",
        consultCourse: "Tiếng Anh LV1",
        courseUrl: `${GT}/lv1`,
      },
      {
        minPercent: 40,
        code: "A2-B1",
        label: "Cận trung cấp (A2 – B1)",
        summary: "Bạn đã có nền tảng tương đối, xử lý tốt câu đơn giản nhưng còn lúng túng với cấu trúc phức tạp.",
        advice: "Bạn có thể học tiếp ở cấp độ LV2 để mở rộng vốn từ, củng cố các thì và cấu trúc câu phức, đồng thời luyện phản xạ nói.",
        course: "Tiếng Anh LV2 (giao tiếp 1 kèm 1)",
        consultCourse: "Tiếng Anh LV2",
        courseUrl: `${GT}/lv2`,
      },
      {
        minPercent: 60,
        code: "B1",
        label: "Trung cấp (B1)",
        summary: "Bạn đã đạt mức B1 ở ngữ pháp và đọc hiểu, đủ nền tảng để hướng tới mục tiêu B2 hoặc luyện thi lấy chứng chỉ.",
        advice: "Bạn nên chuyển sang lộ trình nâng cao kỹ năng nói, viết hoặc bắt đầu luyện IELTS theo mốc band điểm mục tiêu. Hai kỹ năng Nói và Viết sẽ quyết định điểm số mà bài test này chưa đo được.",
        course: "Tiếng Anh LV3 hoặc IELTS 5.0 → 6.0",
        consultCourse: "Tiếng Anh LV3",
        courseUrl: `${GT}/lv3`,
      },
      {
        minPercent: 80,
        code: "B2+",
        label: "Trung cao cấp (B2 trở lên)",
        summary: "Bạn có nền tảng tốt, xử lý được cả những cấu trúc nâng cao như đảo ngữ và câu giả định.",
        advice: "Bạn phù hợp với lộ trình nâng cao sử dụng tiếng Anh thành thạo hoặc luyện thi IELTS band cao, tối ưu điểm Nói và Viết với giáo viên kèm riêng.",
        course: "Tiếng Anh LV4 hoặc IELTS 6.0 → 7+",
        consultCourse: "Tiếng Anh LV4",
        courseUrl: `${GT}/lv4`,
      },
    ],
  },
  "tieng-duc": {
    lang: "tieng-duc",
    name: "Tiếng Đức",
    title: "Test trình độ tiếng Đức",
    durationMinutes: 20,
    blueprint: { grammar: 10, vocabulary: 8, reading: 6 },
    ratios: { A1: 0.25, A2: 0.3, B1: 0.3, B2: 0.15 },
    notes: [
      "Cả ba phần đều là trắc nghiệm: Ngữ pháp, Từ vựng và Đọc hiểu.",
      "Bài test đánh giá trình độ theo khung tham chiếu A1 – B2. Nghe, Nói, Viết sẽ được giáo viên kiểm tra khi bạn học thử.",
      "Không cần biết trước tiếng Đức: nếu chưa học, bạn cứ làm tới đâu hay tới đó.",
    ],
    loadBank: async () => (await import("./de")).DE_BANK,
    levels: [
      {
        minPercent: 0,
        code: "A1",
        label: "Mới bắt đầu (A1)",
        summary: "Bạn mới làm quen với tiếng Đức hoặc đã mất gốc, cần xây lại phát âm, từ vựng và cấu trúc câu cơ bản.",
        advice: "Bạn nên bắt đầu từ khóa A1 để có nền tảng vững: chào hỏi, giới thiệu bản thân, chia động từ cơ bản. Nếu có mục tiêu thi chứng chỉ, chọn luôn lộ trình A1 chứng chỉ.",
        course: "Tiếng Đức A1 (giao tiếp hoặc chứng chỉ)",
        consultCourse: "Tiếng Đức A1 giao tiếp",
        courseUrl: `${DG}/a1`,
      },
      {
        minPercent: 30,
        code: "A2",
        label: "Sơ cấp (A2)",
        summary: "Bạn đã nắm được cấu trúc cơ bản và giao tiếp được trong các tình huống quen thuộc.",
        advice: "Bạn nên học tiếp ở trình độ A2 để làm chắc Perfekt, giới từ, cách (Akkusativ, Dativ) và mở rộng từ vựng đời sống.",
        course: "Tiếng Đức A2 (giao tiếp hoặc chứng chỉ)",
        consultCourse: "Tiếng Đức A2 giao tiếp",
        courseUrl: `${DG}/a2`,
      },
      {
        minPercent: 55,
        code: "B1",
        label: "Trung cấp (B1)",
        summary: "Bạn đã dùng được câu phức, thể bị động và đọc hiểu được các đoạn văn thông dụng.",
        advice: "Bạn phù hợp với khóa B1, đặc biệt nếu cần chứng chỉ B1 để định cư, làm việc hay xin quốc tịch. Hãy luyện thêm Nói và Viết với giáo viên.",
        course: "Tiếng Đức B1 (giao tiếp hoặc chứng chỉ)",
        consultCourse: "Tiếng Đức B1 chứng chỉ",
        courseUrl: `${DC}/b1`,
      },
      {
        minPercent: 80,
        code: "B2",
        label: "Trung cao cấp (B2)",
        summary: "Bạn có nền tảng tốt, xử lý được các cấu trúc nâng cao như Konjunktiv II, Genitiv và đọc hiểu văn bản phức tạp.",
        advice: "Bạn phù hợp với lộ trình B2: luyện đề chuyên sâu, mở rộng từ vựng trừu tượng và tối ưu kỹ năng Nói, Viết cho kỳ thi.",
        course: "Tiếng Đức B2",
        consultCourse: "Tiếng Đức B2",
        courseUrl: `${DC}/b2`,
      },
    ],
  },
};

export const TEST_LANGS: TestLang[] = ["tieng-anh", "tieng-duc"];
