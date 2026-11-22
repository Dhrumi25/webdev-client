"use client";
import { useEffect, useState } from "react";
import { FaTrash, FaPlusCircle, FaPencilAlt } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import * as client from "./client";

type Todo = { id: number; title: string; completed: boolean; editing?: boolean };

export default function WorkingWithRemoteArraysAsync() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchTodos = async () => {
    setTodos(await client.fetchTodos());
  };

  const createNewTodo = async () => {
    setTodos(await client.createNewTodo());
  };

  const postNewTodo = async () => {
    const newTodo = await client.postNewTodo({
      title: "New Posted Todo",
      completed: false,
    });
    setTodos([...todos, newTodo]);
  };

  const removeTodo = async (todo: Todo) => {
    setTodos(await client.removeTodo(todo));
  };

  const deleteTodo = async (todo: Todo) => {
    try {
      await client.deleteTodo(todo);
      setTodos(todos.filter((t) => t.id !== todo.id));
      setErrorMessage(null);
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message ?? "Unknown error");
    }
  };

  const editTodo = (todo: Todo) => {
    setTodos(todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)));
  };

  const updateTodo = async (todo: Todo) => {
    try {
      await client.updateTodo(todo);
      setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
      setErrorMessage(null);
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message ?? "Unknown error");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div id="wd-working-with-remote-arrays-async">
      <h3>
        Working with Arrays Asynchronously{" "}
        <FaPlusCircle
          onClick={createNewTodo}
          id="wd-create-todo-async"
          className="inline cursor-pointer text-green-600"
        />{" "}
        <FaPlusCircle
          onClick={postNewTodo}
          id="wd-post-todo"
          className="inline cursor-pointer text-blue-600"
        />
      </h3>
      {errorMessage && (
        <p id="wd-todo-error-message" className="rounded bg-red-100 px-3 py-2 text-red-800">
          {errorMessage}
        </p>
      )}
      <ul className="m-0 max-w-md list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mb-1 flex items-center justify-between rounded border border-neutral-200 px-3 py-1"
          >
            {todo.editing ? (
              <input
                className="rounded border border-neutral-300 px-2 py-1"
                defaultValue={todo.title}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    updateTodo({ ...todo, title: (e.target as HTMLInputElement).value, editing: false });
                  }
                }}
              />
            ) : (
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })}
                />
                <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
              </label>
            )}
            <span className="flex items-center gap-2">
              <FaPencilAlt onClick={() => editTodo(todo)} className="cursor-pointer text-blue-600" />
              <FaTrash
                onClick={() => removeTodo(todo)}
                id="wd-remove-todo"
                className="cursor-pointer text-red-600"
              />
              <TiDelete
                onClick={() => deleteTodo(todo)}
                id="wd-delete-todo"
                className="cursor-pointer text-2xl text-red-600"
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}