# auth — sign-in

Everything a signed-out user sees, and the gate that decides when they see it.

## Pieces

- SessionGate/: wraps the whole app in `src/app/_layout.tsx`. Its hook asks `GET /api/auth/me` on start, shows LoginPage while signed out, and drops back to it on any 401 (via `onUnauthorized`). Once signed in, it provides `SessionContext` (`useSession()` → `{ user, signOut }`).
- LoginPage/: username + password sign-in / account creation (with invite code), or Google. Every flow gets a Firebase ID token and trades it for a session cookie (`authApi.createSession`).

## Notes

- Who may get in is decided by the API (invite code, `ALLOWED_EMAILS`, or already admitted), not here. A refused account sees the API's 403 message.
- Native (iOS): `firebase.api.ts` is a placeholder, so Google sign-in needs a native flow before the iOS app can log in.

Each folder follows the component conventions in `apps/app/AGENTS.md`.
