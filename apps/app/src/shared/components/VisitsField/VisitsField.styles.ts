import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../theme/theme';

export const styles = StyleSheet.create({
  container: { gap: spacing.md },
  // Date, notes and remove sit side by side, and wrap onto separate lines on narrow screens.
  visit: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: spacing.sm },
  date: { width: 200 },
  notes: { flexGrow: 1, flexBasis: 240 },
  notesInput: { minHeight: 42, textAlignVertical: 'top' },
  remove: {
    width: 40,
    height: 40,
    marginTop: 20, // lines up with the inputs, below their labels
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.sage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removePressed: { opacity: 0.7 },
  removeText: { color: colors.cream, fontSize: 14, fontWeight: '700' },
  addAction: { alignSelf: 'flex-start' },
});
