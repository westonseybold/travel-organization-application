import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme/theme';

const AVATAR = 40;

export const styles = StyleSheet.create({
  avatar: {
    width: AVATAR,
    height: AVATAR,
    borderRadius: AVATAR / 2,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.sage,
  },
  avatarPressed: { opacity: 0.85 },
  avatarText: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  avatarLarge: { width: 48, height: 48, borderRadius: 24 },
  avatarTextLarge: { fontSize: 20 },

  backdrop: { flex: 1 },
  menu: {
    position: 'absolute',
    width: 260,
    backgroundColor: colors.forestRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.forest,
    paddingVertical: spacing.sm,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
  },
  identity: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  identityText: { flex: 1, minWidth: 0 },
  signedInAs: { color: colors.sage, fontSize: 11, fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase' },
  name: { color: colors.cream, fontSize: 16, fontWeight: '700', marginTop: 2 },
  detail: { color: colors.sage, fontSize: 12, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.forest, marginVertical: spacing.xs },
  item: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, minHeight: 44, justifyContent: 'center' },
  itemActive: { backgroundColor: colors.forest },
  itemText: { color: colors.cream, fontSize: 15, fontWeight: '600' },
});
