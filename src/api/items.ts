import { api } from "./client";
import { Item } from "../types/item";

export function getItems(todoListId: number): Promise<Item[]> {
  return api<Item[]>(`/todolists/${todoListId}/items`)
}

export function getItem(todoListId: number, itemId: number): Promise<Item> {
  return api<Item>(`/todolists/${todoListId}/items/${itemId}`);
}

export function createItem(name: string, todoListId: number): Promise<Item> {
  return api<Item>(`/todolists/${todoListId}/items`, {
    method: "POST",
    body: JSON.stringify({ name, done: false }),
  });
}

export function updateItem(
  todoListId: number,
  itemId: number,
  name: string,
  done: boolean,
): Promise<Item> {
  return api<Item>(`/todolists/${todoListId}/items/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify({ name, done }),
  });
}

export function deleteItem(
  todoListId: number,
  itemId: number
): Promise<void> {
  return api<void>(`/todolists/${todoListId}/items/${itemId}`, {
    method: "DELETE",
  });
}

export function CompleteAllItems(todoListId: number): Promise<{ success: boolean; message: string }> {
  return api<{ success: boolean; message: string }>(`/todolists/${todoListId}/complete-all`, {
    method: "POST",
  });
}
