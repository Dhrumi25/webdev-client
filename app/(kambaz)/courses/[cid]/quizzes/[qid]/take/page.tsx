"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../client";
import QuizTaker from "../QuizTaker";
import type { Quiz } from "../../../../../quizzes/types";

export default function TakeQuiz() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      const q = await client.findQuizById(quizId);
      setQuiz(q);
    };
    void load();
  }, [quizId]);

  if (!quiz) return null;

  const onSubmit = async (answers: { questionId: string; answer: any }[]) => {
    const attempt = await client.submitAttempt(quizId, answers);
    setResult(attempt);
  };

  const backToDetails = () => router.push(`/courses/${courseId}/quizzes/${quizId}`);

  return (
    <div id="wd-take-quiz">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">{quiz.title}</h2>
        <button
          type="button"
          onClick={backToDetails}
          className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
        >
          Back
        </button>
      </div>
      {result ? (
        <QuizTaker
          quiz={quiz}
          mode="results"
          result={{
            score: result.score,
            answers: result.answers,
            submittedAt: result.submittedAt,
          }}
        />
      ) : (
        <QuizTaker quiz={quiz} mode="take" onSubmit={onSubmit} />
      )}
    </div>
  );
}