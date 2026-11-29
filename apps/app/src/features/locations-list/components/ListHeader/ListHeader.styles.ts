import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.lg },
  titleBlock: { flexShrink: 1 },
  title: { fontFamily: fonts.heading, fontSize: 34, fontWeight: '700', color: colors.cream },
  titleCompact: { fontSize: 26 },
  subtitle: { color: colors.sage, fontSize: 15, marginTop: spacing.xs },
  actions: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
