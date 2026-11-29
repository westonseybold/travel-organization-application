import type { SessionUser } from '@travel/shared';
import { HttpError } from '../shared/http-error';
import type { AuthService } from './auth.service';

/** Use-case layer for auth: validates untrusted input, then calls the service. Knows nothing about Hono. */
export function createAuthHandler(service: AuthService) {
  return {
    signIn(body: unknown) {
      const raw = (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>;
      if (typeof raw.idToken !== 'string' || !raw.idToken) throw HttpError.badRequest('"idToken" is required');
      if (raw.inviteCode !== undefined && typeof raw.inviteCode !== 'string') {
        throw HttpError.badRequest('"inviteCode" must be a string');
      }
      return service.signIn(raw.idToken, (raw.inviteCode as string | undefined)?.trim() || undefined);
    },

    getSessionUser(token: string | undefined): Promise<SessionUser | null> {
      return service.verifySession(token);
    },
  };
}

export type AuthHandler = ReturnType<typeof createAuthHandler>;
