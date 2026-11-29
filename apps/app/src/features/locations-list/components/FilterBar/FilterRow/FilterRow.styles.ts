import { StyleSheet } from 'react-native';
import { spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  label: { width: 64, paddingTop: 8 },
  chips: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
