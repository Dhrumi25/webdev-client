"use client";
import { useState } from "react";
import type { Quiz, Question } from "../../../../quizzes/types";

type Answer = { questionId: string; answer: any };
type GradedAnswer = { questionId: string; answer: any; correct: boolean };

function QuestionRenderer({
  question,
  value,
  onChange,
  disabled,
}: {
  question: Question;
  value: any;
  onChange: (v: any) => void;
  disabled: boolean;
}) {
  return (
    <div className="mb-4 rounded border border-neutral-300 bg-white p-4">
      <p className="mb-2 font-semibold">
        {question.title} <span className="text-sm text-neutral-500">({question.points} pts)</span>
      </p>
      <p className="mb-3">{question.question}</p>

      {question.type === "MULTIPLE_CHOICE" &&
        question.choices?.map((choice) => (
          <label key={choice._id} className="mb-2 flex items-center gap-2">
            <input
              type="radio"
              name={`q-${question._id}`}
              checked={value === choice._id}
              disabled={disabled}
              onChange={() => onChange(choice._id)}
            />
            {choice.text}
          </label>
        ))}

      {question.type === "TRUE_FALSE" && (
        <>
          <label className="mr-4 inline-flex items-center gap-1">
            <input
              type="radio"
              name={`q-${question._id}`}
              checked={value === true}
              disabled={disabled}
              onChange={() => onChange(true)}
            />
            True
          </label>
          <label className="inline-flex items-center gap-1">
            <input
              type="radio"
              name={`q-${question._id}`}
              checked={value === false}
              disabled={disabled}
              onChange={() => onChange(false)}
            />
            False
          </label>
        </>
      )}

      {question.type === "FILL_IN_BLANK" && (
        <input
          className="rounded border border-neutral-300 px-3 py-1.5"
          value={value ?? ""}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

export default function QuizTaker({
  quiz,
  mode,
  onSubmit,
  result,
}: {
  quiz: Quiz;
  mode: "take" | "preview" | "results";
  onSubmit?: (answers: Answer[]) => void;
  result?: { score: number; answers: GradedAnswer[] } | null;
}) {
  const [answers, setAnswers] = useState<Record<string, any>>({});

  const setAnswer = (questionId: string, value: any) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleSubmit = () => {
    const payload: Answer[] = quiz.questions.map((q) => ({
      questionId: q._id,
      answer: answers[q._id],
    }));
    onSubmit?.(payload);
  };

  const totalPoints = quiz.questions.reduce((s, q) => s + (q.points || 0), 0);

  if (mode === "results" && result) {
    return (
      <div id="wd-quiz-results">
        <h3 className="mb-2 text-lg font-semibold">
          Score: {result.score} / {totalPoints}
        </h3>
        {quiz.questions.map((question) => {
          const graded = result.answers.find((a) => a.questionId === question._id);
          return (
            <div
              key={question._id}
              className={
                "mb-3 rounded border p-4 " +
                (graded?.correct
                  ? "border-green-400 bg-green-50"
                  : "border-red-400 bg-red-50")
              }
            >
              <p className="mb-1 font-semibold">
                {graded?.correct ? "✓" : "✗"} {question.title}
                <span className="ml-2 text-sm text-neutral-500">
                  ({question.points} pts)
                </span>
              </p>
              <p className="m-0 text-sm text-neutral-700">{question.question}</p>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div id="wd-quiz-taker">
      {quiz.questions.map((question) => (
        <QuestionRenderer
          key={question._id}
          question={question}
          value={answers[question._id]}
          onChange={(v) => setAnswer(question._id, v)}
          disabled={false}
        />
      ))}
      <button
        type="button"
        id="wd-submit-quiz"
        className="rounded bg-red-600 px-4 py-1.5 text-sm font-medium text-white"
        onClick={handleSubmit}
      >
        Submit Quiz
      </button>
    </div>
  );
}