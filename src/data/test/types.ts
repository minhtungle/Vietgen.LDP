export type Level = "A1" | "A2" | "B1" | "B2";

export type BaseQuestion = { id: string; level?: Level; question: string; explanation?: string };
export type ChoiceQuestion = BaseQuestion & { options: string[]; answer: number };
export type BlankQuestion = BaseQuestion & { answer: string[]; hint?: string };
export type Question = ChoiceQuestion | BlankQuestion;

export type Passage = { id: string; level?: Level; title: string; text: string; questions: ChoiceQuestion[] };

export type TestSection =
  | { id: string; title: string; description: string; type: "multiple_choice"; questions: ChoiceQuestion[] }
  | { id: string; title: string; description: string; type: "fill_blank"; questions: BlankQuestion[] }
  | { id: string; title: string; description: string; type: "reading"; passages: Passage[] };

export type TestLevel = {
  minPercent: number;
  code: string;
  label: string;
  summary: string;
  advice: string;
  /** Câu gợi ý khóa học hiển thị cho học viên. */
  course: string;
  /** Tên khóa trong COURSES, dùng điền sẵn vào popup tư vấn. */
  consultCourse: string;
  /** Đường dẫn trang khóa gợi ý. */
  courseUrl: string;
};

export type TestLang = "tieng-anh" | "tieng-duc";
