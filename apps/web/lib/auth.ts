import type { LoginInput, RegisterInput } from '@job-hunt-copilot/shared';
import { apiFetch, refreshAccessToken } from '@/lib/api';
import { useAuthStore, type AuthUser } from '@/stores/auth-store';

interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export async function login(input: LoginInput): Promise<void> {
  const { accessToken, user } = await apiFetch<LoginResponse>('/auth/login', {
    method: 'POST',
    body: input,
  });
  useAuthStore.getState().setSession(accessToken, user);
}

export async function register(input: RegisterInput): Promise<void> {
  await apiFetch('/auth/register', { method: 'POST', body: input });
  await login({ email: input.email, password: input.password });
}

export async function logout(): Promise<void> {
  try {
    await apiFetch('/auth/logout', { method: 'POST' });
  } finally {
    useAuthStore.getState().clearSession();
  }
}

export async function restoreSession(): Promise<void> {
  const refreshed = await refreshAccessToken();
  if (!refreshed) return;

  try {
    const { id, name, email } = await apiFetch<AuthUser>('/auth/me');
    const { accessToken, setSession } = useAuthStore.getState();
    if (accessToken) setSession(accessToken, { id, name, email });
  } catch {
    useAuthStore.getState().clearSession();
  }
}
