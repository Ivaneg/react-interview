import { api } from "./client";
import { TodoList } from "../types/todoList";

export function getTodoLists(): Promise<TodoList[]> {
  return api<TodoList[]>('/todolists')
}

export function getTodoList(id: number): Promise<TodoList> {
  return api<TodoList>(`/todolists/${id}`);
}

export function createTodoList(name: string): Promise<TodoList> {
  return api<TodoList>("/todolists", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function updateTodoList(
  id: number,
  name: string,
): Promise<TodoList> {
  return api<TodoList>(`/todolists/${id}`, {
    method: "PUT",
    body: JSON.stringify({ name }),
  });
}

export function deleteTodoList(id: number): Promise<void> {
  return api<void>(`/todolists/${id}`, {
    method: "DELETE",
  });
}
