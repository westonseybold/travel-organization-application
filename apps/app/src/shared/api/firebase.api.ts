/**
 * Native (iOS/Android) placeholder for firebase.api.web.ts, with the same exports so callers don't care
 * which one Metro picks. Native sign-in needs Firebase's React Native setup (persistence + a native
 * Google sign-in flow) before the iOS app can log in.
 */
export const isFirebaseConfigured = false;

const notYet = () => Promise.reject(new Error('Sign-in isn’t set up for the iOS app yet. Use the web app for now.'));

export const signInWithGoogle = (): Promise<string | null> => notYet();
export const signInWithUsername = (_username: string, _password: string): Promise<string> => notYet();
export const createUsernameAccount = (_username: string, _password: string): Promise<string> => notYet();
