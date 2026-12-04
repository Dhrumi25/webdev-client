"use client";
import { useState } from "react";
import * as client from "./client";

type Todo = { _id: string; title: string; completed: boolean };

export default function Lab6Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Dhrumi's todo");

  const findAll = async () => {
    setTodos(await client.fetchAllTodos());
  };

  const findCompleted = async () => {
    setTodos(await client.fetchCompletedTodos());
  };

  const create = async () => {
    await client.createTodo({ title, completed: false });
    await findAll();
  };

  const toggleComplete = async (todo: Todo) => {
    await client.updateTodo({ _id: todo._id, completed: !todo.completed });
    await findAll();
  };

  const remove = async (todoId: string) => {
    await client.deleteTodo(todoId);
    await findAll();
  };

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <input
        id="wd-lab6-todo-title"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        type="button"
        id="wd-lab6-find-all"
        className="me-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={findAll}
      >
        Find all
      </button>
      <button
        type="button"
        id="wd-lab6-find-completed"
        className="me-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={findCompleted}
      >
        Find completed
      </button>
      <button
        type="button"
        id="wd-lab6-create-todo"
        className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
        onClick={create}
      >
        Create
      </button>
      <ul className="m-0 max-w-md list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="mb-1 flex items-center justify-between rounded border border-neutral-200 px-3 py-1"
          >
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo)}
              />
              <span className={todo.completed ? "line-through" : ""}>
                {todo.title}
              </span>
            </label>
            <button
              type="button"
              className="rounded bg-red-600 px-2 py-0.5 text-sm text-white"
              onClick={() => remove(todo._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}