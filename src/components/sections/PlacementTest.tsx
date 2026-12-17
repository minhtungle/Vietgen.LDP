"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { useConsult } from "@/components/ConsultProvider";
import { TEST_CONFIGS, TEST_LANGS, type TestConfig } from "@/data/test/config";
import type { TestLang, TestLevel, TestSection } from "@/data/test/types";
import { buildQuiz, flattenQuestions, isBlankCorrect, type FlatQuestion } from "@/lib/quiz";
import { EMAIL_RE, isPhone } from "@/lib/register";
import { submitTestResult } from "@/lib/testResult";

type Stage = "pick" | "intro" | "quiz" | "gate" | "result";
type Answers = Record<string, number | string>;
type Score = {
  correct: number;
  total: number;
  percent: number;
  level: TestLevel;
  bySection: Record<string, { title: string; correct: number; total: number }>;
  detail: (FlatQuestion & { given?: number | string; ok: boolean })[];
};

const FLAGS: Record<TestLang, { flag: string; tone: string; blurb: string }> = {
  "tieng-anh": { flag: "co_nuoc_anh.jpg", tone: "uk", blurb: "Ngữ pháp, từ vựng, đọc hiểu. Gợi ý lộ trình Tiếng Anh giao tiếp và IELTS." },
  "tieng-duc": { flag: "co_nuoc_duc.jpg", tone: "de", blurb: "Ngữ pháp, từ vựng, đọc hiểu theo khung A1 – B2. Gợi ý lộ trình giao tiếp hoặc chứng chỉ." },
};

const isAnswered = (q: FlatQuestion, answers: Answers) => {
  const v = answers[q.id];
  return q.kind === "blank" ? typeof v === "string" && v.trim() !== "" : v !== undefined;
};

function summarize(s: Score): string {
  return [
    `Điểm: ${s.correct}/${s.total} câu đúng (${s.percent}%)`,
    `Trình độ ước lượng: ${s.level.label}`,
    "",
    "Chi tiết theo phần:",
    ...Object.values(s.bySection).map((x) => `- ${x.title}: ${x.correct}/${x.total}`),
    "",
    `Nhận xét: ${s.level.summary}`,
    `Lời khuyên: ${s.level.advice}`,
    `Khóa học gợi ý: ${s.level.course}`,
  ].join("\n");
}

