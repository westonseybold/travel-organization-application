import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../theme/theme';

export const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.sage,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  selected: { backgroundColor: colors.cream, borderColor: colors.cream },
  pressed: { opacity: 0.8 },
  text: { color: colors.cream, fontSize: 13, fontWeight: '500' },
  selectedText: { color: colors.ink, fontWeight: '700' },
});
