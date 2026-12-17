import type { ChoiceQuestion, Level, TestSection } from "./types";

/** Rút gọn khai báo câu trắc nghiệm: [id, mức, câu hỏi, 4 đáp án, vị trí đáp án đúng, giải thích]. */
const mc = (id: string, level: Level, question: string, options: string[], answer: number, explanation: string): ChoiceQuestion => ({
  id,
  level,
  question,
  options,
  answer,
  explanation,
});

/**
 * Ngân hàng câu hỏi test trình độ tiếng Đức (ngữ pháp, từ vựng, đọc hiểu; mức A1–B2).
 * Mỗi lần làm bài, hệ thống rút ngẫu nhiên theo `blueprint` trong config.ts.
 */
export const DE_BANK: TestSection[] = [
  {
    id: "grammar",
    title: "Phần 1: Ngữ pháp",
    description: "Chọn đáp án đúng để hoàn thành câu.",
    type: "multiple_choice",
    questions: [
      mc("dg1", "A1", "Ich ______ Anna.", ["bin", "bist", "ist", "sind"], 0, "Với \"ich\" động từ sein chia là \"bin\"."),
      mc("dg2", "A1", "Er ______ aus Vietnam.", ["komme", "kommst", "kommt", "kommen"], 2, "Ngôi thứ ba số ít (er) thêm -t: er kommt."),
      mc("dg3", "A1", "______ du Kaffee oder Tee?", ["Trinke", "Trinkst", "Trinkt", "Trinken"], 1, "Với \"du\" động từ kết thúc bằng -st: du trinkst."),
      mc("dg4", "A1", "Das ist ______ Buch.", ["eine", "einen", "ein", "einem"], 2, "\"das Buch\" là danh từ trung tính, ở cách 1 dùng mạo từ \"ein\"."),
      mc("dg5", "A1", "Wir ______ in Berlin.", ["wohnt", "wohne", "wohnst", "wohnen"], 3, "Với \"wir\" động từ giữ nguyên dạng nguyên mẫu: wir wohnen."),
      mc("dg6", "A1", "Ich habe ______ Bruder.", ["ein", "einen", "eine", "einem"], 1, "\"der Bruder\" giống đực, sau \"haben\" dùng Akkusativ: einen Bruder."),
      mc("dg7", "A1", "Das ist meine Mutter. ______ Name ist Maria.", ["Sein", "Dein", "Ihr", "Unser"], 2, "Sở hữu của \"sie\" (mẹ tôi) là \"ihr\": Ihr Name."),
      mc("dg8", "A1", "Wie ______ Sie?", ["heiße", "heißt", "heißen", "heiß"], 2, "Với \"Sie\" (ngài/bạn, lịch sự) động từ chia như nguyên mẫu: heißen Sie."),
      mc("dg9", "A2", "Gestern ______ ich ins Kino gegangen.", ["habe", "bin", "hatte", "werde"], 1, "Động từ chỉ sự di chuyển (gehen) tạo Perfekt với \"sein\": ich bin gegangen."),
      mc("dg10", "A2", "Ich fahre ______ dem Bus zur Arbeit.", ["bei", "nach", "mit", "zu"], 2, "Phương tiện đi lại dùng giới từ \"mit\" + Dativ: mit dem Bus."),
      mc("dg11", "A2", "Er hilft ______ Frau.", ["seine", "seiner", "seinen", "sein"], 1, "\"helfen\" đi với Dativ; \"die Frau\" giống cái ở Dativ là \"seiner Frau\"."),
      mc("dg12", "A2", "Ich möchte ______ Pizza essen.", ["ein", "einen", "eine", "einer"], 2, "\"die Pizza\" giống cái, Akkusativ giữ nguyên: eine Pizza."),
      mc("dg13", "A2", "Wenn es regnet, ______ ich zu Hause.", ["bleibe", "bleibst", "bleibt", "bleiben"], 0, "Chủ ngữ \"ich\" → động từ kết thúc -e: ich bleibe."),
      mc("dg14", "A2", "Ich stehe jeden Tag um sieben Uhr ______.", ["an", "ab", "auf", "ein"], 2, "\"aufstehen\" là động từ tách: ich stehe ... auf."),
      mc("dg15", "A2", "Du ______ hier nicht rauchen. Es ist verboten.", ["musst", "darfst", "kannst", "willst"], 1, "\"nicht dürfen\" diễn tả điều bị cấm."),
      mc("dg16", "A2", "Das Wetter ist heute ______ als gestern.", ["schön", "schöner", "am schönsten", "schönere"], 1, "So sánh hơn: tính từ + -er (schöner) + als."),
      mc("dg17", "A2", "Letztes Jahr ______ wir nach Italien gefahren.", ["haben", "sind", "wurden", "hatten"], 1, "\"fahren\" (di chuyển) tạo Perfekt với \"sein\": wir sind gefahren."),
      mc("dg18", "B1", "Ich weiß nicht, ______ er heute kommt.", ["ob", "weil", "damit", "obwohl"], 0, "Câu hỏi gián tiếp dạng có/không dùng \"ob\"."),
      mc("dg19", "B1", "Der Mann, ______ dort steht, ist mein Lehrer.", ["den", "dem", "der", "das"], 2, "Đại từ quan hệ làm chủ ngữ, \"der Mann\" giống đực → \"der\"."),
      mc("dg20", "B1", "Ich habe keine Zeit, ______ ich viel arbeiten muss.", ["obwohl", "weil", "damit", "ob"], 1, "\"weil\" nêu lý do: vì tôi phải làm việc nhiều."),
      mc("dg21", "B1", "Er lernt Deutsch, ______ in Deutschland zu arbeiten.", ["um", "damit", "weil", "dass"], 0, "\"um ... zu + Infinitiv\" chỉ mục đích khi cùng một chủ ngữ."),
      mc("dg22", "B1", "Ich freue mich ______ das Wochenende.", ["über", "für", "auf", "an"], 2, "\"sich freuen auf\" dùng cho điều sắp xảy ra trong tương lai."),
      mc("dg23", "B1", "Wir warten ______ den Bus.", ["an", "auf", "für", "über"], 1, "\"warten auf + Akkusativ\"."),
      mc("dg24", "B1", "Gestern ______ die Hausaufgaben von den Schülern gemacht.", ["werden", "wurden", "worden", "waren"], 1, "Thể bị động quá khứ (Präteritum): wurden + Partizip II."),
      mc("dg25", "B2", "Wenn ich mehr Zeit ______, würde ich ein Instrument lernen.", ["habe", "hatte", "hätte", "hätten"], 2, "Câu điều kiện không có thật (Konjunktiv II): ich hätte."),
      mc("dg26", "B2", "Er tut so, ______ er alles wüsste.", ["als ob", "ob", "wenn", "dass"], 0, "\"als ob\" + Konjunktiv II diễn tả điều giả định: làm như thể anh ta biết tất cả."),
      mc("dg27", "B2", "Trotz ______ Regens gingen wir spazieren.", ["der", "den", "dem", "des"], 3, "\"trotz\" đi với Genitiv; \"der Regen\" → \"des Regens\"."),
      mc("dg28", "B2", "Das Projekt, an ______ wir arbeiten, ist sehr wichtig.", ["das", "den", "dem", "der"], 2, "\"arbeiten an + Dativ\"; \"das Projekt\" trung tính → đại từ quan hệ \"dem\"."),
    ],
  },
  {
    id: "vocabulary",
    title: "Phần 2: Từ vựng",
    description: "Chọn từ thích hợp nhất để hoàn thành câu.",
    type: "multiple_choice",
    questions: [
      mc("dv1", "A1", "Ich trinke jeden Morgen eine Tasse ______.", ["Tisch", "Buch", "Kaffee", "Schuh"], 2, "Chỉ có \"Kaffee\" (cà phê) là thứ uống được."),
      mc("dv2", "A1", "Heute ist Montag. Morgen ist ______.", ["Sonntag", "Dienstag", "Freitag", "Samstag"], 1, "Sau Montag (thứ Hai) là Dienstag (thứ Ba)."),
      mc("dv3", "A1", "Das Gegenteil von „groß“ ist ______.", ["alt", "neu", "klein", "schön"], 2, "Trái nghĩa của \"groß\" (to, lớn) là \"klein\" (nhỏ)."),
      mc("dv4", "A1", "Wie viel kostet das? – Es kostet zehn ______.", ["Meter", "Kilo", "Liter", "Euro"], 3, "Giá tiền tính bằng \"Euro\"."),
      mc("dv5", "A2", "Ich habe Kopfschmerzen. Ich gehe zum ______.", ["Bäcker", "Arzt", "Friseur", "Lehrer"], 1, "Đau đầu thì đi khám bác sĩ: zum Arzt."),
      mc("dv6", "A2", "Der Zug hat Verspätung. Er kommt zehn Minuten ______.", ["früher", "später", "lang", "viel"], 1, "\"Verspätung\" nghĩa là đến muộn → \"später\"."),
      mc("dv7", "A2", "Im Sommer ist es oft sehr ______.", ["kalt", "dunkel", "heiß", "laut"], 2, "Mùa hè thường rất nóng: heiß."),
      mc("dv8", "A2", "Ich ______ mich für Musik.", ["freue", "interessiere", "ärgere", "erinnere"], 1, "\"sich interessieren für\" = quan tâm, hứng thú với."),
      mc("dv9", "B1", "Ich habe mich für den Job ______.", ["bestellt", "bewohnt", "beworben", "bedient"], 2, "\"sich bewerben für\" = ứng tuyển vào."),
      mc("dv10", "B1", "Die Prüfung war so schwer, dass fast alle Studenten ______ sind.", ["bestanden", "durchgefallen", "gefahren", "gefallen"], 1, "\"durchfallen\" = trượt (kỳ thi); Perfekt: sind durchgefallen."),
      mc("dv11", "B1", "Die Zahl der Arbeitslosen hat in diesem Jahr ______.", ["zugehört", "zugeschaut", "zugenommen", "zugemacht"], 2, "\"zunehmen\" = tăng lên."),
      mc("dv12", "B1", "Die Regierung will die Umwelt besser ______.", ["schicken", "schützen", "schieben", "schaden"], 1, "\"die Umwelt schützen\" = bảo vệ môi trường."),
      mc("dv13", "B1", "Er hat sich bei der Besprechung sehr ______ ausgedrückt, jeder hat ihn sofort verstanden.", ["deutlich", "dunkel", "dumm", "dick"], 0, "\"deutlich\" = rõ ràng, dễ hiểu."),
      mc("dv14", "B2", "Das Unternehmen hat letztes Jahr einen hohen ______ erzielt.", ["Gewicht", "Gewissen", "Gewinn", "Gewitter"], 2, "\"Gewinn erzielen\" = đạt được lợi nhuận."),
      mc("dv15", "B2", "Die Kosten für die Miete sind in den letzten Jahren stark ______.", ["gestanden", "gestiegen", "gestorben", "gestrichen"], 1, "\"steigen\" = tăng; Perfekt: sind gestiegen."),
      mc("dv16", "B2", "Sie hat sich nach langem Zögern ______, den Job anzunehmen.", ["entspannt", "entschuldigt", "entwickelt", "entschlossen"], 3, "\"sich entschließen, ... zu\" = quyết định làm gì."),
      mc("dv17", "B2", "Wir müssen das Problem so schnell wie möglich ______.", ["behalten", "beheben", "beheizen", "beben"], 1, "\"ein Problem beheben\" = khắc phục, giải quyết vấn đề."),
    ],
  },
  {
    id: "reading",
    title: "Phần 3: Đọc hiểu",
    description: "Đọc đoạn văn rồi chọn đáp án đúng nhất.",
    type: "reading",
    passages: [
      {
        id: "dp1",
        level: "A2",
        title: "Mein Wochenende",
        text: "Am Samstag stehe ich spät auf, meistens um neun Uhr. Dann frühstücke ich mit meiner Familie. Nach dem Frühstück gehe ich einkaufen, weil wir am Wochenende für alle kochen. Am Nachmittag treffe ich meine Freundin Lena im Park. Wir gehen spazieren und trinken einen Kaffee. Am Sonntag besuchen wir meine Großeltern. Sie wohnen in einem kleinen Dorf, eine Stunde von unserer Stadt entfernt. Meine Oma macht immer einen Kuchen, und mein Opa erzählt Geschichten aus seiner Jugend.",
        questions: [
          mc("dr1", "A2", "Wann steht die Person am Samstag meistens auf?", ["Um sechs Uhr.", "Um neun Uhr.", "Um zwölf Uhr.", "Um acht Uhr."], 1, "Trong bài: \"meistens um neun Uhr\"."),
          mc("dr2", "A2", "Warum geht die Person einkaufen?", ["Sie hat Hunger.", "Sie braucht neue Kleidung.", "Sie kocht am Wochenende für alle.", "Sie trifft Lena im Geschäft."], 2, "Trong bài: \"weil wir am Wochenende für alle kochen\"."),
          mc("dr3", "A2", "Was passiert am Sonntag?", ["Sie besuchen die Großeltern auf dem Dorf.", "Sie fahren in den Urlaub.", "Sie arbeiten im Garten.", "Sie gehen ins Kino."], 0, "Trong bài: \"Am Sonntag besuchen wir meine Großeltern\"."),
        ],
      },
      {
        id: "dp2",
        level: "B1",
        title: "Homeoffice",
        text: "Seit einigen Jahren arbeiten viele Menschen in Deutschland zumindest teilweise von zu Hause aus. Der größte Vorteil ist für viele die gesparte Zeit: Man muss nicht mehr jeden Tag im Stau stehen oder in überfüllten Zügen fahren. Außerdem können Eltern ihre Arbeitszeit flexibler planen. Allerdings gibt es auch Nachteile. Manche Beschäftigte fühlen sich einsam, weil sie ihre Kollegen kaum noch sehen. Andere haben Schwierigkeiten, Beruf und Privatleben zu trennen, und arbeiten abends länger als nötig. Deshalb bieten viele Firmen inzwischen ein gemischtes Modell an: zwei oder drei Tage im Büro, die restliche Zeit zu Hause.",
        questions: [
          mc("dr4", "B1", "Was ist laut Text ein Vorteil des Homeoffice?", ["Man verdient mehr Geld.", "Man spart die Zeit für den Weg zur Arbeit.", "Man hat mehr Kontakt zu Kollegen.", "Man braucht keinen Computer."], 1, "Trong bài: người ta không còn phải kẹt xe hay đi tàu đông đúc mỗi ngày."),
          mc("dr5", "B1", "Welches Problem nennt der Text?", ["Die Züge sind zu teuer.", "Manche arbeiten zu lange, weil Beruf und Privatleben vermischt werden.", "Eltern haben keine Zeit mehr für ihre Kinder.", "Die Firmen bieten kein Homeoffice an."], 1, "Trong bài: một số người khó tách công việc khỏi đời sống riêng và làm việc quá giờ."),
          mc("dr6", "B1", "Was bieten viele Firmen heute an?", ["Nur Arbeit im Büro.", "Nur Arbeit zu Hause.", "Eine Mischung aus Büro und Homeoffice.", "Mehr Urlaub."], 2, "Trong bài: \"ein gemischtes Modell\" — vài ngày ở văn phòng, còn lại ở nhà."),
        ],
      },
      {
        id: "dp3",
        level: "B2",
        title: "Mehrsprachigkeit",
        text: "Wer mehrere Sprachen spricht, hat nicht nur im Beruf Vorteile. Studien zeigen, dass mehrsprachige Menschen oft besser zwischen verschiedenen Aufgaben wechseln können und sich leichter konzentrieren. Manche Forscher vermuten sogar, dass das Gehirn durch das ständige Wechseln zwischen Sprachen länger leistungsfähig bleibt. Dennoch ist der Weg zur Mehrsprachigkeit nicht einfach. Erwachsene brauchen vor allem Geduld, denn Fortschritte werden oft erst nach Monaten sichtbar. Wichtig ist nach Ansicht vieler Lehrkräfte weniger die Dauer einzelner Lerneinheiten als die Regelmäßigkeit: Wer täglich zwanzig Minuten übt, kommt meist weiter als jemand, der nur einmal pro Woche mehrere Stunden lernt.",
        questions: [
          mc("dr7", "B2", "Welchen Vorteil haben mehrsprachige Menschen laut Studien?", ["Sie verdienen immer mehr Geld.", "Sie vergessen weniger Wörter.", "Sie können sich oft leichter konzentrieren und zwischen Aufgaben wechseln.", "Sie brauchen keine Geduld."], 2, "Trong bài: mehrsprachige Menschen können besser wechseln und sich leichter konzentrieren."),
          mc("dr8", "B2", "Was vermuten einige Forscher?", ["Erwachsene lernen schneller als Kinder.", "Das Gehirn bleibt länger leistungsfähig.", "Sprachen vergisst man schneller.", "Mehrsprachigkeit ist nur im Beruf nützlich."], 1, "Trong bài: \"dass das Gehirn ... länger leistungsfähig bleibt\"."),
          mc("dr9", "B2", "Was ist laut vielen Lehrkräften besonders wichtig?", ["Lange Lerneinheiten am Wochenende.", "Regelmäßiges Üben, auch in kurzen Einheiten.", "Möglichst viele Sprachen gleichzeitig.", "Ein teurer Sprachkurs."], 1, "Trong bài: quan trọng là sự đều đặn, 20 phút mỗi ngày hơn vài giờ một lần/tuần."),
        ],
      },
    ],
  },
];
