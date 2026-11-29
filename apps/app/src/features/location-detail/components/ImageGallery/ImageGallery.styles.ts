import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  hero: { width: '100%', aspectRatio: 2, borderRadius: radius.lg, backgroundColor: colors.forestRaised },
  empty: { alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: colors.sage },
  thumbStrip: { gap: spacing.sm },
  thumb: { width: 96, height: 64, borderRadius: radius.sm, opacity: 0.6 },
  thumbSelected: { opacity: 1, borderWidth: 2, borderColor: colors.cream },
});
