import { useCallback, useEffect, useMemo, useState } from 'react';
import type { SessionUser } from '@travel/shared';
import { authApi } from '@/shared/api/auth.api';
import { onUnauthorized } from '@/shared/api/http.api';
import type { SessionValue } from '@/shared/hooks/useSession.hook';

/**
 * Session state for the app:
 *  - on start, asks the API who's signed in (GET /api/auth/me, using the session cookie)
 *  - any 401 from any request (expired session) drops back to the login page
 *  - signOut clears the cookie on the server
 */
export function useSessionGate() {
  /** undefined = still checking; null = signed out. */
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);

  useEffect(() => {
    authApi
      .me()
      .then(setUser)
      .catch(() => setUser(null));
    return onUnauthorized(() => setUser(null));
  }, []);

  const signOut = useCallback(async () => {
    await authApi.logout().catch(() => undefined);
    setUser(null);
  }, []);

  const session = useMemo<SessionValue | null>(() => (user ? { user, signOut } : null), [user, signOut]);

  return { session, checking: user === undefined, onSignedIn: setUser };
}
