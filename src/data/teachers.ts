export type Teacher = {
  name: string;
  image: string;
  certificate: string;
  bio: string[];
  /** Ngôn ngữ giảng dạy, suy từ chứng chỉ/tiểu sử – cần trung tâm xác nhận. */
  languages: ("anh" | "duc")[];
};

export const TEACHERS: Teacher[] = [
  {
    "name": "Khúc Kiều Trang",
    "image": "/images/giao_vien/giao_vien_1.png",
    "certificate": "IELTS 8.5",
    "bio": [
      "Học MA Communications tại University of Greenwich.",
      "– Sống tại London, UK từ 2016",
      "– Tốt nghiệp Sư phạm Tiếng Anh, 8 năm kinh nghiệm dạy IELTS"
    ],
    "languages": [
      "anh"
    ]
  },
  {
    "name": "Nguyễn Quang Huy",
    "image": "/images/giao_vien/giao_vien_2.jpg",
    "certificate": "C2 tiếng Đức & IELTS 8.5",
    "bio": [
      "Thạc sĩ chuyên ngành Giáo dục Đại học với chuyên ngành tiếng Đức – Sinh sống và giảng dạy tại Berlin 8 năm",
      "– Chuyên ôn thi giao tiếp và quốc tịch Đức"
    ],
    "languages": [
      "anh",
      "duc"
    ]
  },
  {
    "name": "Trần Lệ My",
    "image": "/images/giao_vien/giao_vien_3.png",
    "certificate": "IELTS 8.0",
    "bio": [
      "Tốt nghiệp: Đại học Southern New Hampshire Mỹ, Đại học Ngoại ngữ, ĐH Quốc gia Hà Nội - Sống và làm việc tại: New Hampshire, Mỹ",
      "- Chứng chỉ giảng dạy ngôn ngữ TESOL",
      "- Có kinh nghiệm ôn thi Quốc Tịch Mỹ"
    ],
    "languages": [
      "anh"
    ]
  },
  {
    "name": "Trịnh Kiều Anh",
    "image": "/images/giao_vien/giao_vien_4.png",
    "certificate": "C1 tiếng Đức & 8.0 IELTS",
    "bio": [
      "Tốt nghiệp Master of TESOL, National Chiao Tung University, Taiwan",
      "- Tốt nghiệp đại học Ngoại Thương",
      "- Có kinh nghiệm ôn Tiếng Anh và Tiếng Đức giao tiếp 6 năm"
    ],
    "languages": [
      "anh",
      "duc"
    ]
  },
  {
    "name": "Trần Tuệ Minh",
    "image": "/images/giao_vien/giao_vien_5.png",
    "certificate": "IELTS 8.5",
    "bio": [
      "- Tốt nghiệp MA TESOL tại Victoria University of Wellington, Đại học Hà Nội",
      "- Kinh học tập và làm việc tại New Zealand 5 năm",
      "- Có kinh nghiệm ôn thi IELTS, chuyên sâu Writing, Speaking"
    ],
    "languages": [
      "anh"
    ]
  },
  {
    "name": "Như Thạch Thảo",
    "image": "/images/giao_vien/giao_vien_6.png",
    "certificate": "IELTS 9.0",
    "bio": [
      "– Từng học tại TCU Texas Christian University",
      "– Sống tại Fort Worth, Texas",
      "– Tốt nghiệp Sư phạm Tiếng Anh, 10 năm kinh nghiệm dạy IELTS"
    ],
    "languages": [
      "anh"
    ]
  }
];
