import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.xl, alignItems: 'center' },
  inner: { width: '100%', maxWidth: 720, gap: spacing.lg },
  title: { fontFamily: fonts.heading, fontSize: 30, fontWeight: '700', color: colors.cream },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
});
