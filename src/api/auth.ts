import { api } from './client';
import type { User } from '@/types/user';

interface LoginResponse {
  user: User;
  token: string;
}

export const authApi = {
  login: (email: string, password: string) =>
    api.post<LoginResponse>('/auth/login', { email, password }),

  me: (token: string) =>
    api.get<User>('/auth/me', token),
};
