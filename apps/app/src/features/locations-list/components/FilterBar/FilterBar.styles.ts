import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/shared/theme/theme';

/** React Native styles for the native (chips) version. */
export const styles = StyleSheet.create({
  container: { gap: spacing.md },
  search: { fontSize: 16 },
  clear: { alignSelf: 'flex-end' },
});

/** Mantine `styles` overrides for the web version (plain CSS objects). */
export const mantineStyles = {
  multiSelect: {
    pill: { backgroundColor: colors.cream, color: colors.ink, fontWeight: 600 },
  },
};
