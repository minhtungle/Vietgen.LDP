import type { BlankQuestion, ChoiceQuestion, Passage, Question, TestSection } from "@/data/test/types";

/**
 * Rút đề ngẫu nhiên từ ngân hàng câu hỏi: mỗi lần làm bài một đề khác nhưng giữ nguyên cấu trúc
 * (số câu mỗi phần) và phân bổ độ khó, để điểm giữa các lần so sánh được với nhau.
 */

/** Xáo mảng theo Fisher-Yates, không sửa mảng gốc. */
export function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Lấy `count` phần tử giữ đúng tỉ lệ các bậc; thiếu ở bậc nào thì bù bằng câu còn lại. */
function pickBalanced<T extends { id: string; level?: string }>(items: T[], count: number, ratios: Record<string, number>): T[] {
  if (items.length <= count) return shuffle(items);
  const byLevel: Record<string, T[]> = {};
  for (const item of items) (byLevel[item.level ?? "B1"] ??= []).push(item);

  const picked: T[] = [];
  const used = new Set<string>();
  for (const [level, ratio] of Object.entries(ratios)) {
    const want = Math.round(count * ratio);
    for (const item of shuffle(byLevel[level] ?? []).slice(0, want)) {
      picked.push(item);
      used.add(item.id);
    }
  }
  if (picked.length < count) {
    picked.push(...shuffle(items.filter((x) => !used.has(x.id))).slice(0, count - picked.length));
  }
  return shuffle(picked.slice(0, count));
}

/** Xáo các lựa chọn của câu trắc nghiệm và cập nhật lại chỉ số đáp án đúng. */
export function shuffleOptions(q: ChoiceQuestion): ChoiceQuestion {
  const correct = q.options[q.answer];
  const options = shuffle(q.options);
  return { ...q, options, answer: options.indexOf(correct) };
}

/** Dựng một đề: `blueprint` cho biết mỗi phần lấy bao nhiêu câu (đọc hiểu lấy trọn đoạn nên xấp xỉ). */
export function buildQuiz(bank: TestSection[], blueprint: Record<string, number>, ratios: Record<string, number>): TestSection[] {
  return bank.map((section): TestSection => {
    const want = blueprint[section.id];
    if (!want) return section;

    if (section.type === "reading") {
      const chosen: Passage[] = [];
      let total = 0;
      for (const passage of shuffle(section.passages)) {
        const size = passage.questions.length;
        if (total >= want) break;
        // Thà thiếu một câu còn hơn thừa nhiều: chỉ thêm đoạn khi nó đưa tổng gần `want` hơn.
        if (total > 0 && Math.abs(total + size - want) > Math.abs(total - want)) break;
        chosen.push({ ...passage, questions: shuffle(passage.questions).map(shuffleOptions) });
        total += size;
      }
      return { ...section, passages: chosen };
    }
    if (section.type === "multiple_choice") {
      return { ...section, questions: pickBalanced(section.questions, want, ratios).map(shuffleOptions) };
    }
    return { ...section, questions: pickBalanced(section.questions, want, ratios) };
  });
}

/** Câu hỏi đã trải phẳng để làm từng câu một và chấm điểm. */
export type FlatQuestion = (ChoiceQuestion | BlankQuestion) & {
  kind: "choice" | "blank";
  sectionId: string;
  sectionTitle: string;
  passageId?: string;
  passageTitle?: string;
  passageText?: string;
};

export function flattenQuestions(sections: TestSection[]): FlatQuestion[] {
  const out: FlatQuestion[] = [];
  for (const s of sections) {
    if (s.type === "reading") {
      for (const p of s.passages) {
        for (const q of p.questions) {
          out.push({ ...q, kind: "choice", sectionId: s.id, sectionTitle: s.title, passageId: p.id, passageTitle: p.title, passageText: p.text });
        }
      }
    } else if (s.type === "multiple_choice") {
      for (const q of s.questions) out.push({ ...q, kind: "choice", sectionId: s.id, sectionTitle: s.title });
    } else {
      for (const q of s.questions) out.push({ ...q, kind: "blank", sectionId: s.id, sectionTitle: s.title });
    }
  }
  return out;
}

/** Đáp án điền khuyết: bỏ qua hoa thường và khoảng trắng thừa. */
export function isBlankCorrect(q: BlankQuestion, value: unknown): boolean {
  if (typeof value !== "string" || !value.trim()) return false;
  const v = value.trim().toLowerCase();
  return q.answer.some((a) => a.trim().toLowerCase() === v);
}

export type { Question };
