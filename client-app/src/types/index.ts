export enum Priority {
  Low = 0,
  Medium = 1,
  High = 2,
  Critical = 3,
}

export interface TodoItemDto {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  dueDate: string | null;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoRequest {
  title: string;
  description?: string;
  dueDate?: string | null;
  priority?: Priority;
}

export interface UpdateTodoRequest {
  title: string;
  description?: string;
  isCompleted?: boolean;
  dueDate?: string | null;
  priority?: Priority;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface ProfileDto {
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
}
