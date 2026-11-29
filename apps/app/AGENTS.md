# apps/app — Expo (React Native) app

Expo SDK 58 + Expo Router, rendered on the **web** today via react-native-web, and built for **iPhone** later from the same code. Write React Native (`View`, `Text`, `Pressable`, `StyleSheet`) — never raw DOM elements, except in `*.web.tsx` platform files.

## Structure

```
src/
  app/                 Expo Router routes — thin wrappers that render a feature page  → src/app/AGENTS.md
  features/
    locations-list/    Home page: header, filters, card grid                         → its AGENTS.md
    location-detail/   Full page for one location: gallery, visited editor, photos   → its AGENTS.md
    location-form/     "Add location" page                                           → its AGENTS.md
  shared/              Used by 2+ features: api client, theme, components, utils     → src/shared/AGENTS.md
```

Inside a feature:

```
features/<feature>/
  <Feature>Page/                   The page component + its hook + styles
    <Feature>Page.component.tsx
    use<Feature>Page.hook.ts
    <Feature>Page.styles.ts
  components/
    <Child>/                       One folder per child component (same file pattern)
      <Child>.component.tsx
      use<Child>.hook.ts           only if it has state/logic
      <Child>.styles.ts
      <Child>.types.ts             only if types are exported
      <GrandChild>/                components used only by <Child> nest inside it
```

## Component conventions

- **A component owns its hook.** `useFoo.hook.ts` sits next to `Foo.component.tsx` and is only used by it. The `.component.tsx` file renders; logic, state, effects and API calls go in the hook.
- **Pages compose small components.** The page gets data/actions from its hook and passes them down as props.
- **Props are typed** with an interface in the component file, or in `Foo.types.ts` when another file needs them.
- **Named exports** for components and hooks. Route files under `src/app/` are the only default exports (Expo Router requires them).
- **Styles** live in `Foo.styles.ts` and use tokens from `@/shared/theme/theme`. No inline hex colors.
- **No barrel `index.ts` files.** Import the file directly: `@/shared/components/Button/Button.component`.
- **Utils**: pure helpers used by 2+ features go in `src/shared/utils/name.util.ts`. A one-off helper stays inside the component or hook that uses it.
- Import alias: `@/` → `src/`.

## Talking to the API

All network calls go through `src/shared/api/locations.api.ts`. Base URL is `EXPO_PUBLIC_API_URL` (default `http://localhost:4000`). On a phone, set it to your computer's LAN IP. Image strings that start with `/` are uploaded files; render them through `resolveImageUrl()`.

## Expo notes (Expo changes between SDKs — don't trust memory)

1. Check the `expo` version in `package.json`, then use the matching docs: `https://docs.expo.dev/versions/v58.0.0/`, plus https://docs.expo.dev/llms.txt.
2. **Always** add packages with `npx expo install <pkg>` (run inside `apps/app`) so versions match the SDK.
3. `ios/` and `android/` are generated (Continuous Native Generation). Never create or edit them; configure through `app.json` and config plugins.
4. Before calling work done: `npm run typecheck` from the repo root.
5. iOS later: `npx expo start` + Expo Go for quick testing, or EAS (`npx eas-cli@latest build`) for real builds.

## UI libraries

- **Mantine** (`@mantine/core`) is used for web-only richer controls (currently the filter dropdowns). It is a DOM library, so import it **only** in `*.web.tsx` files, and give those components a native `.tsx` version. The provider lives in `shared/components/AppProviders`, the theme in `shared/theme/mantineTheme.ts`.

## Things that are web-only today (revisit for iOS)

- FilterBar uses Mantine multi-selects on web; native uses chips.

- `DateField.component.web.tsx` uses the browser date picker; the native version is a plain text field.
- Card hover lift uses react-native-web's `hovered` press state (ignored on native).
