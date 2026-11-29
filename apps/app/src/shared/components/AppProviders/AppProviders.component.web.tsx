import type { ReactNode } from 'react';
import { MantineProvider } from '@mantine/core';
// The layered build keeps Mantine's global CSS low-priority so it doesn't override react-native-web styles.
import '@mantine/core/styles.layer.css';
import { mantineTheme } from '../../theme/mantineTheme';

/** Web-only providers: Mantine, always in its dark scheme (green surfaces, cream text). */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={mantineTheme} forceColorScheme="dark">
      {children}
    </MantineProvider>
  );
}
