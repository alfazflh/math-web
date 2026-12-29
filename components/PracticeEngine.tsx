"use client";

import { useState } from "react";
import type { PracticeQuestion } from "@/data/types";
import { useLanguage } from "@/lib/LanguageContext";
import { gradeAnswer, shuffle } from "@/lib/practice";
import { MathRenderer } from "./MathRenderer";

type Props = {
  questions: PracticeQuestion[];
  reviewAtEnd?: boolean;
};

const ui = {
  id: {
    title: "Latihan soal acak",
    count: "Jumlah soal",
    all: "Semua soal",
    start: "Mulai latihan acak",
    restart: "Acak soal baru",
    submit: "Periksa jawaban",
    reveal: "Simpan jawaban dan lanjut",
    next: "Lanjut ke soal berikutnya",
    finish: "Lihat hasil dan pembahasan",
    correct: "Benar",
    incorrect: "Belum tepat",
    selfCheck: "Cocokkan langkahmu dengan pembahasan di bawah.",
    score: "Skor",
    right: "Benar",
    wrong: "Salah",
    remaining: "Tersisa",
    streak: "Rentetan benar",
    currentAccuracy: "Akurasi",
    accuracy: "Akurasi",
    question: "Soal",
    answer: "Jawaban",
    explanation: "Pembahasan",
    yourAnswer: "Jawabanmu",
    essayLabel: "Tuliskan langkah atau jawabanmu untuk diperiksa sendiri",
    shortLabel: "Jawaban singkat",
    choose: "Pilih satu jawaban",
    true: "Benar",
    false: "Salah",
    noQuestions: "Bank soal untuk bagian ini belum tersedia.",
    objective: "soal objektif dinilai otomatis",
    essays: "soal uraian diperiksa mandiri",
    summary: "Ringkasan sesi",
    type: {
      mcq: "Pilihan ganda",
      short: "Isian singkat",
      "true-false": "Benar atau salah",
      essay: "Uraian",
    },
  },
  en: {
    title: "Random practice",
    count: "Question count",
    all: "All questions",
    start: "Start random practice",
    restart: "Shuffle a new set",
    submit: "Check answer",
    reveal: "Save answer and continue",
    next: "Continue to next question",
    finish: "See results and solutions",
    correct: "Correct",
    incorrect: "Not quite",
    selfCheck: "Compare your work with the solution below.",
    score: "Score",
    right: "Correct",
    wrong: "Incorrect",
    remaining: "Remaining",
    streak: "Current streak",
    currentAccuracy: "Accuracy",
    accuracy: "Accuracy",
    question: "Question",
    answer: "Answer",
    explanation: "Explanation",
    yourAnswer: "Your answer",
    essayLabel: "Write your steps or answer for a self-check",
    shortLabel: "Short answer",
    choose: "Choose one answer",
    true: "True",
    false: "False",
    noQuestions: "There is no question bank for this section yet.",
    objective: "objective questions scored automatically",
    essays: "essay questions checked by you",
    summary: "Session summary",
    type: {
      mcq: "Multiple choice",
      short: "Short answer",
      "true-false": "True or false",
      essay: "Written response",
    },
  },
} as const;

type Session = {
  questions: PracticeQuestion[];
  index: number;
  responses: Record<string, string | boolean>;
  scores: Record<string, boolean>;
  submitted: Record<string, boolean>;
  streak: number;
  bestStreak: number;
  complete: boolean;
};

