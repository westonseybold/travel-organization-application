import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  name: { fontFamily: fonts.heading, fontSize: 36, fontWeight: '700', color: colors.cream },
  place: { color: colors.sage, fontSize: 17 },
  badgeRow: { flexDirection: 'row' },
  description: { color: colors.cream, fontSize: 16, lineHeight: 24, marginTop: spacing.sm },
  edited: { color: colors.sage, fontSize: 12, marginTop: spacing.xs },
});
