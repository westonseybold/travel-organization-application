import { StyleSheet } from 'react-native';
import { colors, maxContentWidth, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  pageContent: { padding: spacing.xl, alignItems: 'center' },
  inner: { width: '100%', maxWidth: maxContentWidth, gap: spacing.xl },
  loader: { marginTop: spacing.xxl },
  resultCount: { color: colors.sage, fontSize: 13 },
  empty: { color: colors.sage, textAlign: 'center', marginTop: spacing.xl },
});
