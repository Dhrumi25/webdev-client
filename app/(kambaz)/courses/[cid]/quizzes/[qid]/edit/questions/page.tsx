"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import * as client from "../../../../../client";
import RichTextEditor from "../../../../../../quizzes/RichTextEditor";
import type { Quiz, Question, Choice } from "../../../../../../quizzes/types";

function emptyQuestion(): Question {
  return {
    _id: uuidv4(),
    type: "MULTIPLE_CHOICE",
    title: "New Question",
    points: 1,
    question: "",
    choices: [
      { _id: uuidv4(), text: "", correct: true },
      { _id: uuidv4(), text: "", correct: false },
    ],
    trueFalseAnswer: true,
    possibleAnswers: [""],
  };
}

export default function QuizEditorQuestions() {
  const { qid } = useParams();
  const quizId = String(qid);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Question | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    const load = async () => {
      const data = await client.findQuizById(quizId);
      setQuiz(data);
    };
    void load();
  }, [quizId]);

  if (!quiz) return null;

  const totalPoints = quiz.questions.reduce((s, q) => s + (q.points || 0), 0);

  const persist = async (questions: Question[]) => {
    const updated = { ...quiz, questions };
    await client.updateQuiz(updated);
    setQuiz(updated);
  };

  const onAddQuestion = () => {
    const q = emptyQuestion();
    setEditingId(q._id);
    setDraft(q);
    setIsNew(true);
  };

  const onEdit = (question: Question) => {
    setEditingId(question._id);
    setDraft(JSON.parse(JSON.stringify(question)));
    setIsNew(false);
  };

  const onCancel = () => {
    setEditingId(null);
    setDraft(null);
    setIsNew(false);
  };

  const onSaveQuestion = async () => {
    if (!draft) return;
    const exists = quiz.questions.some((q) => q._id === draft._id);
    const questions = exists
      ? quiz.questions.map((q) => (q._id === draft._id ? draft : q))
      : [...quiz.questions, draft];
    await persist(questions);
    setEditingId(null);
    setDraft(null);
    setIsNew(false);
  };

  const onDelete = async (questionId: string) => {
    const questions = quiz.questions.filter((q) => q._id !== questionId);
    await persist(questions);
  };

  const updateDraft = (field: keyof Question, value: any) => {
    if (!draft) return;
    setDraft({ ...draft, [field]: value });
  };

  const updateChoice = (choiceId: string, text: string) => {
    if (!draft || !draft.choices) return;
    setDraft({
      ...draft,
      choices: draft.choices.map((c) => (c._id === choiceId ? { ...c, text } : c)),
    });
  };

  const setCorrectChoice = (choiceId: string) => {
    if (!draft || !draft.choices) return;
    setDraft({
      ...draft,
      choices: draft.choices.map((c) => ({ ...c, correct: c._id === choiceId })),
    });
  };

  const addChoice = () => {
    if (!draft) return;
    const newChoice: Choice = { _id: uuidv4(), text: "", correct: false };
    setDraft({ ...draft, choices: [...(draft.choices ?? []), newChoice] });
  };

  const removeChoice = (choiceId: string) => {
    if (!draft || !draft.choices) return;
    setDraft({ ...draft, choices: draft.choices.filter((c) => c._id !== choiceId) });
  };

  const updatePossibleAnswer = (index: number, value: string) => {
    if (!draft || !draft.possibleAnswers) return;
    const next = [...draft.possibleAnswers];
    next[index] = value;
    setDraft({ ...draft, possibleAnswers: next });
  };

  const addPossibleAnswer = () => {
    if (!draft) return;
    setDraft({ ...draft, possibleAnswers: [...(draft.possibleAnswers ?? []), ""] });
  };

  const removePossibleAnswer = (index: number) => {
    if (!draft || !draft.possibleAnswers) return;
    setDraft({
      ...draft,
      possibleAnswers: draft.possibleAnswers.filter((_, i) => i !== index),
    });
  };

  const renderEditor = () => {
    if (!draft) return null;
    return (
      <div className="mb-4 rounded border border-neutral-300 bg-white p-4">
        <div className="mb-3 grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="wd-question-title" className="mb-1 block text-sm font-medium">Title</label>
            <input
              id="wd-question-title"
              className="w-full rounded border border-neutral-300 px-2 py-1"
              value={draft.title}
              onChange={(e) => updateDraft("title", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="wd-question-points" className="mb-1 block text-sm font-medium">Points</label>
            <input
              id="wd-question-points"
              type="number"
              className="w-full rounded border border-neutral-300 px-2 py-1"
              value={draft.points}
              onChange={(e) => updateDraft("points", parseInt(e.target.value) || 0)}
            />
          </div>
          <div>
            <label htmlFor="wd-question-type" className="mb-1 block text-sm font-medium">Type</label>
            <select
              id="wd-question-type"
              className="w-full rounded border border-neutral-300 px-2 py-1"
              value={draft.type}
              onChange={(e) => updateDraft("type", e.target.value)}
            >
              <option value="MULTIPLE_CHOICE">Multiple Choice</option>
              <option value="TRUE_FALSE">True/False</option>
              <option value="FILL_IN_BLANK">Fill in the Blank</option>
            </select>
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="wd-question-body" className="mb-1 block text-sm font-medium">Question</label>
          <RichTextEditor
            id="wd-question-body"
            value={draft.question}
            onChange={(value) => updateDraft("question", value)}
          />
        </div>

        {draft.type === "MULTIPLE_CHOICE" && (
          <div id="wd-mc-choices" className="mb-3">
            <p className="mb-1 text-sm font-medium">Choices (select the correct one)</p>
            {draft.choices?.map((choice, i) => (
              <div key={choice._id} className="mb-2 flex items-center gap-2">
                <input
                  type="radio"
                  name="wd-mc-correct"
                  checked={choice.correct}
                  onChange={() => setCorrectChoice(choice._id)}
                />
                <input
                  className="flex-1 rounded border border-neutral-300 px-2 py-1"
                  value={choice.text}
                  placeholder={`Choice ${i + 1}`}
                  onChange={(e) => updateChoice(choice._id, e.target.value)}
                />
                <button
                  type="button"
                  className="text-red-600"
                  onClick={() => removeChoice(choice._id)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              id="wd-mc-add-choice"
              className="rounded border border-neutral-300 px-2 py-1 text-sm"
              onClick={addChoice}
            >
              + Add Choice
            </button>
          </div>
        )}

        {draft.type === "TRUE_FALSE" && (
          <div id="wd-tf-answer" className="mb-3">
            <p className="mb-1 text-sm font-medium">Correct Answer</p>
            <label className="mr-4 inline-flex items-center gap-1">
              <input
                type="radio"
                name="wd-tf-value"
                checked={draft.trueFalseAnswer === true}
                onChange={() => updateDraft("trueFalseAnswer", true)}
              />
              True
            </label>
            <label className="inline-flex items-center gap-1">
              <input
                type="radio"
                name="wd-tf-value"
                checked={draft.trueFalseAnswer === false}
                onChange={() => updateDraft("trueFalseAnswer", false)}
              />
              False
            </label>
          </div>
        )}

        {draft.type === "FILL_IN_BLANK" && (
          <div id="wd-fib-answers" className="mb-3">
            <p className="mb-1 text-sm font-medium">Possible Correct Answers (case insensitive)</p>
            {draft.possibleAnswers?.map((answer, i) => (
              <div key={i} className="mb-2 flex items-center gap-2">
                <input
                  className="flex-1 rounded border border-neutral-300 px-2 py-1"
                  value={answer}
                  onChange={(e) => updatePossibleAnswer(i, e.target.value)}
                />
                <button
                  type="button"
                  className="text-red-600"
                  onClick={() => removePossibleAnswer(i)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              id="wd-fib-add-answer"
              className="rounded border border-neutral-300 px-2 py-1 text-sm"
              onClick={addPossibleAnswer}
            >
              + Add Answer
            </button>
          </div>
        )}

        <div className="flex gap-2">
          <button type="button" id="wd-question-cancel" onClick={onCancel} className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm">
            Cancel
          </button>
          <button type="button" id="wd-question-save" onClick={onSaveQuestion} className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white">
            Save / Update Question
          </button>
        </div>
      </div>
    );
  };

  const displayedQuestions = isNew && draft ? [...quiz.questions, draft] : quiz.questions;

  return (
    <div id="wd-quiz-editor-questions">
      <p className="mb-2 text-sm font-medium">Total Points: {totalPoints}</p>

      {displayedQuestions.length === 0 && (
        <p id="wd-questions-empty" className="text-neutral-600">No questions yet.</p>
      )}

      <ul id="wd-questions-list" className="m-0 mb-3 list-none p-0">
        {displayedQuestions.map((question) =>
          editingId === question._id ? (
            <li key={question._id}>{renderEditor()}</li>
          ) : (
            <li
              key={question._id}
              className="mb-2 rounded border border-neutral-300 bg-white p-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-semibold">{question.title}</span>{" "}
                  <span className="text-sm text-neutral-500">
                    ({question.type.replace(/_/g, " ")}, {question.points} pts)
                  </span>
                  <div
                    className="m-0 text-sm text-neutral-700"
                    dangerouslySetInnerHTML={{ __html: question.question }}
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded border border-neutral-300 px-2 py-1 text-sm"
                    onClick={() => onEdit(question)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="rounded border border-red-300 px-2 py-1 text-sm text-red-600"
                    onClick={() => onDelete(question._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ),
        )}
      </ul>

      <button
        type="button"
        id="wd-new-question-btn"
        className="rounded bg-red-600 px-4 py-1.5 text-sm font-medium text-white"
        onClick={onAddQuestion}
      >
        + New Question
      </button>
    </div>
  );
}