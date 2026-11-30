import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  thumb: { width: 120, height: 80, borderRadius: radius.sm },
  remove: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: { color: colors.cream, fontSize: 12, fontWeight: '700' },
  hint: { color: colors.sage, fontSize: 13 },
  adjustBadge: {
    position: 'absolute',
    left: 4,
    bottom: 4,
    backgroundColor: colors.overlay,
    borderRadius: radius.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  adjustText: { color: colors.cream, fontSize: 11, fontWeight: '700' },
  addPanel: { backgroundColor: colors.forest, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
  uploadRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  or: { color: colors.sage, fontSize: 13 },
});
