import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../theme/theme';

export const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.creamDark,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    // Never shrinks: when space is tight, the VisitedBadge next to it truncates instead.
    flexShrink: 0,
  },
  text: { color: colors.ink, fontSize: 12, fontWeight: '600' },
});
