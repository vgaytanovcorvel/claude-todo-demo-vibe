import client from './client';
import type { LoginRequest, RegisterRequest, AuthResponse } from '../types';

export async function login(data: LoginRequest): Promise<AuthResponse> {
  const response = await client.post<AuthResponse>('/api/auth/login', data);
  return response.data;
}

export async function register(data: RegisterRequest): Promise<AuthResponse> {
  const response = await client.post<AuthResponse>('/api/auth/register', data);
  return response.data;
}
