/** Một dòng nội dung: chuỗi thường, hoặc có nhãn in đỏ ("Từ vựng: ..."). */
export type Entry = string | { label: string; text: string };

/** Một đoạn trong mục "Nội dung": tiêu đề (nhãn đỏ) + đoạn dẫn + danh sách gạch đầu dòng. */
export type Block = { heading?: string; intro?: string; items?: Entry[] };

/** Một mốc trong mục "Kết quả đạt được" (vd. "Ngày 16"). */
export type Result = { title: string; items: Entry[] };

export type Course = {
  /** Tiêu đề thẻ (không kèm biểu tượng 📣). */
  title: string;
  /** Vd. "32 buổi, mỗi buổi 75 phút." – bỏ trống nếu chưa có thông tin. */
  sessions?: string;
  /** Mặc định "1 kèm 1 - Skype/Zoom/Meet". */
  format?: string;
  /** Mặc định "Linh động 24/7". */
  schedule?: string;
  /** Vd. "450.000/buổi" – bỏ trống thì không hiện dòng Học phí. */
  fee?: string;
  /** Thêm "- chưa bao gồm các ưu đãi trong tháng 🎁." sau học phí. */
  feePromo?: boolean;
  /** Đoạn mở đầu của mục "Nội dung". */
  intro?: string;
  content?: Block[];
  results?: Result[];
};
