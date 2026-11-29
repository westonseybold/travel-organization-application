import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  previews: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.sm },
  thumb: { width: 96, height: 64, borderRadius: radius.sm },
  remove: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: { color: colors.cream, fontSize: 11, fontWeight: '700' },
  addPanel: { backgroundColor: colors.forest, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
  uploadRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  or: { color: colors.sage, fontSize: 13 },
});
