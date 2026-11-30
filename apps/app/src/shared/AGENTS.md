# apps/app/src/shared — used by 2+ features

Only code that **more than one feature** uses belongs here. If only one feature uses something, keep it in that feature. When a second feature needs it, move it here instead of copying it.

## api/
Every network call goes through these files.
- `http.api.ts`: `request()` (always sends the session cookie with `credentials: 'include'`), `jsonInit()`, `ApiError` (has `.status`), `onUnauthorized(listener)` (fires on any 401), and `API_URL`: `''` (same origin) in the production web build, `http://localhost:8787` in dev, overridable with `EXPO_PUBLIC_API_URL`.
- `locations.api.ts`: `list`, `get`, `create`, `update`, `remove`, `uploadImages`, plus `resolveImageUrl(image)`, which turns `/uploads/...` paths into full URLs. `uploadImages` sends `asset.file` on web and `{ uri, name, type }` on native.
- `auth.api.ts`: `me`, `createSession(idToken, inviteCode?)`, `logout`.
- `firebase.api.web.ts`: Firebase Auth (web). `signInWithUsername`, `createUsernameAccount` (usernames map to `<username>@users.<authDomain>`), and `signInWithGoogle` (popup; null if closed). Each returns a Firebase ID token and then signs out of Firebase, because our cookie takes over. It also turns Firebase error codes into readable messages. `isFirebaseConfigured` checks the `EXPO_PUBLIC_FIREBASE_*` env vars (see `apps/app/.env.example`).
- `firebase.api.ts`: native placeholder with the same exports. Sign-in on iOS needs Firebase's React Native setup later.

## hooks/
- `useSession.hook.ts`: `SessionContext` (provided by `features/auth/SessionGate`) and `useSession()` → `{ user, signOut }`. Used by ProfileMenu; available on every page.

## theme/
- `theme.ts`: `colors` (forest greens, cream, sage, ink), `spacing`, `radius`, `fonts.heading` (Georgia serif), `maxContentWidth`. Every color and spacing value in the app comes from here.
- `mantineTheme.ts`: maps those tokens onto Mantine palettes (`forest` primary, greenish `dark` scheme) and styles input labels to match `fieldStyles.label`. Web only.

## utils/
Pure functions only, used by 2+ features. Name them `camelCase.util.ts`.
- `formatPlace.util.ts`: `"Town, Region, Country"`, skipping blanks (card + detail page).
- `confirm.util.ts`: cross-platform yes/no dialog (`window.confirm` on web, `Alert` on native).
- `focusPosition.util.ts`: a photo's FocusPoint → expo-image `contentPosition` (card collage + gallery/editor).

## components/
Each component has its own folder: `Name.component.tsx` plus `Name.styles.ts`, and where needed `useName.hook.ts` and `Name.types.ts`. See `components/AGENTS.md`.
