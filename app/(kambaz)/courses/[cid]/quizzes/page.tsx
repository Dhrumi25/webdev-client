"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaCheckCircle, FaBan, FaEllipsisV } from "react-icons/fa";
import * as client from "../../client";
import { useAccountContext } from "../../../account/AccountContext";
import type { Quiz } from "../../../quizzes/types";

function getAvailability(quiz: Quiz) {
  const now = new Date();
  const available = quiz.availableDate ? new Date(quiz.availableDate) : null;
  const until = quiz.untilDate ? new Date(quiz.untilDate) : null;
  if (available && now < available) {
    return `Not available until ${available.toLocaleDateString()}`;
  }
  if (until && now > until) {
    return "Closed";
  }
  return "Available";
}

export default function QuizList() {
  const { cid } = useParams();
  const courseId = String(cid);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";

  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [scores, setScores] = useState<Record<string, number | null>>({});
  const [sortBy, setSortBy] = useState<"name" | "due" | "available">("name");
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  const load = async () => {
    const data = await client.fetchQuizzesForCourse(courseId);
    setQuizzes(data);
    if (currentUser && !isFaculty) {
      const entries = await Promise.all(
        data.map(async (q: Quiz) => {
          try {
            const attempt = await client.fetchLastAttempt(q._id);
            return [q._id, attempt ? attempt.score : null] as const;
          } catch {
            return [q._id, null] as const;
          }
        }),
      );
      setScores(Object.fromEntries(entries));
    }
  };

  useEffect(() => {
    void load();
  }, [courseId, currentUser]);

  const onAddQuiz = async () => {
    const quiz = await client.createQuizForCourse(courseId);
    router.push(`/courses/${courseId}/quizzes/${quiz._id}`);
  };

  const onTogglePublish = async (quiz: Quiz) => {
    await client.updateQuiz({ ...quiz, published: !quiz.published });
    await load();
  };

  const onDelete = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    setMenuOpenId(null);
    await load();
  };

  const sorted = [...quizzes].sort((a, b) => {
    if (sortBy === "name") return a.title.localeCompare(b.title);
    if (sortBy === "due") {
      return (
        new Date(a.dueDate ?? 0).getTime() - new Date(b.dueDate ?? 0).getTime()
      );
    }
    return (
      new Date(a.availableDate ?? 0).getTime() -
      new Date(b.availableDate ?? 0).getTime()
    );
  });

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="m-0 text-xl font-semibold">Quizzes</h2>
        {isFaculty && (
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded border border-neutral-300 px-2 py-1 text-sm"
              id="wd-quizzes-sort"
            >
              <option value="name">Sort by Name</option>
              <option value="due">Sort by Due Date</option>
              <option value="available">Sort by Available Date</option>
            </select>
            <button
              type="button"
              id="wd-add-quiz-click"
              onClick={onAddQuiz}
              className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
            >
              <FaPlus /> Quiz
            </button>
          </div>
        )}
      </div>

      {quizzes.length === 0 ? (
        <p id="wd-quizzes-empty" className="text-neutral-600">
          {isFaculty
            ? 'No quizzes yet. Click "+ Quiz" to get started.'
            : "No quizzes are available for this course yet."}
        </p>
      ) : (
        <ul id="wd-quizzes-list" className="m-0 list-none p-0">
          {sorted.map((quiz) => (
            <li
              key={quiz._id}
              className="wd-quiz-item mb-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  {isFaculty && (
                    <button
                      type="button"
                      onClick={() => onTogglePublish(quiz)}
                      title={quiz.published ? "Unpublish" : "Publish"}
                      className="mt-1"
                    >
                      {quiz.published ? (
                        <FaCheckCircle className="text-green-600" />
                      ) : (
                        <FaBan className="text-neutral-400" />
                      )}
                    </button>
                  )}
                  <div>
                    <Link
                      href={`/courses/${courseId}/quizzes/${quiz._id}`}
                      className="wd-quiz-link text-lg font-semibold text-neutral-900 no-underline"
                    >
                      {quiz.title}
                    </Link>
                    <p className="m-0 text-sm text-neutral-600">
                      {getAvailability(quiz)}
                      {quiz.dueDate && (
                        <> · Due {new Date(quiz.dueDate).toLocaleDateString()}</>
                      )}
                      {" · "}
                      {quiz.questions?.reduce((s, q) => s + (q.points || 0), 0) ?? 0}{" "}
                      pts
                      {" · "}
                      {quiz.questions?.length ?? 0} Questions
                      {!isFaculty && scores[quiz._id] != null && (
                        <> · Score: {scores[quiz._id]}</>
                      )}
                    </p>
                  </div>
                </div>
                {isFaculty && (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setMenuOpenId(menuOpenId === quiz._id ? null : quiz._id)
                      }
                      id={`wd-quiz-menu-${quiz._id}`}
                    >
                      <FaEllipsisV />
                    </button>
                    {menuOpenId === quiz._id && (
                      <div className="absolute right-0 z-10 mt-1 w-40 rounded border border-neutral-200 bg-white shadow">
                        <Link
                          href={`/courses/${courseId}/quizzes/${quiz._id}/edit`}
                          className="block px-3 py-2 text-sm text-neutral-800 no-underline hover:bg-neutral-100"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => onTogglePublish(quiz)}
                          className="block w-full px-3 py-2 text-left text-sm hover:bg-neutral-100"
                        >
                          {quiz.published ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(quiz._id)}
                          className="block w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-neutral-100"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}