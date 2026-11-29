import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../theme/theme';

/**
 * Field styles shared by every input (TextField, DateField, the FilterBar search box)
 * so all inputs look the same.
 */
export const fieldStyles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  label: { color: colors.sage, fontSize: 12, fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase' },
  input: {
    backgroundColor: colors.forestRaised,
    color: colors.cream,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.forestRaised,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    fontSize: 15,
  },
});
