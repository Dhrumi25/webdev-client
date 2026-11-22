"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const [courseModule, setCourseModule] = useState({
    id: "M101",
    name: "Intro to Node.js",
    description: "Learn server-side JavaScript with Express",
    course: "CS5610",
  });

  return (
    <div id="wd-working-with-remote-objects">
      <h3>Working With Objects</h3>

      <h4>Retrieving Objects</h4>
      <a
        id="wd-retrieve-assignments"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={ASSIGNMENT_API_URL}
      >
        Get Assignment
      </a>

      <h4>Retrieving Properties</h4>
      <a
        id="wd-retrieve-assignment-title"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${ASSIGNMENT_API_URL}/title`}
      >
        Get Title
      </a>

      <h4>Modifying Properties</h4>
      <input
        id="wd-assignment-title"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={assignment.title}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <a
        id="wd-update-assignment-title"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
      >
        Update Title
      </a>
      <br />
      <input
        id="wd-assignment-score"
        type="number"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={assignment.score}
        onChange={(e) =>
          setAssignment({ ...assignment, score: parseInt(e.target.value) || 0 })
        }
      />
      <a
        id="wd-update-assignment-score"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
      >
        Update Score
      </a>
      <br />
      <label className="inline-flex items-center gap-2">
        <input
          id="wd-assignment-completed"
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) =>
            setAssignment({ ...assignment, completed: e.target.checked })
          }
        />
      </label>
      <a
        id="wd-update-assignment-completed"
        className="ms-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
      >
        Update Completed
      </a>

      <h4>Module (On Your Own)</h4>
      <a
        id="wd-retrieve-module"
        className="me-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={MODULE_API_URL}
      >
        Get Module
      </a>
      <a
        id="wd-retrieve-module-name"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${MODULE_API_URL}/name`}
      >
        Get Module Name
      </a>
      <br />
      <input
        id="wd-module-name"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={courseModule.name}
        onChange={(e) => setCourseModule({ ...courseModule, name: e.target.value })}
      />
      <a
        id="wd-update-module-name"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${MODULE_API_URL}/name/${courseModule.name}`}
      >
        Update Module Name
      </a>
      <br />
      <input
        id="wd-module-description"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={courseModule.description}
        onChange={(e) =>
          setCourseModule({ ...courseModule, description: e.target.value })
        }
      />
      <a
        id="wd-update-module-description"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${MODULE_API_URL}/description/${courseModule.description}`}
      >
        Update Module Description
      </a>
    </div>
  );
}