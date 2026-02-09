import { api } from './client';
import type { Task, CreateTaskPayload, UpdateTaskPayload } from '@/types/task';

export const tasksApi = {
  list: (token: string | null) =>
    api.get<Task[]>('/tasks', token),

  get: (id: string, token: string | null) =>
    api.get<Task>(`/tasks/${id}`, token),

  create: (payload: CreateTaskPayload, token: string | null) =>
    api.post<Task>('/tasks', payload, token),

  update: (id: string, payload: UpdateTaskPayload, token: string | null) =>
    api.put<Task>(`/tasks/${id}`, payload, token),

  remove: (id: string, token: string | null) =>
    api.delete<{ ok: boolean }>(`/tasks/${id}`, token),
};
