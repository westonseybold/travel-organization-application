import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { fieldStyles } from '@/shared/components/TextField/TextField.styles';
import { styles } from './FilterRow.styles';

/** One labelled row of filter chips inside FilterBar. */
export function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.row}>
      <Text style={[fieldStyles.label, styles.label]}>{label}</Text>
      <View style={styles.chips}>{children}</View>
    </View>
  );
}
