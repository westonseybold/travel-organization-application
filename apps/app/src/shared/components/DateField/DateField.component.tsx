import { TextField } from '../TextField/TextField.component';
import type { DateFieldProps } from './DateField.types';

/**
 * Date input (YYYY-MM-DD). This native fallback is a plain text field. On web, Metro resolves
 * DateField.component.web.tsx instead, which uses the browser's date picker.
 * TODO(ios): replace with a native date picker.
 */
export function DateField({ label, value, onChange }: DateFieldProps) {
  return (
    <TextField
      label={label}
      value={value ?? ''}
      placeholder="YYYY-MM-DD"
      onChangeText={(text) => onChange(text || null)}
      maxLength={10}
    />
  );
}
