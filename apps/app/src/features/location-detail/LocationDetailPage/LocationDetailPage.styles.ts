import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  center: { alignItems: 'center', justifyContent: 'center' },
  content: { padding: spacing.xl, alignItems: 'center' },
  inner: { width: '100%', maxWidth: 960, gap: spacing.xl },
});