/** Bài test trình độ: chọn ngôn ngữ → giới thiệu → làm từng câu → để lại thông tin → xem kết quả. */
export default function PlacementTest() {
  const { show } = useConsult();
  const [stage, setStage] = useState<Stage>("pick");
  const [lang, setLang] = useState<TestLang | null>(null);
  const [sections, setSections] = useState<TestSection[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [score, setScore] = useState<Score | null>(null);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const [mailNote, setMailNote] = useState("");

  const config: TestConfig | null = lang ? TEST_CONFIGS[lang] : null;
  const questions = useMemo(() => flattenQuestions(sections), [sections]);
  const answeredCount = questions.filter((q) => isAnswered(q, answers)).length;

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const choose = useCallback(async (l: TestLang) => {
    setLang(l);
    setLoading(true);
    setLoadError(false);
    try {
      const cfg = TEST_CONFIGS[l];
      const bank = await cfg.loadBank();
      setSections(buildQuiz(bank, cfg.blueprint, cfg.ratios));
      setAnswers({});
      setCurrent(0);
      setConfirmSubmit(false);
      setStage("intro");
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  // Link thẳng tới một ngôn ngữ: /test-trinh-do?ngon-ngu=tieng-duc
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("ngon-ngu");
    if (q === "tieng-anh" || q === "tieng-duc") void choose(q);
  }, [choose]);

  const computeScore = useCallback((): Score | null => {
    if (!config) return null;
    let correct = 0;
    const bySection: Score["bySection"] = {};
    const detail: Score["detail"] = [];
    for (const q of questions) {
      bySection[q.sectionId] ??= { title: q.sectionTitle, correct: 0, total: 0 };
      bySection[q.sectionId].total++;
      const given = answers[q.id];
      const ok = q.kind === "blank" ? isBlankCorrect(q as never, given) : given === (q as { answer: number }).answer;
      if (ok) {
        correct++;
        bySection[q.sectionId].correct++;
      }
      detail.push({ ...q, given, ok });
    }
    const total = questions.length;
    const percent = total ? Math.round((correct / total) * 100) : 0;
    let level = config.levels[0];
    for (const lv of config.levels) if (percent >= lv.minPercent) level = lv;
    return { correct, total, percent, level, bySection, detail };
  }, [config, questions, answers]);

  const goToGate = useCallback(() => {
    setScore(computeScore());
    setStage("gate");
    scrollTop();
  }, [computeScore]);

  // Đồng hồ đếm ngược; hết giờ tự nộp bài.
  useEffect(() => {
    if (stage !== "quiz") return;
    if (secondsLeft <= 0) {
      goToGate();
      return;
    }
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [stage, secondsLeft, goToGate]);

  const start = () => {
    setCurrent(0);
    setSecondsLeft((config?.durationMinutes ?? 25) * 60);
    setStage("quiz");
    scrollTop();
  };

  const submitClick = () => {
    if (answeredCount < questions.length && !confirmSubmit) {
      setConfirmSubmit(true);
      return;
    }
    goToGate();
  };

  const reset = () => {
    setStage("pick");
    setLang(null);
    setSections([]);
    setAnswers({});
    setScore(null);
    setMailNote("");
    setFormError("");
    scrollTop();
  };

  async function gateSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!score || !config) return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const name = (data.name ?? "").trim();
    const phone = (data.phone ?? "").trim();
    const email = (data.email ?? "").trim();
    if (!name) return setFormError("Vui lòng nhập họ và tên.");
    if (!isPhone(phone)) return setFormError("Số điện thoại chưa hợp lệ.");
    if (!EMAIL_RE.test(email)) return setFormError("Email chưa hợp lệ.");
    setFormError("");
    setSending(true);
    const res = await submitTestResult({
      name,
      phone,
      email,
      course: score.level.consultCourse,
      language: config.name,
      score: `${score.correct}/${score.total}`,
      percent: `${score.percent}%`,
      level: score.level.label,
      summary: summarize(score),
    });
    setMailNote(
      res.ok
        ? "Kết quả chi tiết đã được gửi tới email của bạn."
        : "Không gửi được email kết quả, nhưng bạn vẫn xem được điểm bên dưới. VIETGEN sẽ liên hệ với bạn qua số điện thoại.",
    );
    setSending(false);
    setStage("result");
    scrollTop();
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="container">
      {loadError && (
        <div className="vg-test-error">Không tải được nội dung bài test. Vui lòng tải lại trang hoặc gọi hotline 0866.538.942.</div>
      )}

      {stage === "pick" && <PickPanel loading={loading} lang={lang} onPick={choose} />}

      {config && stage === "intro" && <IntroPanel config={config} total={questions.length} onStart={start} onBack={reset} />}

      {config && stage === "quiz" && (
        <QuizPanel
          questions={questions}
          current={current}
          setCurrent={setCurrent}
          answers={answers}
          setAnswers={setAnswers}
          answeredCount={answeredCount}
          timer={`${minutes}:${seconds}`}
          timerLow={secondsLeft <= 120}
          onSubmit={submitClick}
          warning={confirmSubmit && answeredCount < questions.length ? `Bạn còn ${questions.length - answeredCount} câu chưa làm. Bấm lần nữa để nộp bài.` : ""}
        />
      )}

      {stage === "gate" && <GatePanel sending={sending} error={formError} onSubmit={gateSubmit} />}

      {stage === "result" && score && config && (
        <ResultPanel
          score={score}
          config={config}
          mailNote={mailNote}
          onConsult={() => show({ course: score.level.consultCourse })}
          onRestart={reset}
        />
      )}
    </div>
  );
}

function PickPanel({ loading, lang, onPick }: { loading: boolean; lang: TestLang | null; onPick: (l: TestLang) => void }) {
  return (
    <div className="vg-test-panel">
      <div className="vg-test-intro">
        <h2 className="vg-test-heading">Bạn muốn kiểm tra trình độ ngôn ngữ nào?</h2>
        <p className="vg-test-lead">Chọn ngôn ngữ để bắt đầu. Bài test miễn phí, mất khoảng 20 – 25 phút và cho bạn biết ngay trình độ hiện tại cùng khóa học nên bắt đầu.</p>
        <div className="row ldp-pick">
          {TEST_LANGS.map((l) => {
            const c = TEST_CONFIGS[l];
            const f = FLAGS[l];
            const total = Object.values(c.blueprint).reduce((a, b) => a + b, 0);
            return (
              <div className="col-md-6 mb-30" key={l}>
                <div className="ldp-cat-panel ldp-pick-card">
                  <div className={`ldp-course-head tone-${f.tone}`}>
                    <img src={`/images/${f.flag}`} alt="" />
                    <span>
                      <small>{c.durationMinutes} phút · khoảng {total} câu</small>
                      <b>{c.name}</b>
                    </span>
                  </div>
                  <div className="ldp-pick-body">
                    <p>{f.blurb}</p>
                    <button type="button" className="readon banner-style uppercase" disabled={loading} onClick={() => onPick(l)}>
                      {loading && lang === l ? "Đang tải..." : `Test ${c.name}`}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function IntroPanel({ config, total, onStart, onBack }: { config: TestConfig; total: number; onStart: () => void; onBack: () => void }) {
  return (
    <div className="vg-test-panel">
      <div className="vg-test-intro">
        <h2 className="vg-test-heading">Bạn đang ở trình độ {config.name} nào?</h2>
        <p className="vg-test-lead">
          Bài test gồm <strong>{total}</strong> câu hỏi về ngữ pháp, từ vựng và đọc hiểu theo khung năng lực ngoại ngữ châu Âu (CEFR). Kết quả giúp bạn biết mình đang ở đâu và nên bắt đầu từ khóa học nào.
        </p>
        <div className="row vg-test-meta">
          {[
            [total, "Câu hỏi"],
            [config.durationMinutes, "Phút làm bài"],
            [Object.keys(config.blueprint).length, "Phần thi"],
            ["0đ", "Hoàn toàn miễn phí"],
          ].map(([value, label]) => (
            <div className="col-md-3 col-6" key={String(label)}>
              <div className="vg-test-meta-box">
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
        <ul className="vg-test-notes">
          {config.notes.map((n) => (
            <li key={n}>
              <i className="fa fa-check" /> {n}
            </li>
          ))}
        </ul>
        <div className="ldp-test-actions">
          <button type="button" className="readon banner-style uppercase" onClick={onStart}>
            Bắt Đầu Làm Bài
          </button>
          <button type="button" className="ldp-link-btn" onClick={onBack}>
            ← Chọn ngôn ngữ khác
          </button>
        </div>
      </div>
    </div>
  );
}

function QuizPanel({
  questions, answers, setAnswers, answeredCount, timer, timerLow, onSubmit, warning, current, setCurrent,
}: {
  questions: FlatQuestion[];
  answers: Answers;
  setAnswers: (fn: (a: Answers) => Answers) => void;
  answeredCount: number;
  timer: string;
  timerLow: boolean;
  onSubmit: () => void;
  warning: string;
  current: number;
  setCurrent: (i: number) => void;
}) {
  const total = questions.length;
  const q = questions[current];
  if (!q) return null;
  const progress = total ? Math.round((answeredCount / total) * 100) : 0;

  const setAnswer = (id: string, value: number | string) => setAnswers((p) => ({ ...p, [id]: value }));
  const clearAnswer = (id: string) =>
    setAnswers((p) => {
      const n = { ...p };
      delete n[id];
      return n;
    });
  const go = (i: number) => {
    if (i < 0 || i >= total) return;
    setCurrent(i);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Câu đọc hiểu kế tiếp cùng đoạn văn thì không lặp lại đoạn.
  const prevQ = questions[current - 1];
  const showPassage = Boolean(q.passageText) && (!prevQ || prevQ.passageId !== q.passageId);
  const choice = q.kind === "choice" ? (q as FlatQuestion & { options: string[] }) : null;
  const blank = q.kind === "blank" ? (q as FlatQuestion & { hint?: string }) : null;

  return (
    <div className="vg-test-panel">
      <div className="vg-test-progress-bar">
        <div className="vg-test-progress-info">
          <span>Câu {current + 1}/{total} · đã làm {answeredCount}</span>
          <span className={`vg-test-timer${timerLow ? " vg-timer-low" : ""}`}>
            <i className="fa fa-clock-o" /> {timer}
          </span>
        </div>
        <div className="vg-test-progress-track">
          <div className="vg-test-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="row">
        <div className="col-lg-8 md-mb-30">
          <div className="vg-test-section-head vg-test-section-head-sm">
            <h3>{q.sectionTitle}</h3>
          </div>

          {showPassage && (
            <div className="vg-test-passage">
              <h4>{q.passageTitle}</h4>
              <p>{q.passageText}</p>
            </div>
          )}

          <div className={`vg-question-card${isAnswered(q, answers) ? " vg-answered" : ""}`} data-qid={q.id}>
            <div className="vg-question-title">
              <span className="vg-question-num">{current + 1}</span>
              {q.question}
            </div>
            {choice && (
              <div className="vg-question-options">
                {choice.options.map((opt, i) => (
                  <label className="vg-option" key={i} htmlFor={`opt-${q.id}-${i}`}>
                    <input type="radio" id={`opt-${q.id}-${i}`} name={`q-${q.id}`} checked={answers[q.id] === i} onChange={() => setAnswer(q.id, i)} />
                    <span className="vg-option-marker">{String.fromCharCode(65 + i)}</span>
                    <span className="vg-option-text">{opt}</span>
                  </label>
                ))}
              </div>
            )}
            {blank && (
              <div className="vg-blank-wrap">
                <input
                  type="text"
                  className="vg-blank-input"
                  autoComplete="off"
                  placeholder="Nhập từ còn thiếu"
                  value={typeof answers[q.id] === "string" ? (answers[q.id] as string) : ""}
                  onChange={(e) => (e.target.value.trim() ? setAnswer(q.id, e.target.value) : clearAnswer(q.id))}
                />
                {blank.hint && <span className="vg-blank-hint">Gợi ý: {blank.hint}</span>}
              </div>
            )}
          </div>

          <div className="vg-test-nav">
            <button type="button" className="vg-test-nav-btn" onClick={() => go(current - 1)} disabled={current === 0}>
              <i className="fa fa-angle-left" /> Câu trước
            </button>
            {current < total - 1 ? (
              <button type="button" className="vg-test-nav-btn vg-test-nav-next" onClick={() => go(current + 1)}>
                Câu sau <i className="fa fa-angle-right" />
              </button>
            ) : (
              <button type="button" className="readon banner-style uppercase" onClick={onSubmit}>
                Nộp Bài &amp; Xem Kết Quả
              </button>
            )}
          </div>
          {warning && <p className="vg-test-warn">{warning}</p>}
        </div>

        <div className="col-lg-4">
          <div className="vg-test-map">
            <h4 className="vg-test-map-title">Danh sách câu hỏi</h4>
            <div className="vg-test-map-grid">
              {questions.map((item, i) => {
                const done = isAnswered(item, answers);
                return (
                  <button
                    type="button"
                    key={item.id}
                    className={["vg-test-map-cell", done ? "vg-map-done" : "", i === current ? "vg-map-current" : ""].filter(Boolean).join(" ")}
                    onClick={() => go(i)}
                    aria-label={`Câu ${i + 1}${done ? " - đã làm" : " - chưa làm"}`}
                    aria-current={i === current ? "true" : undefined}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <ul className="vg-test-map-legend">
              <li><span className="vg-legend-box vg-map-done" /> Đã làm ({answeredCount})</li>
              <li><span className="vg-legend-box" /> Chưa làm ({total - answeredCount})</li>
              <li><span className="vg-legend-box vg-map-current" /> Câu hiện tại</li>
            </ul>
            <button type="button" className="vg-popup-submit vg-test-map-submit" onClick={onSubmit}>
              NỘP BÀI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function GatePanel({ sending, error, onSubmit }: { sending: boolean; error: string; onSubmit: (e: FormEvent<HTMLFormElement>) => void }) {
  return (
    <div className="vg-test-panel">
      <div className="vg-test-gate">
        <h3 className="vg-test-gate-title">Bạn đã hoàn thành bài test</h3>
        <p className="vg-test-gate-desc">Nhập thông tin bên dưới để xem điểm số, trình độ ước lượng và đáp án chi tiết. Kết quả cũng sẽ được gửi vào email của bạn.</p>
        <form className="vg-test-gate-form" onSubmit={onSubmit} noValidate>
          <input type="text" name="name" placeholder="Họ và tên" autoComplete="name" required />
          <input type="tel" name="phone" placeholder="Số điện thoại" autoComplete="tel" required />
          <input type="email" name="email" placeholder="Email nhận kết quả" autoComplete="email" required />
          {error && <p className="vg-test-warn" role="alert">{error}</p>}
          <button type="submit" className="vg-popup-submit" disabled={sending}>
            {sending ? "ĐANG CHẤM BÀI..." : "XEM KẾT QUẢ CỦA TÔI"}
          </button>
        </form>
        <div className="vg-popup-note">
          <i className="fa fa-shield" /> Thông tin của bạn được bảo mật tuyệt đối
        </div>
      </div>
    </div>
  );
}

function ResultPanel({ score, config, mailNote, onConsult, onRestart }: { score: Score; config: TestConfig; mailNote: string; onConsult: () => void; onRestart: () => void }) {
  return (
    <div className="vg-test-panel">
      <div className="vg-test-score-card">
        <div className="row y-middle">
          <div className="col-lg-4 text-center md-mb-30">
            <div className="vg-score-circle">
              <span>{score.percent}%</span>
              <small>{score.correct}/{score.total} câu đúng</small>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="vg-score-level">{score.level.label}</div>
            <p className="vg-score-summary">{score.level.summary}</p>
            <p className="vg-score-advice">{score.level.advice}</p>
            <div className="vg-score-course">
              <i className="fa fa-graduation-cap" />
              <span>
                Khóa học gợi ý: <Link href={score.level.courseUrl}><strong>{score.level.course}</strong></Link>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="row vg-section-scores">
        {Object.entries(score.bySection).map(([key, s]) => {
          const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
          return (
            <div className="col-lg-4 col-md-6 md-mb-20" key={key}>
              <div className="vg-section-score">
                <h5>{s.title}</h5>
                <div className="vg-section-bar"><span style={{ width: `${pct}%` }} /></div>
                <strong>{s.correct}/{s.total}</strong> câu đúng
              </div>
            </div>
          );
        })}
      </div>

      <div className="vg-test-cta">
        {mailNote && <p className="vg-mail-note">{mailNote}</p>}
        <button type="button" className="readon banner-style uppercase" onClick={onConsult}>
          Đăng Ký Tư Vấn Lộ Trình
        </button>
      </div>

      <h3 className="vg-review-heading">Đáp án chi tiết</h3>
      <div className="vg-review-body">
        {score.detail.map((q, i) => {
          const isBlank = q.kind === "blank";
          const opts = (q as { options?: string[] }).options ?? [];
          const answer = (q as { answer: number | string[] }).answer;
          const accepted = Array.isArray(answer) ? answer : [];
          const yourAnswer = isBlank ? (typeof q.given === "string" && q.given ? q.given : null) : typeof q.given === "number" ? opts[q.given] : null;
          const right = isBlank ? accepted.join(" / ") : opts[answer as number];
          return (
            <div className={`vg-review-item ${q.ok ? "vg-review-ok" : "vg-review-bad"}`} key={q.id}>
              <div className="vg-review-head">
                <span className="vg-review-num">Câu {i + 1}</span>
                <span className="vg-review-badge">
                  <i className={`fa ${q.ok ? "fa-check" : "fa-times"}`} /> {q.ok ? "Đúng" : "Sai"}
                </span>
              </div>
              <div className="vg-review-q">{q.question}</div>
              <div className="vg-review-line">
                <span>Bạn trả lời:</span> {yourAnswer ?? <em>{isBlank ? "Bỏ trống" : "Chưa chọn"}</em>}
              </div>
              {!q.ok && (
                <div className="vg-review-line vg-review-right">
                  <span>Đáp án đúng:</span> {right}
                </div>
              )}
              {q.explanation && (
                <div className="vg-review-explain">
                  <i className="fa fa-lightbulb-o" /> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-center mt-40 ldp-test-actions">
        <button type="button" className="readon banner-style uppercase" onClick={onRestart}>
          Làm Lại / Chọn Ngôn Ngữ Khác
        </button>
        <span className="ldp-note" style={{ display: "block" }}>Ngôn ngữ vừa làm: {config.name}</span>
      </div>
    </div>
  );
}
