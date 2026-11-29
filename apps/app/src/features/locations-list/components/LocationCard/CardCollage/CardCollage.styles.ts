import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/theme';

export const styles = StyleSheet.create({
  collage: { flexDirection: 'row', height: 200, gap: 2, backgroundColor: colors.cream },
  main: { flex: 2 },
  side: { flex: 1, gap: 2 },
  sideTile: { flex: 1 },
  placeholder: { backgroundColor: colors.creamDark },
});
