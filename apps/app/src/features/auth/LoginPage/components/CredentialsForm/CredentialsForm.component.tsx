import { View } from 'react-native';
import { Button } from '@/shared/components/Button/Button.component';
import { ErrorText } from '@/shared/components/ErrorText/ErrorText.component';
import { TextField } from '@/shared/components/TextField/TextField.component';
import type { AuthMode, Credentials } from '../../LoginPage.types';
import { styles } from './CredentialsForm.styles';
import { useCredentialsForm } from './useCredentialsForm.hook';

interface CredentialsFormProps {
  mode: AuthMode;
  busy: boolean;
  disabled: boolean;
  onSubmit: (credentials: Credentials) => void;
}

/** Username + password, plus an invite code when creating an account. Enter submits. */
export function CredentialsForm({ mode, busy, disabled, onSubmit }: CredentialsFormProps) {
  const { fields, setField, submit, validationError } = useCredentialsForm(mode, onSubmit);
  const creating = mode === 'createAccount';

  return (
    <View style={styles.form}>
      <TextField
        label="Username"
        value={fields.username}
        onChangeText={(v) => setField('username', v)}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        onSubmitEditing={submit}
      />
      <TextField
        label="Password"
        value={fields.password}
        onChangeText={(v) => setField('password', v)}
        secureTextEntry
        autoComplete={creating ? 'new-password' : 'current-password'}
        onSubmitEditing={submit}
        placeholder={creating ? 'At least 6 characters' : undefined}
      />
      {creating && (
        <TextField
          label="Invite code"
          value={fields.inviteCode}
          onChangeText={(v) => setField('inviteCode', v)}
          autoCapitalize="none"
          autoCorrect={false}
          onSubmitEditing={submit}
        />
      )}
      <ErrorText error={validationError} />
      <Button label={creating ? 'Create account' : 'Sign in'} onPress={submit} loading={busy} disabled={disabled} />
    </View>
  );
}
