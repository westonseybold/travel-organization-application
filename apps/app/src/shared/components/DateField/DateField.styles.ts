import type { CSSProperties } from 'react';
import { colors, radius } from '../../theme/theme';

/** CSS for the raw <input type="date"> on web, matching fieldStyles.input. */
export const webDateInputStyle: CSSProperties = {
  backgroundColor: colors.forestRaised,
  color: colors.cream,
  border: `1px solid ${colors.forestRaised}`,
  borderRadius: radius.sm,
  padding: '10px 12px',
  fontSize: 15,
  fontFamily: 'inherit',
  colorScheme: 'dark',
};
