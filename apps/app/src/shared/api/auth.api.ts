import type { SessionRequest, SessionUser } from '@travel/shared';
import { jsonInit, request } from './http.api';

/** Typed client for /api/auth: our own session (an HttpOnly cookie) on top of Firebase sign-in. */
export const authApi = {
  /** The signed-in user. Rejects with ApiError 401 when there's no valid session. */
  me: () => request<SessionUser>('/api/auth/me'),
  /** Trades a Firebase ID token (plus the invite code, when creating an account) for a session cookie. */
  createSession: (idToken: string, inviteCode?: string) =>
    request<SessionUser>('/api/auth/session', jsonInit('POST', { idToken, inviteCode } satisfies SessionRequest)),
  logout: () => request<void>('/api/auth/logout', { method: 'POST' }),
};
