import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SessionGate } from '@/features/auth/SessionGate/SessionGate.component';
import { AppProviders } from '@/shared/components/AppProviders/AppProviders.component';
import { colors, fonts } from '@/shared/theme/theme';

/**
 * Root navigator, wrapped in app-wide providers (Mantine on web) and the SessionGate, which
 * shows the login page until someone is signed in.
 * Routes stay thin: each one just renders a page from src/features.
 */
export default function RootLayout() {
  return (
    <AppProviders>
      <StatusBar style="light" />
      <SessionGate>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.forest },
            headerTintColor: colors.cream,
            headerTitleStyle: { fontFamily: fonts.heading, fontWeight: '700' },
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Travel Plans', headerShown: false }} />
          <Stack.Screen name="location/new" options={{ title: 'Add location' }} />
          <Stack.Screen name="location/[id]" options={{ title: '' }} />
        </Stack>
      </SessionGate>
    </AppProviders>
  );
}
