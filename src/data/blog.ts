/**
 * Bài viết blog (mục Tin tức) cho các khóa học hiện tại của VIETGEN.
 * Cấu trúc nội dung (`blocks`) lấy theo trang bài viết của template VSTEP: đoạn văn, tiêu đề, trích dẫn, danh sách, ảnh.
 *
 * Lưu ý khi cập nhật:
 * - Các thông tin về kỳ thi/quy định (số câu, điểm đậu, thang điểm...) có thể thay đổi, cần đối chiếu nguồn chính thức
 *   của đơn vị tổ chức thi trước khi đăng.
 * - Số buổi học lấy từ `src/data/programs/*`. Không ghi học phí trong bài viết để khỏi lệch khi đổi giá.
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "blockquote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "img"; src: string; alt: string };

export type BlogCategory = "Tiếng Đức" | "Tiếng Anh" | "Quốc tịch & định cư" | "Lộ trình";

export type BlogPost = {
  slug: string;
  title: string;
  /** Tiêu đề ngắn cho thẻ ở trang chủ. */
  shortTitle: string;
  /** Ngày đăng, định dạng ISO (yyyy-mm-dd). */
  date: string;
  author: string;
  category: BlogCategory;
  image: string;
  imageAlt: string;
  excerpt: string;
  /** Slug khóa học/nhóm chương trình liên quan, dùng cho nút "Xem khóa học" cuối bài. */
  relatedProgram: { label: string; href: string };
  blocks: BlogBlock[];
};

