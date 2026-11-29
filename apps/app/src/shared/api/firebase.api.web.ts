import { getApps, initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type UserCredential,
} from 'firebase/auth';

/**
 * Firebase Auth (web). Firebase owns the accounts and passwords; we only use it to prove who the
 * user is: take the sign-in's ID token, hand it to our API (which sets its own session cookie),
 * then sign straight back out of Firebase.
 *
 * Username accounts: Firebase's password accounts are keyed by email, so a username is stored as
 * an internal address `<username>@users.<authDomain>`. No mail is ever sent to it.
 *
 * Config comes from EXPO_PUBLIC_FIREBASE_* in apps/app/.env (see .env.example). These values are
 * public by design; Firebase identifies the project with them, it doesn't treat them as secrets.
 */
const config = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Object.values(config).every(Boolean);

function auth() {
  return getAuth(getApps()[0] ?? initializeApp(config));
}

const usernameToEmail = (username: string) => `${username.trim().toLowerCase()}@users.${config.authDomain}`;

/** Firebase error codes → messages that make sense for username accounts. */
const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'Wrong username or password.',
  'auth/wrong-password': 'Wrong username or password.',
  'auth/user-not-found': 'Wrong username or password.',
  'auth/email-already-in-use': 'That username is taken.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Wait a minute and try again.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/operation-not-allowed': 'This sign-in method isn’t turned on in Firebase yet.',
  'auth/configuration-not-found': 'Sign-in isn’t set up yet: enable Authentication in the Firebase console.',
  'auth/unauthorized-domain': 'This site isn’t on Firebase’s authorized domains list yet.',
  'auth/network-request-failed': 'Network error. Check your connection.',
};

const codeOf = (err: unknown) => (err as { code?: string }).code ?? '';

function friendly(err: unknown): Error {
  return new Error(MESSAGES[codeOf(err)] ?? (err as Error).message);
}

/** Gets the ID token for our API, then signs out of Firebase (our session cookie takes over). */
async function toIdToken(credential: UserCredential): Promise<string> {
  const idToken = await credential.user.getIdToken();
  await signOut(auth());
  return idToken;
}

/** Opens the Google popup. Returns the ID token, or null if the popup was closed. */
export async function signInWithGoogle(): Promise<string | null> {
  try {
    return await toIdToken(await signInWithPopup(auth(), new GoogleAuthProvider()));
  } catch (err) {
    if (codeOf(err) === 'auth/popup-closed-by-user' || codeOf(err) === 'auth/cancelled-popup-request') return null;
    throw friendly(err);
  }
}

/** Signs in to an existing username account. Returns its ID token. */
export async function signInWithUsername(username: string, password: string): Promise<string> {
  try {
    return await toIdToken(await signInWithEmailAndPassword(auth(), usernameToEmail(username), password));
  } catch (err) {
    throw friendly(err);
  }
}

/**
 * Creates a username account in Firebase and returns its ID token. If the username already exists
 * and the password matches (e.g. an earlier attempt had a wrong invite code), that account is used.
 */
export async function createUsernameAccount(username: string, password: string): Promise<string> {
  try {
    return await toIdToken(await createUserWithEmailAndPassword(auth(), usernameToEmail(username), password));
  } catch (err) {
    if (codeOf(err) !== 'auth/email-already-in-use') throw friendly(err);
    try {
      return await toIdToken(await signInWithEmailAndPassword(auth(), usernameToEmail(username), password));
    } catch {
      throw friendly(err); // "That username is taken."
    }
  }
}
