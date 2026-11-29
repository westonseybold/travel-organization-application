# LoginPage

Centered card on the dark green page: a **Sign in / Create account** switch, a username + password form
(plus **invite code** when creating an account), then "or" and **Continue with Google**.

## Files

- LoginPage.component.tsx: composes the pieces below
- useLoginPage.hook.ts: mode, busy state, errors. Each flow gets a Firebase ID token (`shared/api/firebase.api`), then calls `authApi.createSession(idToken, inviteCode?)` → `onSignedIn(user)`
- LoginPage.types.ts: `AuthMode`, `Credentials`
- LoginPage.styles.ts
- components/AuthModeToggle/: two-segment switch
- components/CredentialsForm/: fields + local checks (username 3–30 of `a-z 0-9 . _ -`, password ≥ 6, invite code required when creating). Keyed by mode so switching clears it.

## Notes

Props: `onSignedIn(user)` (from SessionGate). Buttons are disabled until the `EXPO_PUBLIC_FIREBASE_*` env vars are set.
"Create account" with an existing username + matching password reuses that Firebase account, so a retry after a wrong invite code works.
