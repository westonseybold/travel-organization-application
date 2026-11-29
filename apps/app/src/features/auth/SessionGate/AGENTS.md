# SessionGate

Wraps the app. Shows a spinner while checking the session, LoginPage when signed out, otherwise renders `children` inside `SessionContext.Provider`.

## Files

- SessionGate.component.tsx
- useSessionGate.hook.ts: `GET /api/auth/me` on mount; subscribes to `onUnauthorized` (any 401 → signed out); `signOut()` calls `POST /api/auth/logout`
- SessionGate.styles.ts
