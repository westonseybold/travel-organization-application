import { Text, View } from 'react-native';
import type { SessionUser } from '@travel/shared';
import { Button } from '@/shared/components/Button/Button.component';
import { ErrorText } from '@/shared/components/ErrorText/ErrorText.component';
import { AuthModeToggle } from './components/AuthModeToggle/AuthModeToggle.component';
import { CredentialsForm } from './components/CredentialsForm/CredentialsForm.component';
import { styles } from './LoginPage.styles';
import { useLoginPage } from './useLoginPage.hook';

/**
 * Full-screen sign-in card: username + password (sign in, or create an account with an invite code),
 * or Google. All accounts are Firebase Auth accounts.
 */
export function LoginPage({ onSignedIn }: { onSignedIn: (user: SessionUser) => void }) {
  const { mode, setMode, busy, error, configured, submitCredentials, signInWithGoogle } = useLoginPage(onSignedIn);

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Travel Plans</Text>
        <AuthModeToggle mode={mode} onChange={setMode} />
        <CredentialsForm key={mode} mode={mode} busy={busy === 'credentials'} disabled={!configured} onSubmit={submitCredentials} />
        <ErrorText error={error} />

        <View style={styles.divider}>
          <View style={styles.rule} />
          <Text style={styles.or}>or</Text>
          <View style={styles.rule} />
        </View>
        <Button
          label="Continue with Google"
          variant="secondary"
          onPress={signInWithGoogle}
          loading={busy === 'google'}
          disabled={!configured || busy !== null}
        />

        {!configured && (
          <Text style={styles.hint}>
            Sign-in isn&apos;t configured yet: add the EXPO_PUBLIC_FIREBASE_* values to apps/app/.env.
          </Text>
        )}
      </View>
    </View>
  );
}
