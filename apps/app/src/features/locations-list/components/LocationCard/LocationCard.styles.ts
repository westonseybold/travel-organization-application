import { StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cream,
    borderRadius: radius.lg,
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
  },
  cardActive: { transform: [{ translateY: -3 }], boxShadow: '0 8px 20px rgba(0, 0, 0, 0.4)' },
  body: { padding: spacing.lg, gap: spacing.xs },
  name: { fontFamily: fonts.heading, fontSize: 19, fontWeight: '700', color: colors.ink },
  place: { fontSize: 13, color: colors.inkMuted },
  // Single line: the visited badge truncates with "…" rather than pushing the season badge onto a new line.
  badges: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
});