const AUTHOR = "VIETGEN";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "lo-trinh-hoc-tieng-duc-tu-a1-den-b1",
    title: "Lộ trình học tiếng Đức từ con số 0: A1 → A2 → B1 tại VIETGEN",
    shortTitle: "Lộ trình học tiếng Đức từ A1 đến B1",
    date: "2026-11-05",
    author: AUTHOR,
    category: "Tiếng Đức",
    image: "/images/co_nuoc_duc.jpg",
    imageAlt: "Lộ trình học tiếng Đức từ A1 đến B1",
    excerpt:
      "Mới bắt đầu học tiếng Đức nên đi theo thứ tự nào? Bài viết mô tả ba chặng A1, A2, B1 trong chương trình giao tiếp 1 kèm 1: mỗi chặng học gì, kéo dài bao nhiêu buổi và đạt được gì khi kết thúc.",
    relatedProgram: { label: "Tiếng Đức giao tiếp", href: "/chuong-trinh-hoc/tieng-duc/giao-tiep" },
    blocks: [
      {
        type: "p",
        text: "Tiếng Đức được chia theo Khung tham chiếu châu Âu (CEFR) thành các trình độ từ A1 đến C2. Với người mới bắt đầu, ba chặng đầu tiên là A1, A2 và B1. Đi đúng thứ tự, mỗi chặng đặt nền cho chặng sau, sẽ nhanh và đỡ nản hơn nhiều so với học nhảy cóc.",
      },
      { type: "h2", text: "Chặng 1 – A1: xây nền từ con số 0" },
      {
        type: "p",
        text: "Khóa tiếng Đức A1 giao tiếp được thiết kế cho người chưa từng học hoặc đã mất gốc. Chương trình gồm 32 buổi, mỗi buổi 75 phút, học 1 kèm 1 trực tuyến. Bạn làm quen với bảng chữ cái và phát âm, vốn từ về bản thân, gia đình, công việc, thời gian, mua sắm; cấu trúc câu đơn, cách chia động từ theo ngôi, danh từ – giống – mạo từ.",
      },
      {
        type: "ul",
        items: [
          "Giữa khóa (buổi 16): giới thiệu bản thân, hỏi đáp thông tin cá nhân, giao tiếp trong tình huống đơn giản.",
          "Cuối khóa (buổi 32): giao tiếp về bản thân, gia đình, công việc; nghe – nói – đọc – viết ở mức câu cơ bản.",
        ],
      },
      { type: "h2", text: "Chặng 2 – A2: giao tiếp theo tình huống đời sống" },
      {
        type: "p",
        text: "Ở A2 (38 buổi), trọng tâm chuyển từ “biết từ” sang “dùng được trong tình huống”: mua sắm, du lịch, hỏi đường, đi khám bệnh, mua thuốc, nói về kỳ nghỉ, sở thích, nơi sống. Bạn cũng học kể lại sự việc trong quá khứ và nói về dự định tương lai.",
      },
      { type: "h2", text: "Chặng 3 – B1: nói chủ động và tự nhiên hơn" },
      {
        type: "p",
        text: "B1 (46 buổi) mở rộng vốn từ theo cụm từ, thành ngữ; học các cấu trúc như câu điều kiện, mệnh đề quan hệ, câu bị động, câu so sánh để diễn đạt câu phức và trình bày quan điểm. Phát âm được luyện về trọng âm, ngữ điệu và cách nối câu.",
      },
      {
        type: "blockquote",
        text: "Học 1 kèm 1 cho phép giáo viên chỉnh phát âm và lỗi ngữ pháp ngay khi bạn mắc, thay vì để lỗi sai thành thói quen.",
      },
      { type: "h2", text: "Cần chứng chỉ thì sao?" },
      {
        type: "p",
        text: "Nếu mục tiêu là đi thi (Goethe, telc, ECL…), bạn có thể chuyển sang các khóa luyện thi chứng chỉ ở cùng trình độ. Lộ trình giao tiếp và lộ trình chứng chỉ dùng chung nền kiến thức, khác nhau ở phần luyện đề và chiến thuật làm bài.",
      },
      {
        type: "p",
        text: "Để biết nên bắt đầu từ chặng nào, bạn có thể đăng ký tư vấn: VIETGEN sẽ trao đổi về mục tiêu, thời gian rảnh và xếp lịch học linh động phù hợp.",
      },
    ],
  },
  {
    slug: "hoc-tieng-duc-giao-tiep-hay-luyen-thi-chung-chi",
    title: "Nên học tiếng Đức giao tiếp hay luyện thi chứng chỉ? Cách chọn phù hợp",
    shortTitle: "Tiếng Đức giao tiếp hay luyện thi chứng chỉ?",
    date: "2026-11-12",
    author: AUTHOR,
    category: "Tiếng Đức",
    image: "/images/co_nuoc_duc.jpg",
    imageAlt: "Chọn khóa tiếng Đức giao tiếp hoặc chứng chỉ",
    excerpt:
      "Hai hướng học cùng trình độ nhưng mục tiêu khác nhau. Bài viết giúp bạn so sánh khóa giao tiếp và khóa thi chứng chỉ A1, A2, B1 để chọn đúng ngay từ đầu.",
    relatedProgram: { label: "Tiếng Đức chứng chỉ", href: "/chuong-trinh-hoc/tieng-duc/chung-chi" },
    blocks: [
      {
        type: "p",
        text: "Nhiều bạn phân vân: cùng là A1, A2 hay B1, nên đăng ký khóa giao tiếp hay khóa thi chứng chỉ? Câu trả lời phụ thuộc vào việc bạn cần dùng tiếng Đức để làm gì và có hạn nộp chứng chỉ hay không.",
      },
      { type: "h2", text: "Khóa giao tiếp: học để dùng được" },
      {
        type: "ul",
        items: [
          "Tập trung vào từ vựng, ngữ pháp, phát âm và phản xạ trong tình huống đời sống.",
          "Học rộng hơn, ít bó theo format đề thi.",
          "Phù hợp khi bạn chuẩn bị sống, làm việc, du học hoặc đơn giản muốn nói được tiếng Đức.",
        ],
      },
      { type: "h2", text: "Khóa chứng chỉ: học để thi" },
      {
        type: "ul",
        items: [
          "Bám cấu trúc đề thi thật: Nghe (Hören), Đọc (Lesen), Viết (Schreiben), Nói (Sprechen).",
          "Luyện đề, học cách phân bổ thời gian và chiến thuật làm bài.",
          "Ở B1 có luyện theo định hướng Goethe, telc, ECL… tùy nhu cầu của học viên.",
        ],
      },
      { type: "h2", text: "Gợi ý chọn nhanh" },
      {
        type: "ul",
        items: [
          "Có lịch thi hoặc hạn nộp hồ sơ rõ ràng → ưu tiên khóa chứng chỉ.",
          "Chưa có hạn, muốn nền tảng chắc để dùng thực tế → khóa giao tiếp.",
          "Cần cả hai → học giao tiếp trước để có nền, rồi chuyển sang luyện thi ở cùng trình độ.",
        ],
      },
      {
        type: "blockquote",
        text: "Chứng chỉ cho biết bạn đạt mức nào ở một thời điểm, còn khả năng giao tiếp mới là thứ bạn dùng hằng ngày.",
      },
      {
        type: "p",
        text: "Quy định về loại chứng chỉ và trình độ tối thiểu phụ thuộc vào mục đích (học tập, làm việc, định cư) và cơ quan tiếp nhận. Hãy xác nhận yêu cầu cụ thể với nơi bạn nộp hồ sơ trước khi chọn kỳ thi. Nếu chưa chắc, bạn có thể để lại thông tin để được tư vấn lộ trình phù hợp.",
      },
    ],
  },
  {
    slug: "tieng-duc-nganh-nails-mau-cau-va-tu-vung",
    title: "Tiếng Đức ngành Nails: mẫu câu và từ vựng cần có khi làm ở tiệm",
    shortTitle: "Tiếng Đức ngành Nails: mẫu câu cần biết",
    date: "2026-11-19",
    author: AUTHOR,
    category: "Tiếng Đức",
    image: "/images/co_nuoc_duc.jpg",
    imageAlt: "Tiếng Đức giao tiếp ngành Nails",
    excerpt:
      "Đón khách, đặt lịch, tư vấn mẫu móng, báo giá, thanh toán, xử lý phàn nàn… Những tình huống thường gặp ở tiệm Nails tại Đức và một số mẫu câu để bắt đầu.",
    relatedProgram: { label: "Tiếng Đức giao tiếp", href: "/chuong-trinh-hoc/tieng-duc/giao-tiep" },
    blocks: [
      {
        type: "p",
        text: "Làm việc ở tiệm Nails tại Đức, ngoài tay nghề bạn còn cần nói được những câu rất cụ thể: chào khách, hỏi lịch hẹn, tư vấn màu và form móng, báo giá, thanh toán. Khóa tiếng Đức giao tiếp ngành Nails của VIETGEN (30 buổi, dành cho người mới bắt đầu) xây dựng quanh đúng các tình huống đó.",
      },
      { type: "h2", text: "Sáu nhóm tình huống thường gặp" },
      {
        type: "ul",
        items: [
          "Giao tiếp cơ bản: chào hỏi, đón khách, đặt lịch và xác nhận lịch hẹn.",
          "Từ vựng chuyên ngành: dịch vụ, dụng cụ, màu sắc, kiểu dáng, kỹ thuật làm móng.",
          "Tư vấn khách hàng: hỏi nhu cầu, giới thiệu dịch vụ, gợi ý mẫu, báo giá.",
          "Trong lúc làm: trao đổi về màu, độ dài, form móng, điều chỉnh theo yêu cầu.",
          "Thanh toán và chăm sóc khách: xác nhận hóa đơn, thanh toán, hẹn lịch lần sau.",
          "Xử lý tình huống: nhận phàn nàn, sửa móng, các việc phát sinh.",
        ],
      },
      { type: "h2", text: "Một số mẫu câu để bắt đầu" },
      {
        type: "ul",
        items: [
          "Guten Tag! Haben Sie einen Termin? – Chào bạn! Bạn có hẹn trước không?",
          "Welche Farbe möchten Sie? – Bạn muốn màu nào?",
          "Wie lang sollen die Nägel sein? – Bạn muốn móng dài bao nhiêu?",
          "Ist das so in Ordnung? – Như vậy ổn chưa ạ?",
          "Möchten Sie bar oder mit Karte zahlen? – Bạn trả tiền mặt hay thẻ?",
          "Möchten Sie gleich einen neuen Termin machen? – Bạn có muốn đặt luôn lịch lần tới không?",
        ],
      },
      {
        type: "blockquote",
        text: "Một câu hỏi đúng lúc, đúng giọng lịch sự giúp khách yên tâm hơn nhiều so với việc chỉ làm thật nhanh trong im lặng.",
      },
      {
        type: "p",
        text: "Một vài từ nền tảng bạn sẽ gặp liên tục: der Nagel (móng), der Nagellack (sơn móng), die Maniküre, die Feile (dũa), rund / eckig / mandelförmig (tròn / vuông / hình hạnh nhân). Học theo tình huống thật giúp bạn nhớ lâu hơn học danh sách từ rời rạc.",
      },
      {
        type: "p",
        text: "Khóa học bắt đầu từ vốn từ tiếng Đức cơ bản trong đời sống rồi kết hợp từ vựng và tình huống ngành Nails, nên bạn không cần biết trước tiếng Đức. Lịch học linh động, học 1 kèm 1 trực tuyến, phù hợp với người đi làm ca.",
      },
    ],
  },
  {
    slug: "luyen-thi-leben-in-deutschland-lid",
    title: "Luyện thi Leben in Deutschland (LiD): cấu trúc đề và cách ôn hiệu quả",
    shortTitle: "Luyện thi Leben in Deutschland (LiD)",
    date: "2026-11-26",
    author: AUTHOR,
    category: "Quốc tịch & định cư",
    image: "/images/co_nuoc_duc.jpg",
    imageAlt: "Ôn thi Leben in Deutschland",
    excerpt:
      "Bài thi Leben in Deutschland kiểm tra kiến thức về chính trị, lịch sử, xã hội Đức và bang nơi bạn sống. Cách chia nội dung ôn và lộ trình 6 buổi tại VIETGEN.",
    relatedProgram: { label: "Tiếng Đức quốc tịch", href: "/chuong-trinh-hoc/tieng-duc/quoc-tich" },
    blocks: [
      {
        type: "p",
        text: "Leben in Deutschland (LiD) là bài thi kiến thức về đời sống, luật pháp, lịch sử và xã hội Đức. Đề thi dùng câu hỏi trắc nghiệm lấy từ bộ 300 câu hỏi công khai, kèm các câu riêng của từng bang (Bundesland). Vì là bài thi đọc hiểu nội dung có sẵn, ôn đúng cách có thể rút ngắn thời gian đáng kể.",
      },
      { type: "h2", text: "Nội dung cần nắm" },
      {
        type: "ul",
        items: [
          "Tổng quan kỳ thi: cấu trúc đề, hình thức thi, cách tính điểm và các lưu ý quan trọng.",
          "Chính trị Đức: hệ thống nhà nước, luật pháp, quyền và nghĩa vụ của công dân.",
          "Lịch sử và xã hội: các sự kiện lịch sử, văn hóa, tôn giáo, đời sống xã hội.",
          "Câu hỏi riêng của bang bạn đang sinh sống.",
        ],
      },
      { type: "h2", text: "Cách ôn gợi ý" },
      {
        type: "ul",
        items: [
          "Nhận diện từ khóa trong câu hỏi trước khi đọc đáp án.",
          "Giải theo nhóm chủ đề thay vì làm lần lượt 300 câu.",
          "Với mỗi câu sai, ghi lại lý do và mẹo nhớ ngắn.",
          "Làm đề mô phỏng 33 câu để quen áp lực thời gian trước ngày thi.",
        ],
      },
      { type: "h2", text: "Lộ trình 6 buổi tại VIETGEN" },
      {
        type: "p",
        text: "Khóa luyện thi LiD gồm 6 buổi, mỗi buổi 90 phút, dành cả cho người mới bắt đầu. Học viên làm quen và đọc hiểu, nhận diện từ khóa trong câu hỏi, đi qua từng nhóm kiến thức, luyện giải bộ 300 câu (phân tích đáp án, mẹo ghi nhớ nhanh) và cuối cùng là luyện đề mô phỏng 33 câu để hướng tới kết quả đậu.",
      },
      {
        type: "blockquote",
        text: "Bài thi này không đòi hỏi tiếng Đức quá cao, nhưng cần hiểu đúng từ khóa của câu hỏi. Đó là chỗ luyện có người kèm giúp nhiều nhất.",
      },
      {
        type: "p",
        text: "Số câu, điểm đậu và thủ tục đăng ký có thể được cập nhật, bạn nên đối chiếu thông tin chính thức của cơ quan tổ chức thi trước khi đăng ký.",
      },
    ],
  },
  {
    slug: "celpip-la-gi-chon-level-phu-hop",
    title: "CELPIP là gì? Cách chọn khóa phù hợp: 0-2, 2-4, 4-6, 6-8, 8-9+",
    shortTitle: "CELPIP là gì? Chọn khóa phù hợp",
    date: "2026-12-03",
    author: AUTHOR,
    category: "Tiếng Anh",
    image: "/images/co_nuoc_canada.jpg",
    imageAlt: "Khóa học CELPIP cho người Việt tại Canada",
    excerpt:
      "CELPIP là bài thi tiếng Anh được dùng cho hồ sơ định cư và công việc tại Canada. Bài viết giải thích cấu trúc ngắn gọn và cách chọn trong năm khóa CELPIP theo mức điểm hiện tại của bạn.",
    relatedProgram: { label: "Tiếng Anh CELPIP", href: "/chuong-trinh-hoc/tieng-anh/celpip" },
    blocks: [
      {
        type: "p",
        text: "CELPIP (Canadian English Language Proficiency Index Program) là bài thi đánh giá tiếng Anh theo ngữ cảnh đời sống Canada, thường được yêu cầu trong hồ sơ nhập cư và phát triển công việc tại Canada. Bài thi kiểm tra bốn kỹ năng: Nghe, Nói, Đọc, Viết, làm trên máy tính.",
      },
      { type: "h2", text: "Chọn khóa theo mức hiện tại" },
      {
        type: "p",
        text: "VIETGEN chia chương trình CELPIP thành năm khóa theo mức điểm bạn đang ở và mục tiêu muốn đạt:",
      },
      {
        type: "ul",
        items: [
          "CELPIP 0-2 (35 buổi): dành cho người mới bắt đầu hoặc mất gốc, xây nền tiếng Anh từ đầu và làm quen định dạng bài thi.",
          "CELPIP 2-4 (28 buổi): đã có nền tảng cơ bản, củng cố và phát triển đồng đều 4 kỹ năng.",
          "CELPIP 4-6 (28 buổi): tập trung 4 kỹ năng và phương pháp làm bài theo tiêu chí chấm điểm.",
          "CELPIP 6-8 (28 buổi): hoàn thiện kỹ năng, tối ưu chiến thuật để nâng điểm phục vụ hồ sơ định cư, công việc.",
          "CELPIP 8-9+ (28 buổi): đã có nền tảng tốt, chinh phục mức điểm cao hơn bằng luyện đề chuyên sâu.",
        ],
      },
      { type: "h2", text: "Mỗi khóa học những gì?" },
      {
        type: "p",
        text: "Các khóa đều có chung khung: từ vựng theo chủ đề đời sống Canada (công việc, nhà ở, dịch vụ công cộng, sức khỏe, giáo dục), ngữ pháp, Nghe – Nói, Đọc – Viết và luyện thi CELPIP. Càng lên mức cao, phần luyện đề mô phỏng, phân tích lỗi theo từng kỹ năng và quản lý thời gian càng chiếm nhiều hơn.",
      },
      {
        type: "blockquote",
        text: "Chọn đúng mức ngay từ đầu tiết kiệm thời gian hơn cố học khóa quá cao so với nền tảng hiện tại.",
      },
      {
        type: "p",
        text: "Chưa biết mình đang ở mức nào? Bạn có thể đăng ký để được tư vấn và xác định điểm xuất phát. Mức điểm cần đạt phụ thuộc vào chương trình định cư hoặc vị trí công việc cụ thể của bạn, nên hãy kiểm tra yêu cầu chính thức trước khi đặt mục tiêu.",
      },
    ],
  },
  {
    slug: "8-dang-bai-speaking-celpip-va-cach-luyen",
    title: "8 dạng bài Speaking trong CELPIP và cách luyện phản xạ",
    shortTitle: "8 dạng bài Speaking CELPIP",
    date: "2026-12-08",
    author: AUTHOR,
    category: "Tiếng Anh",
    image: "/images/co_nuoc_canada.jpg",
    imageAlt: "Luyện Speaking CELPIP",
    excerpt:
      "Speaking CELPIP có 8 dạng bài với thời gian chuẩn bị và trả lời rất ngắn. Điểm qua từng dạng và những thói quen luyện tập giúp nói trôi chảy, triển khai ý rõ ràng.",
    relatedProgram: { label: "Tiếng Anh CELPIP", href: "/chuong-trinh-hoc/tieng-anh/celpip" },
    blocks: [
      {
        type: "p",
        text: "Phần Speaking của CELPIP gồm 8 dạng bài. Mỗi bài có thời gian chuẩn bị và thời gian nói rất ngắn nên điều quyết định điểm số không chỉ là từ vựng mà là khả năng phản xạ, triển khai ý có cấu trúc và giữ độ trôi chảy.",
      },
      { type: "h2", text: "8 dạng bài" },
      {
        type: "ul",
        items: [
          "Giving advice – đưa ra lời khuyên.",
          "Talking about a personal experience – kể về một trải nghiệm cá nhân.",
          "Describing a scene – mô tả một bức tranh/cảnh.",
          "Making predictions – dự đoán điều sẽ xảy ra.",
          "Comparing and persuading – so sánh và thuyết phục.",
          "Dealing with a difficult situation – xử lý một tình huống khó.",
          "Expressing opinions – nêu quan điểm.",
          "Describing an unusual situation – mô tả một tình huống bất thường.",
        ],
      },
      { type: "h2", text: "Cách luyện hiệu quả" },
      {
        type: "ul",
        items: [
          "Dùng khung trả lời cố định: ý chính → lý do → ví dụ → kết luận ngắn. Có khung thì không bị “đứng hình”.",
          "Luyện bấm giờ thật, tập nói liền mạch thay vì dừng sửa từng câu.",
          "Ghi âm lại, nghe và chép ra những chỗ ngập ngừng, lặp từ hoặc sai ngữ pháp lặp đi lặp lại.",
          "Học cụm từ nối tự nhiên (for example, on the other hand, as a result) để bài nói có mạch.",
          "Nhờ người chấm theo tiêu chí để biết bạn đang mất điểm ở đâu: độ trôi chảy, từ vựng, ngữ pháp hay nội dung.",
        ],
      },
      {
        type: "p",
        text: "Trong các khóa CELPIP từ 4-6 trở lên của VIETGEN, học viên thực hành đủ 8 dạng bài Speaking, cải thiện độ trôi chảy và khả năng triển khai ý, sau đó được phân tích lỗi theo từng kỹ năng. Học 1 kèm 1 giúp giáo viên nghe trọn bài nói của bạn và phản hồi cụ thể, điều khó có ở lớp đông.",
      },
      {
        type: "blockquote",
        text: "Nói trôi chảy là kỹ năng luyện được. Mỗi ngày 10–15 phút nói có bấm giờ hiệu quả hơn một buổi dài mỗi tuần.",
      },
    ],
  },
  {
    slug: "on-thi-quoc-tich-canada-discover-canada",
    title: "Ôn thi quốc tịch Canada: học từ tài liệu Discover Canada thế nào cho hiệu quả?",
    shortTitle: "Ôn thi quốc tịch Canada với Discover Canada",
    date: "2026-12-12",
    author: AUTHOR,
    category: "Quốc tịch & định cư",
    image: "/images/co_nuoc_canada.jpg",
    imageAlt: "Ôn thi quốc tịch Canada",
    excerpt:
      "Bài thi quốc tịch Canada dựa trên tài liệu chính thức Discover Canada. Những nhóm kiến thức cần nắm, cách đọc hiểu câu hỏi tiếng Anh và lộ trình 18 buổi tại VIETGEN.",
    relatedProgram: { label: "Tiếng Anh ôn thi quốc tịch", href: "/chuong-trinh-hoc/tieng-anh/quoc-tich" },
    blocks: [
      {
        type: "p",
        text: "Để nhập tịch Canada, người nộp hồ sơ thường phải qua bài kiểm tra kiến thức về đất nước (Canadian Citizenship Test). Nội dung xoay quanh tài liệu chính thức Discover Canada, nên chiến lược ôn tập đơn giản nhưng cần kiên trì: đọc hiểu tài liệu, hiểu câu hỏi tiếng Anh và luyện nhiều câu trắc nghiệm.",
      },
      { type: "h2", text: "Những nhóm kiến thức chính" },
      {
        type: "ul",
        items: [
          "Lịch sử hình thành Canada và các nhân vật quan trọng.",
          "Địa lý, các tỉnh bang và vùng lãnh thổ.",
          "Hệ thống chính trị, các cấp chính quyền, luật pháp.",
          "Biểu tượng quốc gia.",
          "Quyền và nghĩa vụ của công dân.",
        ],
      },
      { type: "h2", text: "Khó khăn thường gặp" },
      {
        type: "p",
        text: "Nhiều người đã biết nội dung nhưng sai vì không hiểu từ khóa trong câu hỏi tiếng Anh, hoặc nhầm các thuật ngữ chính trị – lịch sử. Vì vậy phần từ vựng chuyên đề và kỹ năng đọc câu hỏi quan trọng không kém việc học thuộc.",
      },
      { type: "h2", text: "Lộ trình 18 buổi tại VIETGEN" },
      {
        type: "ul",
        items: [
          "Từ vựng: làm quen thuật ngữ về lịch sử, địa lý, chính quyền, luật pháp, quyền và nghĩa vụ công dân.",
          "Kiến thức quốc tịch: theo từng chủ đề trong Discover Canada.",
          "Đọc hiểu: phân tích câu hỏi tiếng Anh, nhận diện từ khóa, hiểu nội dung tài liệu.",
          "Luyện thi: thực hành bộ câu hỏi trắc nghiệm theo cấu trúc thi thực tế, quản lý thời gian.",
          "Kiểm tra đánh giá: làm bài thi thử, củng cố phần còn thiếu.",
        ],
      },
      {
        type: "blockquote",
        text: "Hiểu đúng câu hỏi là một nửa đáp án. Hãy luyện đọc câu hỏi như luyện học thuộc nội dung.",
      },
      {
        type: "p",
        text: "Chương trình áp dụng cho người ôn thi quốc tịch Canada/Mỹ. Cấu trúc và nội dung thi có thể được cập nhật nên bạn cần đối chiếu thông tin chính thức từ cơ quan di trú của nước sở tại.",
      },
    ],
  },
  {
    slug: "hoc-1-kem-1-online-co-hieu-qua-khong",
    title: "Học 1 kèm 1 online có hiệu quả không? Cách tận dụng tối đa mỗi buổi học",
    shortTitle: "Học 1 kèm 1 online có hiệu quả không?",
    date: "2026-12-15",
    author: AUTHOR,
    category: "Lộ trình",
    image: "/images/banner/banner2.png",
    imageAlt: "Học ngoại ngữ 1 kèm 1 trực tuyến",
    excerpt:
      "Học 1 kèm 1 qua Zoom/Meet/Skype khác lớp đông ở đâu, ai phù hợp, và làm sao để mỗi buổi học thực sự tạo ra tiến bộ, kể cả khi lịch làm việc của bạn không cố định.",
    relatedProgram: { label: "Tiếng Đức coaching 1-1", href: "/chuong-trinh-hoc/tieng-duc/giao-tiep" },
    blocks: [
      {
        type: "p",
        text: "Học 1 kèm 1 trực tuyến là hình thức mỗi buổi chỉ có một giáo viên và một học viên, học qua Zoom, Google Meet hoặc Skype. Hiệu quả của nó đến từ việc toàn bộ thời gian buổi học dành cho bạn, nhưng chỉ phát huy khi bạn biết cách dùng.",
      },
      { type: "h2", text: "Khác gì lớp đông?" },
      {
        type: "ul",
        items: [
          "Lộ trình và tốc độ theo từng người, không phải theo trung bình cả lớp.",
          "Giáo viên nghe trọn bài nói của bạn và sửa phát âm, ngữ pháp ngay tại chỗ.",
          "Lịch học linh động, có thể sắp xếp theo giờ làm việc, kể cả ca tối hoặc cuối tuần.",
          "Nội dung có thể điều chỉnh theo mục tiêu: giao tiếp, thi chứng chỉ, ôn thi quốc tịch hay một ngành nghề cụ thể.",
        ],
      },
      { type: "h2", text: "Ai phù hợp?" },
      {
        type: "ul",
        items: [
          "Người mất gốc, ngại nói trước đông người.",
          "Người đi làm bận rộn, khó học đều đặn một khung giờ cố định.",
          "Người có mục tiêu gấp hoặc rất cụ thể (thi chứng chỉ, phỏng vấn, đi nước ngoài).",
        ],
      },
      { type: "h2", text: "Năm cách để mỗi buổi học có giá trị" },
      {
        type: "ul",
        items: [
          "Nói rõ mục tiêu và hạn chót cho giáo viên ngay buổi đầu.",
          "Chuẩn bị 2–3 câu hỏi hoặc tình huống thật của bạn trước mỗi buổi.",
          "Ghi âm buổi nói (nếu giáo viên đồng ý) để nghe lại và chỉnh lỗi.",
          "Làm bài tập giáo viên giao trước buổi sau để không học lại từ đầu.",
          "Đánh giá tiến độ định kỳ cùng giáo viên và điều chỉnh phương pháp.",
        ],
      },
      {
        type: "blockquote",
        text: "Ít nhưng đều và đúng trọng tâm thường hiệu quả hơn học dồn rồi nghỉ dài.",
      },
      {
        type: "p",
        text: "Với những người rất bận, VIETGEN có khóa coaching 1-1 tiếng Đức: đánh giá năng lực đầu vào, xây dựng lộ trình cá nhân, học trực tuyến theo nhu cầu, chấm chữa bài và theo dõi tiến độ. Bạn có thể đăng ký tư vấn để được gợi ý hình thức phù hợp.",
      },
    ],
  },
];

/** Bài mới nhất trước. */
export const BLOG_POSTS_SORTED = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Ngày dạng "15 Tháng 12, 2026" như template. */
export function formatBlogDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} Tháng ${m}, ${y}`;
}
