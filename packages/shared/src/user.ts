/** A signed-in user, as returned by GET /api/auth/me and POST /api/auth/session. */
export interface SessionUser {
  id: number;
  email: string;
  /** Username for username/password accounts; Google display name otherwise (may be empty). */
  name: string;
}

/** Body for POST /api/auth/session: a fresh Firebase ID token, plus the invite code when creating an account. */
export interface SessionRequest {
  idToken: string;
  inviteCode?: string;
}
