import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  section: { gap: spacing.md },
  title: { fontFamily: fonts.heading, fontSize: 22, fontWeight: '700', color: colors.cream },
});
