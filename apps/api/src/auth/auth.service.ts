import { sign, verify, verifyWithJwks } from 'hono/jwt';
import type { SessionUser } from '@travel/shared';
import { HttpError } from '../shared/http-error';
import type { AuthRepository } from './auth.repository';

/** Sessions last 30 days, then the user signs in again. */
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

/** Google's public keys for Firebase Auth ID tokens. */
const FIREBASE_JWKS_URI = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

export interface AuthConfig {
  /** Signs our own session cookie. */
  sessionSecret?: string;
  /** Firebase project the ID tokens must be issued for. */
  firebaseProjectId?: string;
  /**
   * Comma-separated emails whose (verified) Google accounts may sign in without an invite code.
   * `*` = any Google account with a verified email.
   */
  allowedEmails?: string;
  /** Invite code required to admit a new account. Unset = new accounts can't be admitted with a code. */
  signupCode?: string;
}

/** Constant-time string comparison, so the invite code can't be guessed by timing. */
function safeEqual(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

/**
 * Auth rules. Knows nothing about HTTP or cookies. Firebase owns the accounts and passwords;
 * this service decides who gets **into this app**:
 *  - The Firebase ID token must be genuine: signed by Google, issued for our project, not expired.
 *  - An account is admitted if ANY of these holds:
 *      1. it was admitted before (it has a row in D1 `users`)
 *      2. it's a Google account with a verified email on ALLOWED_EMAILS (or ALLOWED_EMAILS is `*`)
 *      3. the correct invite code (SIGNUP_CODE) came with this sign-in (how new username accounts join)
 *  - Admitted sign-ins are recorded (users.last_login_at) and exchanged for our own session token
 *    (HS256 JWT, 30 days) that lives in an HttpOnly cookie.
 */
export function createAuthService(repo: AuthRepository, config: AuthConfig) {
  const required = (value: string | undefined, name: string) => {
    if (!value) throw new HttpError(500, `${name} is not configured on the server`);
    return value;
  };

  const allowedEmails = () =>
    (config.allowedEmails ?? '')
      .split(',')
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);

  /** `*` in ALLOWED_EMAILS admits every Google account with a verified email. */
  const isAllowedGoogleEmail = (email: string) => {
    const list = allowedEmails();
    return list.includes('*') || list.includes(email);
  };

  return {
    async signIn(idToken: string, inviteCode?: string): Promise<{ user: SessionUser; token: string }> {
      const projectId = required(config.firebaseProjectId, 'FIREBASE_PROJECT_ID');
      let claims: Record<string, unknown>;
      try {
        claims = await verifyWithJwks(
          idToken,
          {
            jwks_uri: FIREBASE_JWKS_URI,
            allowedAlgorithms: ['RS256'],
            verification: { iss: `https://securetoken.google.com/${projectId}`, aud: projectId },
          },
          // Google rotates these keys rarely; let Cloudflare cache them.
          { cf: { cacheTtl: 3600, cacheEverything: true } } as RequestInit,
        );
      } catch {
        throw new HttpError(401, 'Sign-in could not be verified. Please try again.');
      }

      const firebaseUid = String(claims.sub);
      const email = typeof claims.email === 'string' ? claims.email.toLowerCase() : '';
      const provider = (claims.firebase as { sign_in_provider?: string } | undefined)?.sign_in_provider;
      // Username accounts use an internal address (<username>@users.<authDomain>): the username is its local part.
      const name = provider === 'password' ? email.split('@')[0] : typeof claims.name === 'string' ? claims.name : '';

      const admitted =
        (await repo.isKnown(firebaseUid)) ||
        (provider === 'google.com' && claims.email_verified === true && !!email && isAllowedGoogleEmail(email)) ||
        (!!inviteCode && !!config.signupCode && safeEqual(inviteCode, config.signupCode));

      if (!admitted) {
        throw new HttpError(
          403,
          provider === 'password'
            ? 'This account hasn’t been approved. Create it with a valid invite code.'
            : `${email || 'This account'} isn’t allowed to use this app.`,
        );
      }

      const user = await repo.recordSignIn({ firebaseUid, email, name });
      const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
      const token = await sign(
        { sub: String(user.id), email: user.email, name: user.name, exp },
        required(config.sessionSecret, 'SESSION_SECRET'),
        'HS256',
      );
      return { user, token };
    },

    /** Returns the session's user, or null if the token is missing, invalid or expired. */
    async verifySession(token: string | undefined): Promise<SessionUser | null> {
      if (!token) return null;
      try {
        const payload = await verify(token, required(config.sessionSecret, 'SESSION_SECRET'), 'HS256');
        return { id: Number(payload.sub), email: String(payload.email), name: String(payload.name ?? '') };
      } catch (err) {
        if (err instanceof HttpError) throw err;
        return null;
      }
    },
  };
}

export type AuthService = ReturnType<typeof createAuthService>;
