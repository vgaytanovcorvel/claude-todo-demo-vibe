import client from './client';
import type { TodoItemDto, CreateTodoRequest, UpdateTodoRequest } from '../types';

export async function getTodos(): Promise<TodoItemDto[]> {
  const response = await client.get<TodoItemDto[]>('/api/todos');
  return response.data;
}

export async function getTodoById(id: string): Promise<TodoItemDto> {
  const response = await client.get<TodoItemDto>(`/api/todos/${id}`);
  return response.data;
}

export async function createTodo(data: CreateTodoRequest): Promise<TodoItemDto> {
  const response = await client.post<TodoItemDto>('/api/todos', data);
  return response.data;
}

export async function updateTodo(id: string, data: UpdateTodoRequest): Promise<TodoItemDto> {
  const response = await client.put<TodoItemDto>(`/api/todos/${id}`, data);
  return response.data;
}

export async function deleteTodo(id: string): Promise<void> {
  await client.delete(`/api/todos/${id}`);
}