export function PracticeEngine({ questions, reviewAtEnd = false }: Props) {
  const { lang } = useLanguage();
  const copy = ui[lang];
  const [count, setCount] = useState("5");
  const [session, setSession] = useState<Session | null>(null);
  const [draft, setDraft] = useState("");
  const [choice, setChoice] = useState<string | boolean | null>(null);

  if (questions.length === 0) {
    return <p className="practice-empty" role="status">{copy.noQuestions}</p>;
  }

  const start = () => {
    const amount = count === "all"
      ? questions.length
      : Math.min(Number(count), questions.length);
    const randomized = shuffle(questions)
      .slice(0, amount)
      .map((question) => question.type === "mcq"
        ? { ...question, choices: shuffle(question.choices) }
        : question);

    setSession({
      questions: randomized,
      index: 0,
      responses: {},
      scores: {},
      submitted: {},
      streak: 0,
      bestStreak: 0,
      complete: false,
    });
    setDraft("");
    setChoice(null);
  };

  if (!session) {
    return (
      <section className="practice-start">
        <div>
          <label htmlFor="question-count">{copy.count}</label>
          <select
            id="question-count"
            value={count}
            onChange={(event) => setCount(event.target.value)}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="all">{copy.all} ({questions.length})</option>
          </select>
        </div>
        <button className="button-primary" type="button" onClick={start}>
          {copy.start}
        </button>
      </section>
    );
  }

  const rightCount = Object.values(session.scores).filter(Boolean).length;
  const wrongCount = Object.values(session.scores).filter((value) => !value).length;
  const objectiveCount = Object.keys(session.scores).length;
  const totalObjectiveCount = session.questions.filter(
    (item) => item.type !== "essay",
  ).length;
  const accuracy = objectiveCount === 0
    ? 0
    : Math.round((rightCount / objectiveCount) * 100);
  const answerText = (item: PracticeQuestion) => {
    if (item.type === "mcq") {
      return item.choices.find(({ id }) => id === item.answer)?.text[lang] ?? "";
    }
    if (item.type === "short") return item.answer;
    if (item.type === "true-false") return item.answer ? copy.true : copy.false;
    return item.answer[lang];
  };

  const submit = () => {
    const question = session.questions[session.index];
    if (!question) return;

    const response = question.type === "mcq" || question.type === "true-false"
      ? choice
      : draft.trim();

    if (response === null || response === "") return;

    const result = gradeAnswer(question, response);
    setSession((current) => {
      if (!current) return current;
      const scores = result === undefined
        ? current.scores
        : { ...current.scores, [question.id]: result };
      const streak = result === undefined
        ? current.streak
        : result ? current.streak + 1 : 0;

      return {
        ...current,
        responses: { ...current.responses, [question.id]: response },
        scores,
        submitted: { ...current.submitted, [question.id]: true },
        streak,
        bestStreak: Math.max(current.bestStreak, streak),
      };
    });
  };

  const advance = () => {
    setSession((current) => {
      if (!current) return current;
      if (current.index + 1 === current.questions.length) {
        return { ...current, complete: true };
      }
      return { ...current, index: current.index + 1 };
    });
    setDraft("");
    setChoice(null);
  };

  const question = session.questions[session.index];

  if (session.complete) {
    return (
      <div className="practice-results">
        <div className="results-heading">
          <div>
            <p className="section-kicker">{copy.summary}</p>
            <h3>{rightCount} / {objectiveCount} <span>{copy.right.toLowerCase()}</span></h3>
          </div>
          {objectiveCount > 0 && (
            <p className="accuracy-result">{copy.accuracy}<strong>{accuracy}%</strong></p>
          )}
        </div>
        <p className="results-note">
          {rightCount} {copy.right.toLowerCase()}, {wrongCount} {copy.wrong.toLowerCase()}, {session.bestStreak} {copy.streak.toLowerCase()}.
        </p>
        {reviewAtEnd && (
          <ol className="answer-review">
            {session.questions.map((item, index) => (
              <li key={item.id}>
                <p className="review-number">{copy.question} {index + 1} · {copy.type[item.type]}</p>
                <p><MathRenderer text={item.prompt[lang]} /></p>
                {item.type === "essay" ? (
                  <>
                    <p className="answer-label">{copy.yourAnswer}</p>
                    <p>{String(session.responses[item.id] ?? "")}</p>
                    <p className="answer-label">{copy.answer}</p>
                    <p><MathRenderer text={item.answer[lang]} /></p>
                    <ol className="solution-steps">
                      {item.steps.map((step, stepIndex) => (
                        <li key={stepIndex}><MathRenderer text={step[lang]} /></li>
                      ))}
                    </ol>
                  </>
                ) : (
                  <>
                    <p className="review-result">
                      {session.scores[item.id] ? copy.correct : copy.incorrect}
                    </p>
                    <p className="answer-label">{copy.answer}</p>
                    <p><MathRenderer text={answerText(item)} /></p>
                    <p className="answer-label">{copy.explanation}</p>
                    <p><MathRenderer text={item.explanation[lang]} /></p>
                  </>
                )}
              </li>
            ))}
          </ol>
        )}
        <button className="button-primary" type="button" onClick={start}>
          {copy.restart}
        </button>
      </div>
    );
  }

  if (!question) {
    return <p className="practice-empty" role="alert">{copy.noQuestions}</p>;
  }

  const submitted = Boolean(session.submitted[question.id]);
  const response = session.responses[question.id];
  const result = session.scores[question.id];
  const remaining = session.questions.length - Object.keys(session.submitted).length;

  return (
    <div className="practice-session">
      <div className="scoreboard" aria-label={copy.summary}>
        <div><span>{copy.score}</span><strong>{rightCount} / {totalObjectiveCount}</strong></div>
        <div><span>{copy.right}</span><strong>{rightCount}</strong></div>
        <div><span>{copy.wrong}</span><strong>{wrongCount}</strong></div>
        <div><span>{copy.remaining}</span><strong>{remaining}</strong></div>
        <div><span>{copy.streak}</span><strong>{session.streak}</strong></div>
        <div><span>{copy.currentAccuracy}</span><strong>{objectiveCount ? `${accuracy}%` : "0%"}</strong></div>
      </div>
      <article className="question-panel">
        <div className="question-meta">
          <span>{copy.question} {session.index + 1} / {session.questions.length}</span>
          <span>{copy.type[question.type]}</span>
        </div>
        <h3><MathRenderer text={question.prompt[lang]} /></h3>
        {question.type === "mcq" && (
          <fieldset className="answer-options" disabled={submitted}>
            <legend>{copy.choose}</legend>
            {question.choices.map((option) => (
              <label className="option-row" key={option.id}>
                <input
                  type="radio"
                  name={question.id}
                  value={option.id}
                  checked={choice === option.id || response === option.id}
                  onChange={() => setChoice(option.id)}
                  disabled={submitted}
                />
                <span><MathRenderer text={option.text[lang]} /></span>
              </label>
            ))}
          </fieldset>
        )}
        {question.type === "short" && (
          <label className="answer-field">
            <span>{copy.shortLabel}</span>
            <input
              type="text"
              value={submitted ? String(response ?? "") : draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={submitted}
              autoComplete="off"
            />
          </label>
        )}
        {question.type === "true-false" && (
          <fieldset className="true-false-options" disabled={submitted}>
            <legend>{copy.choose}</legend>
            {[true, false].map((value) => (
              <label className="option-row" key={String(value)}>
                <input
                  type="radio"
                  name={question.id}
                  checked={choice === value || response === value}
                  onChange={() => setChoice(value)}
                  disabled={submitted}
                />
                <span>{value ? copy.true : copy.false}</span>
              </label>
            ))}
          </fieldset>
        )}
        {question.type === "essay" && (
          <label className="answer-field">
            <span>{copy.essayLabel}</span>
            <textarea
              rows={4}
              value={submitted ? String(response ?? "") : draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={submitted}
            />
          </label>
        )}
        {!submitted ? (
          <button
            className="button-primary"
            type="button"
            onClick={submit}
            disabled={
              (question.type === "mcq" || question.type === "true-false")
                ? choice === null
                : draft.trim() === ""
            }
          >
            {question.type === "essay" ? copy.reveal : copy.submit}
          </button>
        ) : !reviewAtEnd ? (
          <>
            <div className={`feedback ${question.type === "essay" ? "feedback-note" : result ? "feedback-correct" : "feedback-incorrect"}`} role="status">
              <strong>{question.type === "essay" ? copy.selfCheck : result ? copy.correct : copy.incorrect}</strong>
              {question.type === "essay" ? (
                <>
                  <p className="answer-label">{copy.answer}</p>
                  <p><MathRenderer text={question.answer[lang]} /></p>
                  <ol className="solution-steps">
                    {question.steps.map((step, index) => (
                      <li key={index}><MathRenderer text={step[lang]} /></li>
                    ))}
                  </ol>
                </>
              ) : (
                <>
                  <p className="answer-label">{copy.answer}</p>
                  <p><MathRenderer text={answerText(question)} /></p>
                  <p className="answer-label">{copy.explanation}</p>
                  <p><MathRenderer text={question.explanation[lang]} /></p>
                </>
              )}
            </div>
            <button className="button-secondary" type="button" onClick={advance}>
              {session.index + 1 === session.questions.length ? copy.finish : copy.next}
            </button>
          </>
        ) : (
          <button className="button-secondary" type="button" onClick={advance}>
            {session.index + 1 === session.questions.length ? copy.finish : copy.next}
          </button>
        )}
      </article>
    </div>
  );
}
