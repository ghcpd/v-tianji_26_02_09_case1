import type { User } from '@/types/user';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

function getStoredUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

let token: string | null = getStoredToken();
let user: User | null = getStoredUser();

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

export const authStore = {
  getToken: () => token,
  getUser: () => user,

  setAuth(newUser: User, newToken: string) {
    user = newUser;
    token = newToken;
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    emit();
  },

  clearAuth() {
    user = null;
    token = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    emit();
  },

  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
