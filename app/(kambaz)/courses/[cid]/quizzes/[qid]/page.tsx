"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../client";
import QuizTaker from "./QuizTaker";
import { useAccountContext } from "../../../../account/AccountContext";
import type { Quiz } from "../../../../quizzes/types";

function formatDate(d?: string) {
  if (!d) return "—";
  return new Date(d).toLocaleString();
}

export default function QuizDetails() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attemptInfo, setAttemptInfo] = useState<{ count: number; allowed: number } | null>(null);
  const [existingAttempt, setExistingAttempt] = useState<any>(null);

  const load = async () => {
    const data = await client.findQuizById(quizId);
    setQuiz(data);
    if (!isFaculty && currentUser) {
      const { count } = await client.fetchAttemptCount(quizId);
      setAttemptInfo({
        count,
        allowed: data.multipleAttempts ? data.howManyAttempts : 1,
      });
      try {
        const last = await client.fetchLastAttempt(quizId);
        setExistingAttempt(last);
      } catch {
        setExistingAttempt(null);
      }
    }
  };

  useEffect(() => {
    void load();
  }, [quizId, currentUser]);

  if (!quiz) return null;

  const points = quiz.questions.reduce((s, q) => s + (q.points || 0), 0);
  const attemptsLeft = attemptInfo ? attemptInfo.count < attemptInfo.allowed : true;

  const onSubmit = async (answers: { questionId: string; answer: any }[]) => {
    const attempt = await client.submitAttempt(quizId, answers);
    setExistingAttempt(attempt);
    await load();
  };

  return (
    <div id="wd-quiz-details">
      <h2 className="text-xl font-semibold">{quiz.title}</h2>
      <hr />
      {isFaculty ? (
        <>
          <table className="mb-4 w-full max-w-2xl border-collapse text-sm">
            <tbody>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Quiz Type</td>
                <td className="py-2">{quiz.quizType}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Points</td>
                <td id="wd-quiz-points" className="py-2">{points}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Assignment Group</td>
                <td className="py-2">{quiz.assignmentGroup}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Shuffle Answers</td>
                <td className="py-2">{quiz.shuffleAnswers ? "Yes" : "No"}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Time Limit</td>
                <td className="py-2">{quiz.timeLimit} Minutes</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Multiple Attempts</td>
                <td className="py-2">{quiz.multipleAttempts ? "Yes" : "No"}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">How Many Attempts</td>
                <td className="py-2">{quiz.howManyAttempts}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Show Correct Answers</td>
                <td className="py-2">{quiz.showCorrectAnswers ? "Yes" : "No"}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Access Code</td>
                <td className="py-2">{quiz.accessCode || "—"}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">One Question at a Time</td>
                <td className="py-2">{quiz.oneQuestionAtATime ? "Yes" : "No"}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Webcam Required</td>
                <td className="py-2">{quiz.webcamRequired ? "Yes" : "No"}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Lock Questions After Answering</td>
                <td className="py-2">{quiz.lockQuestionsAfterAnswering ? "Yes" : "No"}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Due Date</td>
                <td className="py-2">{formatDate(quiz.dueDate)}</td>
              </tr>
              <tr className="border-b border-neutral-200">
                <td className="py-2 pr-4 font-semibold">Available Date</td>
                <td className="py-2">{formatDate(quiz.availableDate)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold">Until Date</td>
                <td className="py-2">{formatDate(quiz.untilDate)}</td>
              </tr>
            </tbody>
          </table>
          <div className="flex gap-2">
            <Link
              href={`/courses/${courseId}/quizzes/${quizId}/preview`}
              id="wd-quiz-preview-btn"
              className="rounded border border-neutral-300 bg-white px-4 py-1.5 text-sm no-underline"
            >
              Preview
            </Link>
            <Link
              href={`/courses/${courseId}/quizzes/${quizId}/edit`}
              id="wd-quiz-edit-btn"
              className="rounded bg-red-600 px-4 py-1.5 text-sm font-medium text-white no-underline"
            >
              Edit
            </Link>
          </div>
        </>
      ) : (
        <div>
          <p className="mb-4 text-neutral-600">
            {quiz.questions.length} Questions · {points} Points
          </p>
          {attemptsLeft ? (
            existingAttempt ? (
              <div className="mb-4">
                <p id="wd-quiz-attempt-notice" className="mb-2 text-sm text-neutral-600">
                  You have a previous attempt. Your last result is shown below, or start a new attempt.
                </p>
                <button
                  type="button"
                  id="wd-start-quiz-btn"
                  className="mb-4 rounded bg-red-600 px-4 py-1.5 text-sm font-medium text-white"
                  onClick={() => router.push(`/courses/${courseId}/quizzes/${quizId}/take`)}
                >
                  Take Quiz Again
                </button>
                <QuizTaker
                  quiz={quiz}
                  mode="results"
                  result={{
                    score: existingAttempt.score,
                    answers: existingAttempt.answers,
                    submittedAt: existingAttempt.submittedAt,
                  }}
                />
              </div>
            ) : (
              <button
                type="button"
                id="wd-start-quiz-btn"
                className="rounded bg-red-600 px-4 py-1.5 text-sm font-medium text-white"
                onClick={() => router.push(`/courses/${courseId}/quizzes/${quizId}/take`)}
              >
                Start Quiz
              </button>
            )
          ) : existingAttempt ? (
            <div>
              <p id="wd-quiz-no-attempts-left" className="mb-3 text-neutral-600">
                You have used all your attempts for this quiz. Here is your last result:
              </p>
              <QuizTaker
                quiz={quiz}
                mode="results"
                result={{
                  score: existingAttempt.score,
                  answers: existingAttempt.answers,
                  submittedAt: existingAttempt.submittedAt,
                }}
              />
            </div>
          ) : (
            <p id="wd-quiz-no-attempts-left" className="text-neutral-600">
              You have used all your attempts for this quiz.
            </p>
          )}
        </div>
      )}
    </div>
  );
}