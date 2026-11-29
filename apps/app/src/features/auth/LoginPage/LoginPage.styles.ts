import { StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background, padding: spacing.xl },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.forest,
    borderRadius: radius.lg,
    padding: spacing.xxl,
    gap: spacing.lg,
  },
  title: { fontFamily: fonts.heading, fontSize: 32, fontWeight: '700', color: colors.cream, textAlign: 'center' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rule: { flex: 1, height: 1, backgroundColor: colors.forestRaised },
  or: { color: colors.sage, fontSize: 13 },
  hint: { color: colors.sage, fontSize: 12, textAlign: 'center' },
});
