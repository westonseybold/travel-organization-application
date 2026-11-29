import { useState } from 'react';
import type { AuthMode, Credentials } from '../../LoginPage.types';

const USERNAME_PATTERN = /^[a-z0-9._-]{3,30}$/i;

/** Field state plus the checks Firebase would otherwise reject with less helpful errors. */
export function useCredentialsForm(mode: AuthMode, onSubmit: (credentials: Credentials) => void) {
  const [fields, setFields] = useState({ username: '', password: '', inviteCode: '' });
  const [validationError, setValidationError] = useState<string | null>(null);

  return {
    fields,
    validationError,
    setField: (key: keyof typeof fields, value: string) => {
      setFields((f) => ({ ...f, [key]: value }));
      setValidationError(null);
    },
    submit: () => {
      const username = fields.username.trim();
      if (!USERNAME_PATTERN.test(username)) {
        setValidationError('Username: 3–30 letters, numbers, dots, dashes or underscores.');
        return;
      }
      if (fields.password.length < 6) {
        setValidationError('Password must be at least 6 characters.');
        return;
      }
      if (mode === 'createAccount' && !fields.inviteCode.trim()) {
        setValidationError('Enter the invite code.');
        return;
      }
      onSubmit({
        username,
        password: fields.password,
        inviteCode: mode === 'createAccount' ? fields.inviteCode.trim() : undefined,
      });
    },
  };
}
