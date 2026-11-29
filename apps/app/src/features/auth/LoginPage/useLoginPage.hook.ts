import { useState } from 'react';
import type { SessionUser } from '@travel/shared';
import { authApi } from '@/shared/api/auth.api';
import {
  createUsernameAccount,
  isFirebaseConfigured,
  signInWithGoogle as googleSignIn,
  signInWithUsername,
} from '@/shared/api/firebase.api';
import type { AuthMode, Credentials } from './LoginPage.types';

/**
 * Sign-in flows. Each one gets a Firebase ID token, then trades it with our API for a session cookie.
 * Creating an account also sends the invite code, which is what admits a new account to the app.
 */
export function useLoginPage(onSignedIn: (user: SessionUser) => void) {
  const [mode, setMode] = useState<AuthMode>('signIn');
  const [busy, setBusy] = useState<'credentials' | 'google' | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run(kind: 'credentials' | 'google', getToken: () => Promise<string | null>, inviteCode?: string) {
    setBusy(kind);
    setError(null);
    try {
      const idToken = await getToken();
      if (idToken) onSignedIn(await authApi.createSession(idToken, inviteCode));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  return {
    mode,
    setMode: (next: AuthMode) => {
      setMode(next);
      setError(null);
    },
    busy,
    error,
    configured: isFirebaseConfigured,
    submitCredentials: ({ username, password, inviteCode }: Credentials) =>
      mode === 'createAccount'
        ? run('credentials', () => createUsernameAccount(username, password), inviteCode)
        : run('credentials', () => signInWithUsername(username, password)),
    signInWithGoogle: () => run('google', googleSignIn),
  };
}
