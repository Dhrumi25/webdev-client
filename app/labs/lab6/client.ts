import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export const fetchConnectionStatus = async () => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/connection`);
  return response.data;
};

const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export const fetchAllTodos = async () => {
  const response = await axios.get(TODOS_API);
  return response.data;
};

export const fetchCompletedTodos = async () => {
  const response = await axios.get(`${TODOS_API}?completed=true`);
  return response.data;
};

export const createTodo = async (todo: { title: string; completed: boolean }) => {
  const response = await axios.post(TODOS_API, todo);
  return response.data;
};

export const updateTodo = async (todo: { _id: string; completed?: boolean }) => {
  const response = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return response.data;
};

export const deleteTodo = async (todoId: string) => {
  const response = await axios.delete(`${TODOS_API}/${todoId}`);
  return response.data;
};