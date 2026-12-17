import { anhCelpip } from "./programs/anh-celpip";
import { anhGiaoTiep } from "./programs/anh-giao-tiep";
import { anhIelts } from "./programs/anh-ielts";
import { anhQuocTich } from "./programs/anh-quoc-tich";
import { ducChungChi } from "./programs/duc-chung-chi";
import { ducGiaoTiep } from "./programs/duc-giao-tiep";
import { ducQuocTich } from "./programs/duc-quoc-tich";
import type { Block, Course as RawCourse, Entry, Result } from "./programs/types";

export type { Block, Entry, Result };
export type LangKey = "tieng-anh" | "tieng-duc";

export type Group = {
  lang: LangKey;
  langName: string;
  /** Đoạn cuối của URL nhóm: /chuong-trinh-hoc/{lang}/{slug} */
  slug: string;
  name: string;
  /** Nhãn ngắn dùng trong menu, bộ lọc. */
  short: string;
  flag: string;
  /** Ảnh minh họa của nhóm (public/images/dest). */
  photo: string;
  blurb: string;
  who: string[];
  courseSlugs: string[];
  courseNames: string[];
  raw: RawCourse[];
};

export type Course = {
  group: Group;
  slug: string;
  /** Tên ngắn (thẻ khóa, tiêu đề chi tiết). */
  name: string;
  /** Tiêu đề đầy đủ theo tài liệu trung tâm. */
  title: string;
  tagline: string;
  sessions?: string;
  sessionsShort: string;
  format: string;
  schedule: string;
  fee?: string;
  feeLabel: string;
  feePromo: boolean;
  intro?: string;
  content: Block[];
  results: Result[];
  url: string;
};

export const LANG_NAME: Record<LangKey, string> = { "tieng-anh": "Tiếng Anh", "tieng-duc": "Tiếng Đức" };

