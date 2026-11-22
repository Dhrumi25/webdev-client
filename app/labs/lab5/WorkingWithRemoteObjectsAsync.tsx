"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState({
    id: 0,
    title: "",
    description: "",
    due: "",
    completed: false,
    score: 0,
  });

  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };

  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };

  useEffect(() => {
    fetchAssignment();
  }, []);

  return (
    <div id="wd-working-with-remote-objects-async">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input
        id="wd-async-assignment-title"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={assignment.title}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <label className="me-2 inline-flex items-center gap-1">
        <input type="checkbox" checked={assignment.completed} readOnly /> Completed
      </label>
      <button
        type="button"
        onClick={updateTitle}
        id="wd-async-update-title"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        Update Title
      </button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
    </div>
  );
}