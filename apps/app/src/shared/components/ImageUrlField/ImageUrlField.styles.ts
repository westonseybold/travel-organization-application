import { StyleSheet } from 'react-native';
import { spacing } from '../../theme/theme';

export const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
  input: { flex: 1, maxWidth: 520 },
});
