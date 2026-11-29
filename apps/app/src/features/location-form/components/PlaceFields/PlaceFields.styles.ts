import { StyleSheet } from 'react-native';
import { spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  field: { flexGrow: 1, flexBasis: 180 },
});
