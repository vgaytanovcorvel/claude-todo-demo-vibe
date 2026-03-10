import client from './client';
import type { ProfileDto, UpdateProfileRequest } from '../types';

export async function getProfile(): Promise<ProfileDto> {
  const response = await client.get<ProfileDto>('/api/profile');
  return response.data;
}

export async function updateProfile(data: UpdateProfileRequest): Promise<ProfileDto> {
  const response = await client.put<ProfileDto>('/api/profile', data);
  return response.data;
}
