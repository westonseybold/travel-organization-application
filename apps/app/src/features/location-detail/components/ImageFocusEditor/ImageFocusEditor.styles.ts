import { StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing } from '@/shared/theme/theme';

const MARKER = 34;

export const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: colors.overlay, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  panel: {
    backgroundColor: colors.forest,
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.md,
    maxWidth: '100%',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
  },
  title: { fontFamily: fonts.heading, fontSize: 24, fontWeight: '700', color: colors.cream },
  hint: { color: colors.sage, fontSize: 14 },
  frame: {
    alignSelf: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    overflow: 'hidden',
    cursor: 'crosshair',
  },
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  marker: {
    position: 'absolute',
    width: MARKER,
    height: MARKER,
    marginLeft: -MARKER / 2,
    marginTop: -MARKER / 2,
    borderRadius: MARKER / 2,
    borderWidth: 3,
    borderColor: colors.cream,
    backgroundColor: 'rgba(31, 61, 43, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 0 2px rgba(0, 0, 0, 0.35)',
  },
  markerDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.cream },
  previews: { flexDirection: 'row', justifyContent: 'center', gap: spacing.lg },
  preview: { alignItems: 'center', gap: spacing.xs },
  // Shapes match the main card tile (about square) and the detail page hero (2:1).
  previewCard: { width: 96, height: 100, borderRadius: radius.sm },
  previewGallery: { width: 200, height: 100, borderRadius: radius.sm },
  previewLabel: { color: colors.sage, fontSize: 12 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: spacing.sm },
  actionsRight: { flexDirection: 'row', gap: spacing.sm },
});