export const GROUPS: Group[] = [
  {
    lang: "tieng-anh", langName: "Tiếng Anh", slug: "giao-tiep", name: "Tiếng Anh giao tiếp", short: "Giao tiếp", flag: "co_nuoc_anh.jpg", photo: "london.jpg",
    raw: anhGiaoTiep, courseSlugs: ["lv1", "lv2", "lv3", "lv4"], courseNames: ["Tiếng Anh LV1", "Tiếng Anh LV2", "Tiếng Anh LV3", "Tiếng Anh LV4"],
    blurb: "Xây nền từ con số 0, mở rộng vốn từ, củng cố ngữ pháp và luyện phản xạ giao tiếp 1 kèm 1 với giáo viên.",
    who: ["Người mới bắt đầu hoặc mất gốc", "Người muốn tự tin giao tiếp trong công việc, đời sống", "Người cần lộ trình riêng, lịch học linh động"],
  },
  {
    lang: "tieng-anh", langName: "Tiếng Anh", slug: "ielts", name: "IELTS", short: "IELTS", flag: "co_nuoc_anh.jpg", photo: "study.jpg",
    raw: anhIelts, courseSlugs: ["ielts-0-3", "ielts-3-5", "ielts-5-6", "ielts-6-7"], courseNames: ["IELTS 0.0 → 3.0", "IELTS 3.0 → 5.0", "IELTS 5.0 → 6.0", "IELTS 6.0 → 7+"],
    blurb: "Lộ trình IELTS chia theo mốc band điểm, học 1 kèm 1 online.",
    who: ["Người cần chứng chỉ IELTS để du học, định cư, công việc", "Người muốn đi từng bước theo band điểm mục tiêu"],
  },
  {
    lang: "tieng-anh", langName: "Tiếng Anh", slug: "celpip", name: "CELPIP", short: "CELPIP", flag: "co_nuoc_canada.jpg", photo: "toronto.jpg",
    raw: anhCelpip, courseSlugs: ["celpip-0-2", "celpip-2-4", "celpip-4-6", "celpip-6-8", "celpip-8-9"], courseNames: ["CELPIP 0-2", "CELPIP 2-4", "CELPIP 4-6", "CELPIP 6-8", "CELPIP 8-9+"],
    blurb: "Luyện thi CELPIP theo từng mốc điểm, dành cho người Việt định cư, làm việc hoặc xin quốc tịch Canada.",
    who: ["Người Việt tại Canada hoặc dự định sang Canada", "Người cần điểm CELPIP để định cư, quốc tịch, công việc", "Người muốn nâng điểm theo từng kỹ năng"],
  },
  {
    lang: "tieng-anh", langName: "Tiếng Anh", slug: "quoc-tich", name: "Ôn thi quốc tịch Canada/Mỹ", short: "Quốc tịch", flag: "co_nuoc_canada.jpg", photo: "ottawa.jpg",
    raw: anhQuocTich, courseSlugs: ["on-thi-quoc-tich-canada-my"], courseNames: ["Ôn thi quốc tịch Canada/Mỹ"],
    blurb: "Ôn thi quốc tịch bằng tiếng Anh cho người Việt, học 1 kèm 1 online.",
    who: ["Người Việt chuẩn bị thi quốc tịch Canada hoặc Mỹ"],
  },
  {
    lang: "tieng-duc", langName: "Tiếng Đức", slug: "giao-tiep", name: "Tiếng Đức giao tiếp", short: "Giao tiếp", flag: "co_nuoc_duc.jpg", photo: "berlin.jpg",
    raw: ducGiaoTiep, courseSlugs: ["a1", "a2", "b1", "nails", "coaching-1-1"], courseNames: ["Tiếng Đức A1 giao tiếp", "Tiếng Đức A2 giao tiếp", "Tiếng Đức B1 giao tiếp", "Tiếng Đức ngành Nails", "Coaching giao tiếp 1-1"],
    blurb: "Từ A1 đến B1, học giao tiếp theo chủ đề thực tế; có khóa chuyên ngành Nails và coaching 1 kèm 1.",
    who: ["Người mới bắt đầu hoặc mất gốc", "Người làm Nails hoặc cần giao tiếp trong công việc", "Người rất bận, cần lịch học linh động"],
  },
  {
    lang: "tieng-duc", langName: "Tiếng Đức", slug: "chung-chi", name: "Tiếng Đức chứng chỉ", short: "Chứng chỉ", flag: "co_nuoc_duc.jpg", photo: "munich.jpg",
    raw: ducChungChi, courseSlugs: ["a1", "a2", "b1", "b2"], courseNames: ["Tiếng Đức A1 chứng chỉ", "Tiếng Đức A2 chứng chỉ", "Tiếng Đức B1 chứng chỉ", "Tiếng Đức B2"],
    blurb: "Luyện thi chứng chỉ tiếng Đức (Goethe, telc, ECL) từ A1 đến B2, bám cấu trúc đề thi.",
    who: ["Người cần chứng chỉ để định cư, du học, làm việc tại Đức", "Người muốn ôn đủ 4 kỹ năng theo đề thi"],
  },
  {
    lang: "tieng-duc", langName: "Tiếng Đức", slug: "quoc-tich", name: "Tiếng Đức quốc tịch", short: "Quốc tịch", flag: "co_nuoc_duc.jpg", photo: "reichstag.jpg",
    raw: ducQuocTich, courseSlugs: ["on-thi", "lid"], courseNames: ["Ôn thi quốc tịch Đức", "Luyện thi Leben in Deutschland (LiD)"],
    blurb: "Ôn thi quốc tịch Đức và luyện thi Leben in Deutschland (LiD) cho người Việt.",
    who: ["Người Việt chuẩn bị nhập quốc tịch Đức", "Người cần thi Leben in Deutschland"],
  },
];

const money = (fee?: string) => (fee ? fee.replace("/buổi", "đ/buổi") : "Liên hệ tư vấn");

export const groupUrl = (g: Pick<Group, "lang" | "slug">) => `/chuong-trinh-hoc/${g.lang}/${g.slug}`;

export const COURSES: Course[] = GROUPS.flatMap((g) =>
  g.raw.map((raw, i): Course => {
    const title = raw.title.replace(/^📣\s*/, "").trim();
    const tagline = ((title.split(" – ")[1] || raw.intro || g.blurb) as string).replace(/\s+/g, " ").slice(0, 130);
    const slug = g.courseSlugs[i];
    return {
      group: g,
      slug,
      name: g.courseNames[i],
      title,
      tagline: tagline.charAt(0).toUpperCase() + tagline.slice(1),
      sessions: raw.sessions,
      sessionsShort: raw.sessions?.match(/^\d+ buổi/)?.[0] ?? "",
      format: raw.format ?? "1 kèm 1 - Skype/Zoom/Meet",
      schedule: raw.schedule ?? "Linh động 24/7",
      fee: raw.fee,
      feeLabel: money(raw.fee),
      feePromo: Boolean(raw.feePromo),
      intro: raw.intro,
      content: raw.content ?? [],
      results: raw.results ?? [],
      url: `${groupUrl(g)}/${slug}`,
    };
  }),
);

export const getGroup = (lang: string, slug: string) => GROUPS.find((g) => g.lang === lang && g.slug === slug);
export const getCourse = (lang: string, group: string, slug: string) =>
  COURSES.find((c) => c.group.lang === lang && c.group.slug === group && c.slug === slug);
export const coursesOf = (g: Group) => COURSES.filter((c) => c.group === g);
