import { createContext, useContext } from 'react';
import type { SessionUser } from '@travel/shared';

export interface SessionValue {
  user: SessionUser;
  signOut: () => Promise<void>;
}

/** Provided by SessionGate (features/auth) once someone is signed in. */
export const SessionContext = createContext<SessionValue | null>(null);

/** The signed-in user and a sign-out action. Only usable inside SessionGate, i.e. on any page of the app. */
export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error('useSession must be used inside <SessionGate>');
  return value;
}
