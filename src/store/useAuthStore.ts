import { create } from 'zustand';

export type AppRole = 'admin' | 'user';

type StoredAuth = {
  username: string;
  role: AppRole;
};

const AUTH_STORAGE_KEY = 'weiai.auth';

const readStoredAuth = (): StoredAuth | null => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredAuth>;
    const role: AppRole | null = parsed.role === 'user' ? 'user' : parsed.role === 'admin' ? 'admin' : null;
    if (!parsed.username || !role) return null;
    return { username: parsed.username, role };
  } catch {
    return null;
  }
};

type AuthStore = {
  role: AppRole;
  username: string;
  isAuthenticated: boolean;
  login: (username: string, role: AppRole) => void;
  logout: () => void;
};

const storedAuth = readStoredAuth();

export const useAuthStore = create<AuthStore>((set) => ({
  role: storedAuth?.role ?? 'admin',
  username: storedAuth?.username ?? '',
  isAuthenticated: Boolean(storedAuth),
  login: (username, role) => {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ username, role }));
    set({ username, role, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    set({ username: '', role: 'admin', isAuthenticated: false });
  }
}));
