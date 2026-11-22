"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const API = `${HTTP_SERVER}/lab5/todos`;

export default function WorkingWithRemoteArrays() {
  const [todo, setTodo] = useState({
    id: "1",
    title: "Task 1",
    completed: "false",
    description: "sample description",
  });

  return (
    <div id="wd-working-with-remote-arrays">
      <h3>Working with Arrays</h3>

      <h4>Retrieving Arrays</h4>
      <a id="wd-retrieve-todos" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white" href={API}>
        Get Todos
      </a>

      <h4>Retrieving an Item from an Array by ID</h4>
      <input
        id="wd-todo-id"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={todo.id}
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <a
        id="wd-retrieve-todo-by-id"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${API}/${todo.id}`}
      >
        Get Todo by ID
      </a>

      <h4>Filtering Array Items</h4>
      <a
        id="wd-retrieve-completed-todos"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${API}?completed=true`}
      >
        Get Completed Todos
      </a>

      <h4>Creating new Items in an Array</h4>
      <a id="wd-create-todo" className="rounded bg-green-600 px-3 py-1.5 text-sm text-white" href={`${API}/create`}>
        Create Todo
      </a>

      <h4>Removing from an Array</h4>
      <a
        id="wd-remove-todo"
        className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
        href={`${API}/${todo.id}/delete`}
      >
        Remove Todo with ID = {todo.id}
      </a>

      <h4>Updating an Item in an Array</h4>
      <input
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={todo.title}
        onChange={(e) => setTodo({ ...todo, title: e.target.value })}
      />
      <a
        href={`${API}/${todo.id}/title/${todo.title}`}
        id="wd-update-todo-title"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Update Todo
      </a>
      <br />
      <label className="inline-flex items-center gap-2">
        <input
          id="wd-todo-completed"
          type="checkbox"
          checked={todo.completed === "true"}
          onChange={(e) =>
            setTodo({ ...todo, completed: e.target.checked ? "true" : "false" })
          }
        />
      </label>
      <a
        href={`${API}/${todo.id}/completed/${todo.completed}`}
        id="wd-complete-todo"
        className="ms-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Complete Todo ID = {todo.id}
      </a>
      <br />
      <input
        id="wd-todo-description"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={todo.description}
        onChange={(e) => setTodo({ ...todo, description: e.target.value })}
      />
      <a
        href={`${API}/${todo.id}/description/${todo.description}`}
        id="wd-describe-todo"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Describe Todo ID = {todo.id}
      </a>
    </div>
  );
}