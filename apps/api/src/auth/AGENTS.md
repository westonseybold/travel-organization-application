# apps/api/src/auth — sign-in and sessions

**Firebase Auth owns the accounts and passwords and proves who you are. This module decides whether you're allowed into the app and keeps you signed in.**

Two kinds of Firebase accounts:
- **Username + password**: Firebase password accounts are keyed by email, so the app stores a username as `<username>@users.<authDomain>` (no mail is sent to it). The username is that address's local part.
- **Google**: a normal Google account.

Flow:
1. The app signs in through Firebase (client SDK) and gets a Firebase **ID token**.
2. `POST /api/auth/session { idToken, inviteCode? }` → the service verifies the token against Google's public keys
   (issuer/audience = `FIREBASE_PROJECT_ID`, not expired), then admits the account if **any** of these hold:
   1. it was admitted before (has a row in D1 `users`)
   2. it's a Google account with a **verified** email on `ALLOWED_EMAILS`, or `ALLOWED_EMAILS` is `*` (any Google account)
   3. the request carries the correct **invite code** (`SIGNUP_CODE`). This is how new username accounts join.
   An admitted sign-in is recorded (`users`: created on first sign-in, `last_login_at` every time) and exchanged
   for our own **session token** (HS256 JWT, 30 days, signed with `SESSION_SECRET`).
3. The controller puts it in an **HttpOnly, SameSite=Lax cookie** named `session` (Secure on https).
   A cookie (rather than an Authorization header) is what lets `<img src="/uploads/…">` stay authenticated.
4. `requireUser` (auth.middleware.ts) checks that cookie on protected routes and sets `c.var.user`.

```
auth.routes.ts       POST /session, POST /logout, GET /me (requireUser)
auth.controller.ts   Sets/clears the cookie. Exports SESSION_COOKIE.
auth.middleware.ts   requireUser: 401 unless the cookie holds a valid session
auth.handler.ts      Validates { idToken, inviteCode? }; exposes getSessionUser for the middleware
auth.service.ts      Firebase token verification (hono/jwt verifyWithJwks), admission rules, session JWT sign/verify
auth.repository.ts   users table: isKnown(uid), upsert on sign-in (RETURNING id, email, name)
```

## Notes

- Anyone can create a *Firebase* account (that's client-side), but without the invite code it's never admitted here.
- Missing `SESSION_SECRET` or `FIREBASE_PROJECT_ID` → 500 naming it (fails closed). With no `SIGNUP_CODE`, new username accounts can't join.
- Managing accounts (reset a password, disable, delete) is done in the Firebase console → Authentication → Users.
  Disabling or deleting there blocks future sign-ins; an existing 30-day session cookie stays valid until it expires
  or the user signs out. To force everyone out, change `SESSION_SECRET`.
- Firebase requires passwords of 6+ characters. There's no "forgot password" email for username accounts.
