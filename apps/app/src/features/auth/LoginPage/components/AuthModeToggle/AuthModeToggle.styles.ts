import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  track: { flexDirection: 'row', backgroundColor: colors.background, borderRadius: radius.md, padding: 3 },
  segment: { flex: 1, paddingVertical: spacing.sm, borderRadius: radius.sm, alignItems: 'center' },
  selected: { backgroundColor: colors.cream },
  label: { color: colors.sage, fontSize: 14, fontWeight: '600' },
  selectedLabel: { color: colors.ink },
});
