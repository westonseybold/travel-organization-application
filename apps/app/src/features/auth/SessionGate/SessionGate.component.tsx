import type { ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SessionContext } from '@/shared/hooks/useSession.hook';
import { colors } from '@/shared/theme/theme';
import { LoginPage } from '../LoginPage/LoginPage.component';
import { styles } from './SessionGate.styles';
import { useSessionGate } from './useSessionGate.hook';

/**
 * Wraps the whole app. Shows the LoginPage until there's a valid session, then renders the app
 * with the signed-in user available through useSession().
 */
export function SessionGate({ children }: { children: ReactNode }) {
  const { session, checking, onSignedIn } = useSessionGate();

  if (checking) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.cream} />
      </View>
    );
  }
  if (!session) return <LoginPage onSignedIn={onSignedIn} />;
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}
