import type { TestSection } from "./types";

/**
 * Ngân hàng câu hỏi test trình độ tiếng Anh (ngữ pháp, từ vựng, đọc hiểu; mức A2–B2).
 * Mỗi lần làm bài, hệ thống rút ngẫu nhiên theo `blueprint` trong config.ts.
 */
export const EN_BANK: TestSection[] = [
 {
  "id": "grammar",
  "title": "Phần 1: Ngữ pháp",
  "description": "Chọn đáp án đúng để hoàn thành câu.",
  "type": "multiple_choice",
  "questions": [
   {
    "id": "g1",
    "level": "A2",
    "question": "She ______ to the English club every Saturday morning.",
    "options": [
     "is go",
     "go",
     "going",
     "goes"
    ],
    "answer": 3,
    "explanation": "Chủ ngữ \"She\" là ngôi thứ ba số ít ở thì hiện tại đơn, nên động từ thêm -es: goes."
   },
   {
    "id": "g2",
    "level": "A2",
    "question": "There aren't ______ students in the classroom today.",
    "options": [
     "many",
     "much",
     "a lot",
     "some"
    ],
    "answer": 0,
    "explanation": "\"Students\" là danh từ đếm được số nhiều. Trong câu phủ định ta dùng \"many\"."
   },
   {
    "id": "g3",
    "level": "A2",
    "question": "My brother is ______ than me, but I am taller.",
    "options": [
     "oldest",
     "old",
     "more old",
     "older"
    ],
    "answer": 3,
    "explanation": "Có \"than\" nên dùng so sánh hơn. \"Old\" là tính từ ngắn, thêm -er: older."
   },
   {
    "id": "g4",
    "level": "A2",
    "question": "I ______ my homework when my mother came home.",
    "options": [
     "did",
     "do",
     "have done",
     "was doing"
    ],
    "answer": 3,
    "explanation": "Hành động đang diễn ra thì bị cắt ngang bởi hành động khác, dùng quá khứ tiếp diễn: was doing."
   },
   {
    "id": "g5",
    "level": "B1",
    "question": "If I ______ more time, I would take an extra English course.",
    "options": [
     "will have",
     "had",
     "would have",
     "have"
    ],
    "answer": 1,
    "explanation": "Câu điều kiện loại 2 (giả định trái hiện tại): If + quá khứ đơn, would + V."
   },
   {
    "id": "g6",
    "level": "B1",
    "question": "The report ______ by the marketing team last week.",
    "options": [
     "was prepared",
     "prepared",
     "has prepared",
     "is preparing"
    ],
    "answer": 0,
    "explanation": "Báo cáo được chuẩn bị, nên dùng bị động. Mốc \"last week\" là quá khứ: was prepared."
   },
   {
    "id": "g7",
    "level": "B1",
    "question": "I have been learning English ______ five years.",
    "options": [
     "for",
     "since",
     "from",
     "during"
    ],
    "answer": 0,
    "explanation": "\"For\" đi với khoảng thời gian (five years); \"since\" đi với mốc thời gian cụ thể."
   },
   {
    "id": "g8",
    "level": "B1",
    "question": "She asked me where I ______ the previous summer.",
    "options": [
     "go",
     "will go",
     "had gone",
     "went"
    ],
    "answer": 2,
    "explanation": "Câu tường thuật lùi thì: quá khứ đơn lùi thành quá khứ hoàn thành (had gone)."
   },
   {
    "id": "g9",
    "level": "B1",
    "question": "The man ______ car was stolen reported it to the police.",
    "options": [
     "whom",
     "whose",
     "who",
     "which"
    ],
    "answer": 1,
    "explanation": "\"Whose\" chỉ quan hệ sở hữu: chiếc xe của người đàn ông đó."
   },
   {
    "id": "g10",
    "level": "B2",
    "question": "Not until the meeting ended ______ the seriousness of the problem.",
    "options": [
     "we did realize",
     "we realized",
     "did we realize",
     "had we realized"
    ],
    "answer": 2,
    "explanation": "\"Not until\" đứng đầu câu gây đảo ngữ: did + chủ ngữ + V nguyên thể."
   },
   {
    "id": "g11",
    "level": "B2",
    "question": "I would rather you ______ anything about this to my colleagues.",
    "options": [
     "won't say",
     "don't say",
     "didn't say",
     "not saying"
    ],
    "answer": 2,
    "explanation": "\"Would rather + S + quá khứ đơn\" diễn tả mong muốn người khác làm gì ở hiện tại."
   },
   {
    "id": "g12",
    "level": "B2",
    "question": "______ the heavy traffic, we still arrived at the airport on time.",
    "options": [
     "However",
     "Despite",
     "Although",
     "Because of"
    ],
    "answer": 1,
    "explanation": "\"Despite\" + cụm danh từ. \"Although\" phải đi với mệnh đề có chủ ngữ và động từ."
   },
   {
    "id": "bg1",
    "level": "A2",
    "question": "My parents ______ in Hanoi since 2010.",
    "options": [
     "have lived",
     "are living",
     "lived",
     "live"
    ],
    "answer": 0,
    "explanation": "\"Since 2010\" chỉ hành động bắt đầu trong quá khứ và kéo dài đến nay, nên dùng hiện tại hoàn thành: have lived."
   },
   {
    "id": "bg2",
    "level": "A2",
    "question": "Look! The children ______ football in the yard.",
    "options": [
     "played",
     "are playing",
     "play",
     "plays"
    ],
    "answer": 1,
    "explanation": "\"Look!\" báo hiệu hành động đang xảy ra ngay lúc nói, nên dùng hiện tại tiếp diễn: are playing."
   },
   {
    "id": "bg3",
    "level": "A2",
    "question": "There is ______ milk left in the fridge.",
    "options": [
     "a little",
     "many",
     "several",
     "a few"
    ],
    "answer": 0,
    "explanation": "\"Milk\" là danh từ không đếm được nên đi với \"a little\"; \"a few\", \"many\", \"several\" chỉ dùng cho danh từ đếm được."
   },
   {
    "id": "bg4",
    "level": "A2",
    "question": "She is ______ university student in her second year.",
    "options": [
     "an",
     "the",
     "a",
     "no article"
    ],
    "answer": 2,
    "explanation": "\"University\" bắt đầu bằng âm /j/ (phụ âm) nên dùng mạo từ \"a\", không dùng \"an\"."
   },
   {
    "id": "bg5",
    "level": "A2",
    "question": "We ______ go to school on Sundays.",
    "options": [
     "couldn't",
     "don't have to",
     "mustn't",
     "shouldn't"
    ],
    "answer": 1,
    "explanation": "\"Don't have to\" nghĩa là không bắt buộc; \"mustn't\" lại mang nghĩa cấm, không hợp ngữ cảnh."
   },
   {
    "id": "bg6",
    "level": "A2",
    "question": "This is the ______ film I have ever seen.",
    "options": [
     "most good",
     "good",
     "better",
     "best"
    ],
    "answer": 3,
    "explanation": "Cấu trúc \"the + so sánh nhất + I have ever seen\". Dạng so sánh nhất của \"good\" là \"best\"."
   },
   {
    "id": "bg7",
    "level": "A2",
    "question": "My father enjoys ______ in the garden at weekends.",
    "options": [
     "working",
     "to work",
     "works",
     "work"
    ],
    "answer": 0,
    "explanation": "Sau động từ \"enjoy\" luôn dùng danh động từ (V-ing): working."
   },
   {
    "id": "bg8",
    "level": "A2",
    "question": "The train ______ at 7.30 every morning.",
    "options": [
     "left",
     "is leaving",
     "leaves",
     "leave"
    ],
    "answer": 2,
    "explanation": "Lịch trình cố định lặp lại hằng ngày dùng hiện tại đơn; chủ ngữ số ít nên động từ thêm -s: leaves."
   },
   {
    "id": "bg9",
    "level": "A2",
    "question": "I was tired, ______ I went to bed early.",
    "options": [
     "so",
     "because",
     "but",
     "although"
    ],
    "answer": 0,
    "explanation": "Mệnh đề sau là kết quả của mệnh đề trước nên dùng liên từ chỉ kết quả \"so\"."
   },
   {
    "id": "bg10",
    "level": "A2",
    "question": "He didn't ______ his homework yesterday.",
    "options": [
     "doing",
     "does",
     "did",
     "do"
    ],
    "answer": 3,
    "explanation": "Sau trợ động từ \"didn't\" phải dùng động từ nguyên thể không \"to\": do."
   },
   {
    "id": "bg11",
    "level": "A2",
    "question": "Our new flat is ______ the city centre.",
    "options": [
     "nearby to",
     "near",
     "nearly",
     "near to"
    ],
    "answer": 1,
    "explanation": "\"Near\" là giới từ đứng trực tiếp trước danh từ; \"nearly\" nghĩa là gần như, không chỉ vị trí."
   },
   {
    "id": "bg12",
    "level": "A2",
    "question": "Where ______ you born?",
    "options": [
     "did",
     "were",
     "was",
     "are"
    ],
    "answer": 1,
    "explanation": "\"Be born\" là cấu trúc bị động cố định ở quá khứ; chủ ngữ \"you\" đi với \"were\"."
   },
   {
    "id": "bg13",
    "level": "A2",
    "question": "I bought this dictionary ______ my little sister.",
    "options": [
     "for",
     "at",
     "to",
     "with"
    ],
    "answer": 0,
    "explanation": "\"Buy something for somebody\" nghĩa là mua cái gì cho ai; không dùng \"to\" với động từ buy."
   },
   {
    "id": "bg14",
    "level": "A2",
    "question": "She can speak English, and ______ can her brother.",
    "options": [
     "also",
     "too",
     "either",
     "so"
    ],
    "answer": 3,
    "explanation": "Cấu trúc \"so + trợ động từ + chủ ngữ\" dùng để đồng tình ở câu khẳng định."
   },
   {
    "id": "bg15",
    "level": "B1",
    "question": "By the time we arrived, the film ______.",
    "options": [
     "was starting",
     "started",
     "has started",
     "had started"
    ],
    "answer": 3,
    "explanation": "Hành động xảy ra trước một mốc quá khứ khác dùng quá khứ hoàn thành: had started."
   },
   {
    "id": "bg16",
    "level": "B1",
    "question": "This bridge ______ in 1998 and is still in good condition.",
    "options": [
     "is building",
     "has built",
     "was built",
     "built"
    ],
    "answer": 2,
    "explanation": "Cây cầu được xây nên dùng bị động; mốc 1998 là quá khứ nên dùng was built."
   },
   {
    "id": "bg17",
    "level": "B1",
    "question": "If you heat ice, it ______.",
    "options": [
     "would melt",
     "melts",
     "melted",
     "will have melted"
    ],
    "answer": 1,
    "explanation": "Câu điều kiện loại 0 diễn tả sự thật hiển nhiên: cả hai mệnh đề đều dùng hiện tại đơn."
   },
   {
    "id": "bg18",
    "level": "B1",
    "question": "The book ______ I borrowed from the library is really interesting.",
    "options": [
     "whose",
     "what",
     "who",
     "which"
    ],
    "answer": 3,
    "explanation": "Đại từ quan hệ thay cho vật (the book) là \"which\"; \"what\" không dùng làm đại từ quan hệ."
   },
   {
    "id": "bg19",
    "level": "B1",
    "question": "He told me that he ______ the email the day before.",
    "options": [
     "had sent",
     "sent",
     "sends",
     "will send"
    ],
    "answer": 0,
    "explanation": "Câu tường thuật lùi thì: quá khứ đơn lùi thành quá khứ hoàn thành (had sent)."
   },
   {
    "id": "bg20",
    "level": "B1",
    "question": "You ______ be tired after such a long flight.",
    "options": [
     "need",
     "should",
     "must",
     "can't"
    ],
    "answer": 2,
    "explanation": "\"Must\" diễn tả suy đoán gần như chắc chắn ở hiện tại: chắc hẳn bạn mệt."
   },
   {
    "id": "bg21",
    "level": "B1",
    "question": "I don't mind ______ overtime if the project is urgent.",
    "options": [
     "to work",
     "working",
     "work",
     "worked"
    ],
    "answer": 1,
    "explanation": "Sau \"don't mind\" phải dùng danh động từ (V-ing): working."
   },
   {
    "id": "bg22",
    "level": "B1",
    "question": "She promised ______ me as soon as she got home.",
    "options": [
     "to call",
     "calling",
     "called",
     "call"
    ],
    "answer": 0,
    "explanation": "Động từ \"promise\" đi với động từ nguyên thể có \"to\": promise to do something."
   },
   {
    "id": "bg23",
    "level": "B1",
    "question": "The more you practise, ______ you will become.",
    "options": [
     "more confident",
     "the most confident",
     "the confident",
     "the more confident"
    ],
    "answer": 3,
    "explanation": "Cấu trúc so sánh kép \"The more..., the more...\". \"Confident\" là tính từ dài nên dùng \"the more confident\"."
   },
   {
    "id": "bg24",
    "level": "B1",
    "question": "I wish I ______ how to drive a car.",
    "options": [
     "have known",
     "will know",
     "knew",
     "know"
    ],
    "answer": 2,
    "explanation": "\"Wish\" diễn tả điều trái với hiện tại thì mệnh đề sau lùi về quá khứ đơn: knew."
   },
   {
    "id": "bg25",
    "level": "B1",
    "question": "We have known each other ______ we were at primary school.",
    "options": [
     "when",
     "for",
     "since",
     "during"
    ],
    "answer": 2,
    "explanation": "\"Since\" đi với mốc thời gian bắt đầu; \"for\" đi với khoảng thời gian kéo dài."
   },
   {
    "id": "bg26",
    "level": "B1",
    "question": "Neither the teacher nor the students ______ satisfied with the result.",
    "options": [
     "was",
     "has been",
     "were",
     "is"
    ],
    "answer": 2,
    "explanation": "Với \"neither... nor...\", động từ chia theo chủ ngữ đứng gần nhất là \"the students\" (số nhiều)."
   },
   {
    "id": "bg27",
    "level": "B1",
    "question": "This room ______ every morning by the cleaning staff.",
    "options": [
     "has cleaned",
     "cleans",
     "is cleaning",
     "is cleaned"
    ],
    "answer": 3,
    "explanation": "Căn phòng được dọn nên dùng bị động hiện tại đơn: is cleaned."
   },
   {
    "id": "bg28",
    "level": "B1",
    "question": "He is interested ______ learning more about Vietnamese culture.",
    "options": [
     "on",
     "in",
     "about",
     "for"
    ],
    "answer": 1,
    "explanation": "Cụm cố định \"be interested in + V-ing/danh từ\" nghĩa là quan tâm đến."
   },
   {
    "id": "bg29",
    "level": "B1",
    "question": "I'd rather ______ at home tonight than go out.",
    "options": [
     "to stay",
     "staying",
     "stayed",
     "stay"
    ],
    "answer": 3,
    "explanation": "\"Would rather + V nguyên thể không to\" khi chủ ngữ tự làm hành động đó."
   },
   {
    "id": "bg30",
    "level": "B1",
    "question": "The weather was terrible; ______, the festival went ahead.",
    "options": [
     "however",
     "because",
     "therefore",
     "moreover"
    ],
    "answer": 0,
    "explanation": "Hai vế mang ý tương phản nên dùng từ nối \"however\" (tuy nhiên)."
   },
   {
    "id": "bg31",
    "level": "B1",
    "question": "She asked me ______ I had finished the report.",
    "options": [
     "what",
     "whether",
     "which",
     "that"
    ],
    "answer": 1,
    "explanation": "Tường thuật câu hỏi Yes/No dùng \"whether\" hoặc \"if\", không dùng \"that\"."
   },
   {
    "id": "bg32",
    "level": "B1",
    "question": "It's the first time I ______ such a beautiful beach.",
    "options": [
     "have seen",
     "had seen",
     "saw",
     "see"
    ],
    "answer": 0,
    "explanation": "Sau \"It's the first time\" dùng hiện tại hoàn thành: have seen."
   },
   {
    "id": "bg33",
    "level": "B1",
    "question": "Hoa is used to ______ up early because of her job.",
    "options": [
     "get",
     "got",
     "gets",
     "getting"
    ],
    "answer": 3,
    "explanation": "Trong \"be used to\", \"to\" là giới từ nên theo sau là V-ing: getting."
   },
   {
    "id": "bg34",
    "level": "B1",
    "question": "There aren't many hotels here, ______ there?",
    "options": [
     "aren't",
     "do",
     "is",
     "are"
    ],
    "answer": 3,
    "explanation": "Câu hỏi đuôi của mệnh đề phủ định phải ở dạng khẳng định và chia theo \"there are\"."
   },
   {
    "id": "bg35",
    "level": "B2",
    "question": "If she ______ harder last term, she would have passed the exam.",
    "options": [
     "had studied",
     "has studied",
     "studied",
     "would study"
    ],
    "answer": 0,
    "explanation": "Câu điều kiện loại 3 (trái với quá khứ): If + had + V3, would have + V3."
   },
   {
    "id": "bg36",
    "level": "B2",
    "question": "Rarely ______ such a well-organised conference.",
    "options": [
     "I have attended",
     "did I attended",
     "have I attended",
     "I attended"
    ],
    "answer": 2,
    "explanation": "Trạng từ phủ định \"Rarely\" đứng đầu câu gây đảo ngữ: trợ động từ đứng trước chủ ngữ."
   },
   {
    "id": "bg37",
    "level": "B2",
    "question": "The manager insisted that every report ______ submitted before Friday.",
    "options": [
     "is",
     "be",
     "will be",
     "was"
    ],
    "answer": 1,
    "explanation": "Câu giả định sau \"insist that\" dùng động từ nguyên thể không chia: (should) be submitted."
   },
   {
    "id": "bg38",
    "level": "B2",
    "question": "I wish I ______ the job offer when I had the chance.",
    "options": [
     "had accepted",
     "have accepted",
     "would accept",
     "accepted"
    ],
    "answer": 0,
    "explanation": "\"Wish\" tiếc nuối về quá khứ dùng quá khứ hoàn thành: had accepted."
   },
   {
    "id": "bg39",
    "level": "B2",
    "question": "The candidate, ______ qualifications impressed the panel, was offered the post.",
    "options": [
     "that",
     "which",
     "whose",
     "who"
    ],
    "answer": 2,
    "explanation": "\"Whose\" chỉ sở hữu (bằng cấp của ứng viên) và dùng được trong mệnh đề quan hệ không xác định."
   },
   {
    "id": "bg40",
    "level": "B2",
    "question": "Had I known about the traffic, I ______ an earlier train.",
    "options": [
     "would take",
     "would have taken",
     "had taken",
     "will take"
    ],
    "answer": 1,
    "explanation": "Đây là điều kiện loại 3 đảo ngữ (bỏ \"if\"), mệnh đề chính dùng would have + V3."
   },
   {
    "id": "bg41",
    "level": "B2",
    "question": "No sooner ______ the station than the train pulled in.",
    "options": [
     "had we reached",
     "did we reach",
     "we had reached",
     "we reached"
    ],
    "answer": 0,
    "explanation": "Cấu trúc \"No sooner had + S + V3 ... than + quá khứ đơn\" với đảo ngữ."
   },
   {
    "id": "bg42",
    "level": "B2",
    "question": "He is said ______ in Australia for over a decade.",
    "options": [
     "to live",
     "to have lived",
     "that he lived",
     "living"
    ],
    "answer": 1,
    "explanation": "Bị động với \"be said\": hành động xảy ra trước nên dùng to have + V3 (to have lived)."
   },
   {
    "id": "bg43",
    "level": "B2",
    "question": "______ the budget was limited, the team completed the project successfully.",
    "options": [
     "Despite",
     "Because of",
     "Even though",
     "In spite of"
    ],
    "answer": 2,
    "explanation": "Sau chỗ trống là mệnh đề đầy đủ nên dùng liên từ \"Even though\"; despite và in spite of chỉ đi với cụm danh từ."
   },
   {
    "id": "bg44",
    "level": "B2",
    "question": "It is high time the government ______ stricter rules on air pollution.",
    "options": [
     "introduces",
     "introduced",
     "will introduce",
     "introduce"
    ],
    "answer": 1,
    "explanation": "Cấu trúc \"It is high time + S + quá khứ đơn\" diễn tả việc lẽ ra phải làm từ lâu."
   },
   {
    "id": "bg45",
    "level": "B2",
    "question": "______ in a hurry, she forgot to lock the office door.",
    "options": [
     "She was",
     "To be",
     "Been",
     "Being"
    ],
    "answer": 3,
    "explanation": "Mệnh đề phân từ rút gọn chỉ nguyên nhân dùng V-ing: Being in a hurry = Because she was in a hurry."
   },
   {
    "id": "bg46",
    "level": "B2",
    "question": "The faster the economy grows, the ______ pressure there is on natural resources.",
    "options": [
     "great",
     "more great",
     "greatest",
     "greater"
    ],
    "answer": 3,
    "explanation": "Vế thứ hai của so sánh kép cũng phải ở dạng so sánh hơn: the greater."
   },
   {
    "id": "bg47",
    "level": "B2",
    "question": "We must leave now; ______, we will miss the last bus.",
    "options": [
     "therefore",
     "besides",
     "otherwise",
     "nevertheless"
    ],
    "answer": 2,
    "explanation": "\"Otherwise\" nghĩa là nếu không thì, diễn tả hậu quả nếu không thực hiện hành động trên."
   },
   {
    "id": "bg48",
    "level": "B2",
    "question": "Only after the results were announced ______ how much work had been involved.",
    "options": [
     "understood we",
     "we understood",
     "did we understand",
     "we did understand"
    ],
    "answer": 2,
    "explanation": "\"Only after + mệnh đề\" đứng đầu câu gây đảo ngữ ở mệnh đề chính: did + S + V nguyên thể."
   }
  ]
 },
 {
  "id": "vocabulary",
  "title": "Phần 2: Từ vựng – Điền khuyết",
  "description": "Gõ một từ thích hợp vào chỗ trống. Không phân biệt chữ hoa, chữ thường.",
  "type": "fill_blank",
  "questions": [
   {
    "id": "v1",
    "level": "A2",
    "question": "I usually ______ up at six o'clock in the morning.",
    "answer": [
     "get",
     "wake"
    ],
    "hint": "động từ chỉ việc thức dậy",
    "explanation": "\"Get up\" hoặc \"wake up\" đều dùng để nói về việc thức dậy buổi sáng."
   },
   {
    "id": "v2",
    "level": "A2",
    "question": "My sister is very ______ at playing the piano. She practises every day.",
    "answer": [
     "good"
    ],
    "hint": "be good at = giỏi về",
    "explanation": "Cụm cố định \"be good at something\" nghĩa là giỏi làm việc gì."
   },
   {
    "id": "v3",
    "level": "A2",
    "question": "Could you please turn ______ the lights? The room is too dark.",
    "answer": [
     "on"
    ],
    "hint": "trái nghĩa với off",
    "explanation": "\"Turn on\" nghĩa là bật thiết bị; \"turn off\" là tắt."
   },
   {
    "id": "v4",
    "level": "B1",
    "question": "She applied ______ a scholarship to study abroad next year.",
    "answer": [
     "for"
    ],
    "hint": "giới từ đi với apply khi nộp đơn xin",
    "explanation": "\"Apply for something\" nghĩa là nộp đơn xin cái gì (học bổng, công việc)."
   },
   {
    "id": "v5",
    "level": "B1",
    "question": "The company is looking ______ a qualified English teacher.",
    "answer": [
     "for"
    ],
    "hint": "look ... = tìm kiếm",
    "explanation": "\"Look for\" nghĩa là tìm kiếm. Phân biệt với \"look after\" (chăm sóc)."
   },
   {
    "id": "v6",
    "level": "B1",
    "question": "In ______ of the bad weather, the outdoor event was cancelled.",
    "answer": [
     "spite"
    ],
    "hint": "in ... of = mặc dù",
    "explanation": "\"In spite of\" + cụm danh từ, nghĩa là mặc dù, tương đương \"despite\"."
   },
   {
    "id": "v7",
    "level": "B1",
    "question": "Learning a language ______ a lot of time and patience.",
    "answer": [
     "takes",
     "requires",
     "needs"
    ],
    "hint": "động từ nghĩa là đòi hỏi, cần",
    "explanation": "\"Take time\" là cụm thông dụng; \"require\" và \"need\" cũng đúng về nghĩa."
   },
   {
    "id": "v8",
    "level": "B2",
    "question": "The new policy will come ______ effect at the beginning of next month.",
    "answer": [
     "into"
    ],
    "hint": "come ... effect = có hiệu lực",
    "explanation": "\"Come into effect\" là cụm cố định nghĩa là bắt đầu có hiệu lực."
   },
   {
    "id": "v9",
    "level": "B2",
    "question": "Her argument was so convincing that nobody could ______ it.",
    "answer": [
     "refute",
     "deny",
     "dispute",
     "challenge"
    ],
    "hint": "động từ nghĩa là bác bỏ",
    "explanation": "\"Refute\" nghĩa là bác bỏ bằng lập luận. Các từ deny, dispute, challenge cũng phù hợp."
   },
   {
    "id": "bv1",
    "level": "A2",
    "question": "Please turn ______ the television before you go to bed.",
    "answer": [
     "off"
    ],
    "hint": "trái nghĩa với on",
    "explanation": "\"Turn off\" nghĩa là tắt thiết bị điện; \"turn on\" là bật."
   },
   {
    "id": "bv2",
    "level": "A2",
    "question": "I go to school ______ bike every day.",
    "answer": [
     "by"
    ],
    "hint": "giới từ chỉ phương tiện đi lại",
    "explanation": "Dùng \"by + phương tiện\" (by bike, by bus) để nói về cách di chuyển."
   },
   {
    "id": "bv3",
    "level": "A2",
    "question": "My birthday is ______ the fifth of May.",
    "answer": [
     "on"
    ],
    "hint": "giới từ đi với ngày cụ thể",
    "explanation": "Dùng \"on\" với ngày cụ thể, \"in\" với tháng/năm, \"at\" với giờ."
   },
   {
    "id": "bv4",
    "level": "A2",
    "question": "She is afraid ______ spiders and never touches them.",
    "answer": [
     "of"
    ],
    "hint": "be afraid ... = sợ",
    "explanation": "Cụm cố định \"be afraid of something\" nghĩa là sợ cái gì."
   },
   {
    "id": "bv5",
    "level": "A2",
    "question": "Can you look ______ my cat while I am away?",
    "answer": [
     "after"
    ],
    "hint": "look ... = chăm sóc",
    "explanation": "\"Look after\" nghĩa là chăm sóc; phân biệt với \"look for\" (tìm kiếm)."
   },
   {
    "id": "bv6",
    "level": "A2",
    "question": "I would like to ______ a photo of this beautiful view.",
    "answer": [
     "take"
    ],
    "hint": "động từ đi với \"a photo\"",
    "explanation": "Collocation \"take a photo\" nghĩa là chụp ảnh, không dùng \"make\"."
   },
   {
    "id": "bv7",
    "level": "A2",
    "question": "Hurry ______! The film starts in ten minutes.",
    "answer": [
     "up"
    ],
    "hint": "hurry ... = nhanh lên",
    "explanation": "\"Hurry up\" là cụm động từ thông dụng, giục ai đó nhanh lên."
   },
   {
    "id": "bv8",
    "level": "A2",
    "question": "He is good at maths ______ he finds English difficult.",
    "answer": [
     "but"
    ],
    "hint": "liên từ chỉ sự tương phản",
    "explanation": "\"But\" nối hai vế mang ý trái ngược trong cùng một câu."
   },
   {
    "id": "bv9",
    "level": "B1",
    "question": "Our teacher asked us to hand ______ the assignment by Friday.",
    "answer": [
     "in"
    ],
    "hint": "hand ... = nộp bài",
    "explanation": "\"Hand in\" nghĩa là nộp bài tập, báo cáo cho ai đó."
   },
   {
    "id": "bv10",
    "level": "B1",
    "question": "I need to find ______ more about the course before I enrol.",
    "answer": [
     "out"
    ],
    "hint": "find ... = tìm hiểu thông tin",
    "explanation": "\"Find out\" nghĩa là tìm hiểu, phát hiện ra thông tin."
   },
   {
    "id": "bv11",
    "level": "B1",
    "question": "The meeting was put ______ until next Monday because of the storm.",
    "answer": [
     "off",
     "back"
    ],
    "hint": "put ... = hoãn lại",
    "explanation": "\"Put off\" nghĩa là hoãn lại; \"put back\" cũng được dùng với nghĩa dời lịch."
   },
   {
    "id": "bv12",
    "level": "B1",
    "question": "She is responsible ______ training new staff in the department.",
    "answer": [
     "for"
    ],
    "hint": "be responsible ... = chịu trách nhiệm về",
    "explanation": "Cụm cố định \"be responsible for something\" nghĩa là chịu trách nhiệm về việc gì."
   },
   {
    "id": "bv13",
    "level": "B1",
    "question": "He finally succeeded ______ passing the driving test.",
    "answer": [
     "in"
    ],
    "hint": "succeed ... + V-ing",
    "explanation": "\"Succeed in doing something\" nghĩa là thành công trong việc làm gì."
   },
   {
    "id": "bv14",
    "level": "B1",
    "question": "I have to ______ a decision about my career before the end of the year.",
    "answer": [
     "make"
    ],
    "hint": "động từ đi với \"a decision\"",
    "explanation": "Collocation \"make a decision\" nghĩa là đưa ra quyết định, không dùng \"do\"."
   },
   {
    "id": "bv15",
    "level": "B1",
    "question": "The train was late; ______, we missed the opening ceremony.",
    "answer": [
     "therefore",
     "consequently",
     "so",
     "thus"
    ],
    "hint": "từ nối chỉ kết quả",
    "explanation": "Các từ nối chỉ kết quả như \"therefore\", \"consequently\", \"thus\" đều phù hợp ở đây."
   },
   {
    "id": "bv16",
    "level": "B1",
    "question": "Please pay ______ to the instructions before you start the test.",
    "answer": [
     "attention"
    ],
    "hint": "pay ... to = chú ý đến",
    "explanation": "\"Pay attention to something\" là cụm cố định nghĩa là chú ý đến điều gì."
   },
   {
    "id": "bv17",
    "level": "B1",
    "question": "We should take ______ of this opportunity to practise speaking.",
    "answer": [
     "advantage"
    ],
    "hint": "take ... of = tận dụng",
    "explanation": "\"Take advantage of something\" nghĩa là tận dụng cơ hội hoặc lợi thế."
   },
   {
    "id": "bv18",
    "level": "B1",
    "question": "My brother takes ______ our father: they have the same smile.",
    "answer": [
     "after"
    ],
    "hint": "take ... = giống (người thân)",
    "explanation": "\"Take after somebody\" nghĩa là giống ai đó trong gia đình về ngoại hình hoặc tính cách."
   },
   {
    "id": "bv19",
    "level": "B2",
    "question": "The scientists carried ______ a series of experiments on water quality.",
    "answer": [
     "out"
    ],
    "hint": "carry ... = tiến hành",
    "explanation": "\"Carry out\" nghĩa là tiến hành, thực hiện một nghiên cứu hay kế hoạch."
   },
   {
    "id": "bv20",
    "level": "B2",
    "question": "The two sides finally reached an ______ after months of negotiation.",
    "answer": [
     "agreement"
    ],
    "hint": "reach an ... = đạt được thỏa thuận",
    "explanation": "Collocation \"reach an agreement\" nghĩa là đi đến thỏa thuận chung."
   },
   {
    "id": "bv21",
    "level": "B2",
    "question": "The project failed to live ______ to the expectations of the investors.",
    "answer": [
     "up"
    ],
    "hint": "live ... to = đáp ứng kỳ vọng",
    "explanation": "\"Live up to expectations\" là idiom nghĩa là đáp ứng được kỳ vọng."
   },
   {
    "id": "bv22",
    "level": "B2",
    "question": "The research was thorough; ______, the conclusion remains debatable.",
    "answer": [
     "nevertheless",
     "nonetheless",
     "however"
    ],
    "hint": "từ nối chỉ sự tương phản",
    "explanation": "\"Nevertheless\", \"nonetheless\" và \"however\" đều nối hai ý trái ngược một cách trang trọng."
   },
   {
    "id": "bv23",
    "level": "B2",
    "question": "Learning a new skill at forty is never easy, but it is not out of the ______ either.",
    "answer": [
     "question"
    ],
    "hint": "out of the ... = hoàn toàn không thể",
    "explanation": "Idiom \"out of the question\" nghĩa là không thể xảy ra, không thể bàn tới."
   },
   {
    "id": "bv24",
    "level": "B2",
    "question": "The government has decided to ______ down on companies that pollute rivers.",
    "answer": [
     "crack",
     "clamp"
    ],
    "hint": "... down on = mạnh tay xử lý",
    "explanation": "\"Crack down on\" (hoặc \"clamp down on\") nghĩa là siết chặt, xử lý mạnh tay với ai/điều gì."
   }
  ]
 },
 {
  "id": "reading",
  "title": "Phần 3: Đọc hiểu",
  "description": "Đọc đoạn văn rồi chọn đáp án đúng nhất.",
  "type": "reading",
  "passages": [
   {
    "id": "p1",
    "level": "B1",
    "title": "Remote Working",
    "text": "Over the past decade, working from home has changed from a rare privilege into a normal arrangement for millions of employees. Companies discovered that many tasks could be completed just as well outside the office, and workers welcomed the chance to avoid long daily journeys. However, the shift has not been entirely positive. Some employees report that the line between work and private life has become blurred, and that they find it harder to stop thinking about their jobs in the evening. Younger staff, in particular, say they miss the informal conversations through which they once learned from more experienced colleagues. For this reason, a growing number of organisations now ask their teams to come to the office two or three days a week, hoping to combine the flexibility of home working with the social benefits of a shared workplace.",
    "questions": [
     {
      "id": "r1",
      "question": "According to the passage, why did companies accept home working?",
      "options": [
       "Because offices had become too expensive to rent",
       "Because they realised much work could be done equally well at home",
       "Because governments required them to do so",
       "Because employees refused to return to the office"
      ],
      "answer": 1,
      "explanation": "Đoạn văn nêu: \"Companies discovered that many tasks could be completed just as well outside the office.\""
     },
     {
      "id": "r2",
      "question": "What problem do some employees mention?",
      "options": [
       "Work and personal life are no longer clearly separated",
       "They have to travel more than before",
       "Their computers are too slow at home",
       "Their salaries were reduced"
      ],
      "answer": 0,
      "explanation": "Bài đọc nói \"the line between work and private life has become blurred\" - ranh giới giữa công việc và đời sống riêng bị mờ đi."
     },
     {
      "id": "r3",
      "question": "Why do many organisations now ask staff to come in a few days a week?",
      "options": [
       "To reduce the cost of electricity at home",
       "To train employees in new software",
       "To keep flexibility while restoring the social side of work",
       "To check whether employees are really working"
      ],
      "answer": 2,
      "explanation": "Câu cuối nêu rõ mục đích: \"to combine the flexibility of home working with the social benefits of a shared workplace.\""
     },
     {
      "id": "r4",
      "question": "The word \"blurred\" in the passage is closest in meaning to:",
      "options": [
       "unclear",
       "stronger",
       "official",
       "shorter"
      ],
      "answer": 0,
      "explanation": "\"Blurred\" nghĩa là mờ nhạt, không rõ ràng, đồng nghĩa với \"unclear\"."
     }
    ]
   },
   {
    "id": "p2",
    "level": "B2",
    "title": "Learning a Second Language",
    "text": "It is often claimed that children acquire a second language effortlessly while adults struggle. The reality is more complicated. Children do tend to achieve a more native-like accent, probably because their brains remain highly sensitive to unfamiliar sounds. Adults, on the other hand, bring considerable advantages of their own: they already understand how grammar works, they can memorise vocabulary systematically, and they are able to study with a clear purpose in mind. Research suggests that in the first year of instruction, motivated adult learners frequently progress faster than children in reading and writing. What adults genuinely lack is not ability but exposure. A child may hear the target language for several hours every day, whereas an adult learner might practise for only two hours a week. When adults are given comparable amounts of meaningful contact with the language, the supposed gap narrows considerably.",
    "questions": [
     {
      "id": "r5",
      "question": "What is the main idea of the passage?",
      "options": [
       "Adults should not attempt to learn a second language",
       "Accent is the most important part of language learning",
       "Children are always better language learners than adults",
       "The common belief about children learning faster is oversimplified"
      ],
      "answer": 3,
      "explanation": "Câu thứ hai nêu luận điểm chính: \"The reality is more complicated\" - thực tế phức tạp hơn quan niệm phổ biến."
     },
     {
      "id": "r6",
      "question": "According to the passage, children's advantage lies mainly in:",
      "options": [
       "achieving pronunciation closer to native speakers",
       "understanding grammar rules",
       "studying with a clear purpose",
       "memorising vocabulary systematically"
      ],
      "answer": 0,
      "explanation": "Bài đọc nêu \"Children do tend to achieve a more native-like accent\"; các lựa chọn còn lại là ưu thế của người lớn."
     },
     {
      "id": "r7",
      "question": "What does the writer say adults really lack?",
      "options": [
       "Interest in the language",
       "Good teaching materials",
       "Natural ability",
       "Enough contact with the language"
      ],
      "answer": 3,
      "explanation": "Câu \"What adults genuinely lack is not ability but exposure\" khẳng định điều người lớn thiếu là sự tiếp xúc."
     },
     {
      "id": "r8",
      "question": "In the first year of study, motivated adults often do better than children at:",
      "options": [
       "informal conversation",
       "reading and writing",
       "listening to fast speech",
       "pronunciation"
      ],
      "answer": 1,
      "explanation": "Bài đọc nêu: \"motivated adult learners frequently progress faster than children in reading and writing.\""
     },
     {
      "id": "r9",
      "question": "The phrase \"the gap narrows\" at the end of the passage suggests that the difference between adults and children:",
      "options": [
       "becomes much larger",
       "remains exactly the same",
       "becomes considerably smaller",
       "disappears completely"
      ],
      "answer": 2,
      "explanation": "\"Narrow\" nghĩa là thu hẹp, nên khoảng cách giảm đi đáng kể chứ không biến mất hoàn toàn."
     }
    ]
   },
   {
    "id": "bp1",
    "level": "A2",
    "title": "A Student Part-Time Job",
    "text": "Lan is a second-year student at a university in Da Nang. Three evenings a week she works at a small coffee shop near her campus. She starts at five o'clock and finishes at nine. The work is not difficult, but she has to stand for four hours and speak to many customers. At first she was nervous, especially when foreign visitors ordered in English. Now she enjoys those moments because they give her a chance to practise. Her manager is friendly and allows her to change her shifts during the examination period. The money Lan earns is not very much, but it pays for her books and her bus tickets. More importantly, she has learned how to organise her time. She says that since she started the job, she actually studies harder than before, because she knows exactly how many free hours she has each week.",
    "questions": [
     {
      "id": "br1",
      "question": "How often does Lan work at the coffee shop?",
      "options": [
       "Three evenings a week",
       "Four hours every day",
       "Only at weekends",
       "Every evening"
      ],
      "answer": 0,
      "explanation": "Bài đọc nêu rõ \"Three evenings a week she works at a small coffee shop\"."
     },
     {
      "id": "br2",
      "question": "Why did Lan feel nervous at first?",
      "options": [
       "Because the manager was strict",
       "Because the shop was very far from her home",
       "Because foreign customers ordered in English",
       "Because she had to carry heavy things"
      ],
      "answer": 2,
      "explanation": "Câu \"she was nervous, especially when foreign visitors ordered in English\" cho biết lý do."
     },
     {
      "id": "br3",
      "question": "What does Lan spend her money on?",
      "options": [
       "A new laptop",
       "Books and bus tickets",
       "Clothes and food",
       "University tuition fees"
      ],
      "answer": 1,
      "explanation": "Bài nêu \"it pays for her books and her bus tickets\"."
     },
     {
      "id": "br4",
      "question": "What is the main benefit of the job for Lan?",
      "options": [
       "She has become rich",
       "She has learned to manage her time better",
       "She no longer needs to study",
       "She has found a permanent career"
      ],
      "answer": 1,
      "explanation": "Đoạn cuối nhấn mạnh \"More importantly, she has learned how to organise her time\"."
     }
    ]
   },
   {
    "id": "bp2",
    "level": "A2",
    "title": "Sleep and Health",
    "text": "Most doctors agree that adults need between seven and nine hours of sleep every night. Yet many people get far less. They stay up late watching videos or checking messages on their phones, and then wake up early for work. After a few days like this, they feel tired, forget simple things and lose their temper easily. Sleep is not a waste of time. While we sleep, the brain organises what we have learned during the day and the body repairs itself. Students who sleep well usually remember lessons better than those who study until two in the morning. Experts suggest some simple habits: go to bed at the same hour each night, keep the bedroom dark and cool, and avoid coffee after the middle of the afternoon. Putting the phone in another room also helps, because a bright screen makes the brain think it is still daytime.",
    "questions": [
     {
      "id": "br5",
      "question": "How much sleep do adults need, according to the passage?",
      "options": [
       "It depends on the season",
       "Five to six hours",
       "At least ten hours",
       "Seven to nine hours"
      ],
      "answer": 3,
      "explanation": "Câu đầu tiên nêu \"adults need between seven and nine hours of sleep every night\"."
     },
     {
      "id": "br6",
      "question": "What happens in the body during sleep?",
      "options": [
       "The brain organises learning and the body repairs itself",
       "Nothing important happens",
       "The brain stops working completely",
       "The body grows taller"
      ],
      "answer": 0,
      "explanation": "Bài nêu \"the brain organises what we have learned during the day and the body repairs itself\"."
     },
     {
      "id": "br7",
      "question": "Why is it useful to leave the phone in another room?",
      "options": [
       "Because phones are expensive",
       "Because phone screens make the brain think it is still daytime",
       "Because the bedroom should be quiet",
       "Because people talk too loudly on the phone"
      ],
      "answer": 1,
      "explanation": "Câu cuối giải thích \"a bright screen makes the brain think it is still daytime\"."
     },
     {
      "id": "br8",
      "question": "The phrase \"lose their temper\" in the passage means:",
      "options": [
       "forget an appointment",
       "lose weight quickly",
       "feel very cold",
       "become angry easily"
      ],
      "answer": 3,
      "explanation": "\"Lose one's temper\" là idiom nghĩa là nổi nóng, dễ tức giận."
     }
    ]
   },
   {
    "id": "bp3",
    "level": "B1",
    "title": "Plastic in the Ocean",
    "text": "Every year millions of tonnes of plastic end up in the sea. Some of it comes from ships, but most of it is carried there by rivers from towns far inland. Large pieces are dangerous for birds and turtles, which often mistake floating bags for food. The smaller fragments, known as microplastics, may be an even greater worry. Sunlight and waves break plastic bottles into tiny particles that fish swallow, and these particles then move up the food chain. Cleaning the open ocean is extremely expensive and only removes a small share of the waste, so many environmental groups argue that the real solution lies on land. They call for better rubbish collection in coastal cities, deposit schemes that encourage people to return bottles, and packaging designed to be reused rather than thrown away. Some governments have already banned the thinnest shopping bags, and early reports suggest such measures do reduce the amount of plastic reaching the water.",
    "questions": [
     {
      "id": "br9",
      "question": "Where does most ocean plastic come from?",
      "options": [
       "Rivers carrying waste from inland towns",
       "Factories built on the coast",
       "Fishing boats",
       "Tourists on beaches"
      ],
      "answer": 0,
      "explanation": "Bài nêu \"most of it is carried there by rivers from towns far inland\"."
     },
     {
      "id": "br10",
      "question": "Why are microplastics described as a serious problem?",
      "options": [
       "They dissolve in salt water",
       "They are easy to see and collect",
       "They float on the surface only",
       "Fish swallow them and they move up the food chain"
      ],
      "answer": 3,
      "explanation": "Bài nêu các hạt nhỏ bị cá nuốt và \"these particles then move up the food chain\"."
     },
     {
      "id": "br11",
      "question": "What do environmental groups believe is the real solution?",
      "options": [
       "Stopping all fishing activities",
       "Building more ships to collect waste",
       "Taking action on land, such as better waste collection",
       "Teaching turtles to avoid plastic"
      ],
      "answer": 2,
      "explanation": "Bài nêu \"the real solution lies on land\" với các biện pháp thu gom rác và bao bì tái sử dụng."
     },
     {
      "id": "br12",
      "question": "The word \"fragments\" in the passage is closest in meaning to:",
      "options": [
       "small pieces",
       "containers",
       "colours",
       "chemicals"
      ],
      "answer": 0,
      "explanation": "\"Fragments\" nghĩa là những mảnh nhỏ, đồng nghĩa với \"small pieces\"."
     },
     {
      "id": "br13",
      "question": "What does the passage say about banning thin shopping bags?",
      "options": [
       "It is too expensive for governments",
       "It has made no difference at all",
       "Only one country has tried it",
       "Early reports suggest it reduces plastic reaching the sea"
      ],
      "answer": 3,
      "explanation": "Câu cuối nêu \"early reports suggest such measures do reduce the amount of plastic reaching the water\"."
     }
    ]
   },
   {
    "id": "bp4",
    "level": "B1",
    "title": "Travelling Slowly",
    "text": "A new kind of holiday is attracting travellers who are tired of rushing from one famous sight to another. Instead of visiting five cities in seven days, slow travellers choose a single town and stay there for a week or more. They shop at the local market, take a cooking class, and sometimes rent a bicycle rather than join an organised tour. Supporters say this approach is both cheaper and more rewarding: you spend less on transport, and you remember far more about the place because you have time to notice ordinary details. It is also better for the environment, since flights and long coach journeys produce most of the carbon emissions of a typical holiday. Critics reply that slow travel suits people with long holidays and flexible jobs, not families who have only a few days off each year. Even so, travel agencies report rising demand, and several now advertise one-destination packages aimed at visitors who would rather understand a place than simply photograph it.",
    "questions": [
     {
      "id": "br14",
      "question": "What is the main idea of the passage?",
      "options": [
       "Flying is the cheapest way to travel",
       "Organised tours are always a waste of money",
       "Travel agencies are losing customers",
       "Staying longer in one place is becoming a popular style of travel"
      ],
      "answer": 3,
      "explanation": "Toàn bài giới thiệu xu hướng \"slow travel\": ở lại lâu tại một nơi thay vì đi nhiều nơi."
     },
     {
      "id": "br15",
      "question": "According to supporters, why is slow travel more rewarding?",
      "options": [
       "Hotels offer bigger discounts",
       "Travellers have time to notice ordinary details",
       "Guides speak better English",
       "There are fewer tourists in small towns"
      ],
      "answer": 1,
      "explanation": "Bài nêu \"you remember far more about the place because you have time to notice ordinary details\"."
     },
     {
      "id": "br16",
      "question": "Why is slow travel described as better for the environment?",
      "options": [
       "Local markets sell organic food",
       "Bicycles are made of recycled metal",
       "Flights and long coach journeys cause most holiday emissions",
       "Fewer hotels need to be built"
      ],
      "answer": 2,
      "explanation": "Bài nêu \"flights and long coach journeys produce most of the carbon emissions of a typical holiday\"."
     },
     {
      "id": "br17",
      "question": "What criticism of slow travel is mentioned?",
      "options": [
       "It is more expensive than package tours",
       "It damages local culture",
       "It is boring for young people",
       "It does not suit families with only a few days off"
      ],
      "answer": 3,
      "explanation": "Bài nêu phê bình rằng slow travel không hợp với \"families who have only a few days off each year\"."
     },
     {
      "id": "br18",
      "question": "The phrase \"Even so\" near the end of the passage introduces:",
      "options": [
       "a contrast with the criticism just mentioned",
       "a summary of the first paragraph",
       "the cause of the problem",
       "an example supporting the criticism"
      ],
      "answer": 0,
      "explanation": "\"Even so\" nghĩa là \"dù vậy\", dùng để nêu ý trái ngược với phê bình vừa trình bày."
     }
    ]
   },
   {
    "id": "bp5",
    "level": "B2",
    "title": "Artificial Intelligence at Work",
    "text": "Few technologies have provoked as much hope and anxiety as artificial intelligence. Headlines warn that machines will replace human workers, yet the picture emerging from recent studies is more nuanced. AI tools are proving remarkably good at narrow, repetitive tasks: sorting documents, drafting routine emails, and detecting unusual patterns in financial data. They are considerably less reliable when a task demands judgement, ethical reasoning, or an understanding of a particular client's history. Consequently, in most workplaces AI has reshaped jobs rather than eliminated them. An accountant may now spend less time entering figures and more time advising clients, while a junior lawyer may review a contract that software has already summarised. The genuine risk, researchers argue, is not mass unemployment but a widening gap between employees who are trained to use these tools critically and those who are not. Firms that invest in retraining tend to gain most, whereas those that simply buy software and expect instant savings are frequently disappointed.",
    "questions": [
     {
      "id": "br19",
      "question": "What is the writer's main point about AI and employment?",
      "options": [
       "AI is only useful in the financial sector",
       "AI has changed the content of jobs more than it has destroyed them",
       "AI has had almost no effect on workplaces",
       "AI will soon replace most human workers"
      ],
      "answer": 1,
      "explanation": "Bài nêu \"AI has reshaped jobs rather than eliminated them\" - AI làm thay đổi công việc chứ không xóa bỏ."
     },
     {
      "id": "br20",
      "question": "According to the passage, AI performs least well when a task requires:",
      "options": [
       "judgement and ethical reasoning",
       "detecting unusual patterns in data",
       "drafting routine emails",
       "sorting large numbers of documents"
      ],
      "answer": 0,
      "explanation": "Bài nêu AI \"less reliable when a task demands judgement, ethical reasoning\"; các lựa chọn khác là điểm mạnh của AI."
     },
     {
      "id": "br21",
      "question": "What do researchers consider the genuine risk?",
      "options": [
       "A shortage of accountants and lawyers",
       "The high cost of buying software",
       "A growing gap between trained and untrained employees",
       "A sudden rise in mass unemployment"
      ],
      "answer": 2,
      "explanation": "Bài nêu rủi ro thật sự là \"a widening gap between employees who are trained to use these tools critically and those who are not\"."
     },
     {
      "id": "br22",
      "question": "The word \"nuanced\" in the passage is closest in meaning to:",
      "options": [
       "easy to summarise",
       "more complicated and detailed",
       "completely negative",
       "widely accepted"
      ],
      "answer": 1,
      "explanation": "\"Nuanced\" nghĩa là có nhiều sắc thái, phức tạp và chi tiết hơn so với cách nhìn đơn giản."
     },
     {
      "id": "br23",
      "question": "What does the passage say about firms that simply buy software?",
      "options": [
       "They are often disappointed with the results",
       "They usually save money immediately",
       "They outperform firms that retrain employees",
       "They refuse to train their staff"
      ],
      "answer": 0,
      "explanation": "Câu cuối nêu các công ty chỉ mua phần mềm và mong tiết kiệm ngay \"are frequently disappointed\"."
     }
    ]
   },
   {
    "id": "bp6",
    "level": "B2",
    "title": "Rethinking the Examination",
    "text": "For more than a century, the written examination has been the standard way of measuring what students know. Its appeal is obvious: it is cheap to administer, it treats every candidate alike, and the results can be compared across thousands of schools. Nevertheless, educators have long questioned what such tests actually capture. A timed paper rewards speed and memory, qualities that matter far less in most professions than the ability to collaborate, revise a draft, or solve an unfamiliar problem over several days. Some universities have therefore begun to supplement examinations with portfolios, extended projects, and oral defences. The results are encouraging but not without complications. Marking a portfolio takes much longer than marking a multiple-choice paper, and teachers worry that assessment of coursework is more vulnerable to unequal family support or, increasingly, to undisclosed use of writing software. The emerging consensus is not that examinations should disappear, but that no single instrument can fairly describe a learner's ability.",
    "questions": [
     {
      "id": "br24",
      "question": "Why have written examinations remained popular?",
      "options": [
       "Students prefer them to projects",
       "They are cheap, consistent and easy to compare",
       "They take very little time to mark by hand",
       "They measure creativity accurately"
      ],
      "answer": 1,
      "explanation": "Bài nêu ba lý do: \"cheap to administer\", \"treats every candidate alike\", và kết quả so sánh được."
     },
     {
      "id": "br25",
      "question": "What criticism of timed examinations does the writer make?",
      "options": [
       "They are marked too slowly",
       "They are too expensive for most schools",
       "They reward speed and memory rather than skills used at work",
       "They are only suitable for university students"
      ],
      "answer": 2,
      "explanation": "Bài nêu bài thi tính giờ \"rewards speed and memory\", những phẩm chất ít quan trọng trong nghề nghiệp."
     },
     {
      "id": "br26",
      "question": "What problems with coursework assessment are mentioned?",
      "options": [
       "It is boring for teachers and students",
       "It cannot be compared between schools at all",
       "It takes longer to mark and may reflect unequal family support",
       "It requires expensive laboratory equipment"
      ],
      "answer": 2,
      "explanation": "Bài nêu chấm portfolio mất nhiều thời gian hơn và dễ bị ảnh hưởng bởi \"unequal family support\"."
     },
     {
      "id": "br27",
      "question": "What is the writer's final conclusion?",
      "options": [
       "Portfolios are always fairer than examinations",
       "Writing software should be banned in all schools",
       "Examinations should be abolished immediately",
       "No single method can fairly describe a learner's ability"
      ],
      "answer": 3,
      "explanation": "Câu cuối nêu \"no single instrument can fairly describe a learner's ability\"."
     },
     {
      "id": "br28",
      "question": "The word \"supplement\" in the passage is closest in meaning to:",
      "options": [
       "replace",
       "criticise",
       "add to",
       "shorten"
      ],
      "answer": 2,
      "explanation": "\"Supplement\" nghĩa là bổ sung thêm vào, không phải thay thế hoàn toàn (replace)."
     }
    ]
   }
  ]
 }
];
