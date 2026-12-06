"use client";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import type { ReactNode } from "react";

export default function QuizEditorLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const { cid, qid } = useParams();
  const base = `/courses/${cid}/quizzes/${qid}/edit`;
  const onQuestions = pathname.endsWith("/questions");

  return (
    <div id="wd-quiz-editor">
      <div className="mb-4 flex gap-4 border-b border-neutral-300">
        <Link
          href={base}
          id="wd-quiz-editor-details-tab"
          className={
            !onQuestions
              ? "border-b-2 border-red-600 pb-2 text-sm font-semibold text-red-600 no-underline"
              : "pb-2 text-sm text-neutral-600 no-underline"
          }
        >
          Details
        </Link>
        <Link
          href={`${base}/questions`}
          id="wd-quiz-editor-questions-tab"
          className={
            onQuestions
              ? "border-b-2 border-red-600 pb-2 text-sm font-semibold text-red-600 no-underline"
              : "pb-2 text-sm text-neutral-600 no-underline"
          }
        >
          Questions
        </Link>
      </div>
      {children}
    </div>
  );
}