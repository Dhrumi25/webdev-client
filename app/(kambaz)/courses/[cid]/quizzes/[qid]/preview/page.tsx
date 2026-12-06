"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import * as client from "../../../../client";
import QuizTaker from "../QuizTaker";
import type { Quiz, Question } from "../../../../../quizzes/types";

function gradeLocally(quiz: Quiz, answers: { questionId: string; answer: any }[]) {
  let score = 0;
  const graded = answers.map(({ questionId, answer }) => {
    const question = quiz.questions.find((q) => q._id === questionId) as Question;
    let correct = false;
    if (question.type === "MULTIPLE_CHOICE") {
      const correctChoice = question.choices?.find((c) => c.correct);
      correct = correctChoice?._id === answer;
    } else if (question.type === "TRUE_FALSE") {
      correct = question.trueFalseAnswer === answer;
    } else if (question.type === "FILL_IN_BLANK") {
      const normalized = String(answer || "").trim().toLowerCase();
      correct = (question.possibleAnswers || []).some(
        (a) => a.trim().toLowerCase() === normalized,
      );
    }
    if (correct) score += question.points || 0;
    return { questionId, answer, correct };
  });
  return { score, answers: graded };
}

export default function QuizPreview() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [result, setResult] = useState<{ score: number; answers: any[] } | null>(null);

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(quizId));
    };
    void load();
  }, [quizId]);

  if (!quiz) return null;

  const onSubmit = (answers: { questionId: string; answer: any }[]) => {
    setResult(gradeLocally(quiz, answers));
  };

  return (
    <div id="wd-quiz-preview">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Preview: {quiz.title}</h2>
        <Link
          href={`/courses/${courseId}/quizzes/${quizId}/edit/questions`}
          id="wd-preview-edit-quiz"
          className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
        >
          Edit Quiz
        </Link>
      </div>
      {result ? (
        <QuizTaker quiz={quiz} mode="results" result={result} />
      ) : (
        <QuizTaker quiz={quiz} mode="preview" onSubmit={onSubmit} />
      )}
    </div>
  );
}