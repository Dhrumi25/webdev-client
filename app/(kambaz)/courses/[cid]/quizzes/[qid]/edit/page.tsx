"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../client";
import type { Quiz } from "../../../../../quizzes/types";

export default function QuizEditorDetails() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    const load = async () => {
      const data = await client.findQuizById(quizId);
      setQuiz(data);
    };
    void load();
  }, [quizId]);

  if (!quiz) return null;

  const update = (field: keyof Quiz, value: any) => {
    setQuiz({ ...quiz, [field]: value });
  };

  const toDateInput = (d?: string) => (d ? new Date(d).toISOString().slice(0, 16) : "");

  const save = async (publish: boolean) => {
    const updated = { ...quiz, published: publish ? true : quiz.published };
    await client.updateQuiz(updated);
    if (publish) {
      router.push(`/courses/${courseId}/quizzes`);
    } else {
      router.push(`/courses/${courseId}/quizzes/${quizId}`);
    }
  };

  const cancel = () => {
    router.push(`/courses/${courseId}/quizzes`);
  };

  return (
    <div id="wd-quiz-editor-details">
      <div className="mb-4">
        <label htmlFor="wd-quiz-title" className="mb-1 block font-medium">Title</label>
        <input
          id="wd-quiz-title"
          className="w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
          value={quiz.title}
          onChange={(e) => update("title", e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label htmlFor="wd-quiz-description" className="mb-1 block font-medium">Description</label>
        <textarea
          id="wd-quiz-description"
          rows={5}
          className="w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
          value={quiz.description}
          onChange={(e) => update("description", e.target.value)}
        />
      </div>
      <div className="mb-4 grid max-w-2xl grid-cols-2 gap-4">
        <div>
          <label htmlFor="wd-quiz-type" className="mb-1 block font-medium">Quiz Type</label>
          <select
            id="wd-quiz-type"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.quizType}
            onChange={(e) => update("quizType", e.target.value)}
          >
            <option value="GRADED_QUIZ">Graded Quiz</option>
            <option value="PRACTICE_QUIZ">Practice Quiz</option>
            <option value="GRADED_SURVEY">Graded Survey</option>
            <option value="UNGRADED_SURVEY">Ungraded Survey</option>
          </select>
        </div>
        <div>
          <label htmlFor="wd-quiz-group" className="mb-1 block font-medium">Assignment Group</label>
          <select
            id="wd-quiz-group"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.assignmentGroup}
            onChange={(e) => update("assignmentGroup", e.target.value)}
          >
            <option value="QUIZZES">Quizzes</option>
            <option value="EXAMS">Exams</option>
            <option value="ASSIGNMENTS">Assignments</option>
            <option value="PROJECT">Project</option>
          </select>
        </div>
        <div>
          <label htmlFor="wd-quiz-shuffle" className="mb-1 block font-medium">Shuffle Answers</label>
          <select
            id="wd-quiz-shuffle"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.shuffleAnswers ? "yes" : "no"}
            onChange={(e) => update("shuffleAnswers", e.target.value === "yes")}
          >
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
        <div>
          <label htmlFor="wd-quiz-time-limit" className="mb-1 block font-medium">Time Limit (Minutes)</label>
          <input
            id="wd-quiz-time-limit"
            type="number"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.timeLimit}
            onChange={(e) => update("timeLimit", parseInt(e.target.value) || 0)}
          />
        </div>
        <div>
          <label htmlFor="wd-quiz-multiple-attempts" className="mb-1 block font-medium">Multiple Attempts</label>
          <select
            id="wd-quiz-multiple-attempts"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.multipleAttempts ? "yes" : "no"}
            onChange={(e) => update("multipleAttempts", e.target.value === "yes")}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        {quiz.multipleAttempts && (
          <div>
            <label htmlFor="wd-quiz-how-many-attempts" className="mb-1 block font-medium">How Many Attempts</label>
            <input
              id="wd-quiz-how-many-attempts"
              type="number"
              min={1}
              className="w-full rounded border border-neutral-300 px-3 py-1.5"
              value={quiz.howManyAttempts}
              onChange={(e) => update("howManyAttempts", parseInt(e.target.value) || 1)}
            />
          </div>
        )}
        <div>
          <label htmlFor="wd-quiz-show-correct" className="mb-1 block font-medium">Show Correct Answers</label>
          <select
            id="wd-quiz-show-correct"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.showCorrectAnswers ? "yes" : "no"}
            onChange={(e) => update("showCorrectAnswers", e.target.value === "yes")}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        <div>
          <label htmlFor="wd-quiz-access-code" className="mb-1 block font-medium">Access Code</label>
          <input
            id="wd-quiz-access-code"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.accessCode}
            onChange={(e) => update("accessCode", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="wd-quiz-one-at-a-time" className="mb-1 block font-medium">One Question at a Time</label>
          <select
            id="wd-quiz-one-at-a-time"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.oneQuestionAtATime ? "yes" : "no"}
            onChange={(e) => update("oneQuestionAtATime", e.target.value === "yes")}
          >
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
        <div>
          <label htmlFor="wd-quiz-webcam" className="mb-1 block font-medium">Webcam Required</label>
          <select
            id="wd-quiz-webcam"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.webcamRequired ? "yes" : "no"}
            onChange={(e) => update("webcamRequired", e.target.value === "yes")}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        <div>
          <label htmlFor="wd-quiz-lock-questions" className="mb-1 block font-medium">Lock Questions After Answering</label>
          <select
            id="wd-quiz-lock-questions"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={quiz.lockQuestionsAfterAnswering ? "yes" : "no"}
            onChange={(e) => update("lockQuestionsAfterAnswering", e.target.value === "yes")}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
      </div>
      <div className="mb-4 grid max-w-2xl grid-cols-3 gap-4">
        <div>
          <label htmlFor="wd-quiz-due" className="mb-1 block font-medium">Due Date</label>
          <input
            id="wd-quiz-due"
            type="datetime-local"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={toDateInput(quiz.dueDate)}
            onChange={(e) => update("dueDate", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="wd-quiz-available" className="mb-1 block font-medium">Available Date</label>
          <input
            id="wd-quiz-available"
            type="datetime-local"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={toDateInput(quiz.availableDate)}
            onChange={(e) => update("availableDate", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="wd-quiz-until" className="mb-1 block font-medium">Until Date</label>
          <input
            id="wd-quiz-until"
            type="datetime-local"
            className="w-full rounded border border-neutral-300 px-3 py-1.5"
            value={toDateInput(quiz.untilDate)}
            onChange={(e) => update("untilDate", e.target.value)}
          />
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" id="wd-quiz-cancel" onClick={cancel} className="rounded border border-neutral-300 bg-white px-4 py-1.5 text-sm">
          Cancel
        </button>
        <button type="button" id="wd-quiz-save" onClick={() => save(false)} className="rounded bg-neutral-700 px-4 py-1.5 text-sm font-medium text-white">
          Save
        </button>
        <button type="button" id="wd-quiz-save-publish" onClick={() => save(true)} className="rounded bg-red-600 px-4 py-1.5 text-sm font-medium text-white">
          Save and Publish
        </button>
      </div>
    </div>
  );
}