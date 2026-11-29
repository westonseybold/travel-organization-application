import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../theme/theme';

export const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderWidth: 1,
    // Shrinks (and its text truncates with "…") so sibling badges stay on the same line.
    flexShrink: 1,
    minWidth: 0,
  },
  visited: { backgroundColor: colors.forest, borderColor: colors.forest },
  notVisited: { backgroundColor: 'transparent', borderColor: colors.inkMuted },
  text: { fontSize: 12, fontWeight: '600' },
  visitedText: { color: colors.cream },
  notVisitedText: { color: colors.inkMuted },
});
