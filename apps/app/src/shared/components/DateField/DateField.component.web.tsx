import { Text, View } from 'react-native';
import { fieldStyles } from '../TextField/TextField.styles';
import { webDateInputStyle } from './DateField.styles';
import type { DateFieldProps } from './DateField.types';

/** Web version of DateField (Metro picks `.web.tsx` on web): the browser's native date picker. */
export function DateField({ label, value, onChange }: DateFieldProps) {
  return (
    <View style={fieldStyles.wrapper}>
      <Text style={fieldStyles.label}>{label}</Text>
      <input
        type="date"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value || null)}
        style={webDateInputStyle}
      />
    </View>
  );
}
