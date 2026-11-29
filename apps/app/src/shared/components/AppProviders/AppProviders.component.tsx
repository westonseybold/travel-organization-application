import type { ReactNode } from 'react';

/**
 * App-wide context providers. Native (iOS/Android) has none yet, so this passes children through.
 * The web version (AppProviders.component.web.tsx) adds Mantine.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
