# AppProviders

Wraps the whole app (in `src/app/_layout.tsx`) with app-wide context providers.

## Files

- AppProviders.component.tsx: native (iOS/Android). No providers yet, so it just renders children.
- AppProviders.component.web.tsx: web. `MantineProvider` with `mantineTheme`, forced to dark, and imports `@mantine/core/styles.layer.css`. The *layered* CSS keeps Mantine's global styles from overriding react-native-web.

## Notes

**Mantine is web-only.** It renders DOM elements and can't run in the iOS app. Only import `@mantine/*` from `*.web.tsx` files (and `shared/theme/mantineTheme.ts`, which only web files import). Any screen that uses Mantine on web needs a React Native version for native.
