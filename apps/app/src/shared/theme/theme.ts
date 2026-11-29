/** App-wide design tokens. Every color, spacing and radius in the UI should come from here. */

export const colors = {
  /** Page background: deep forest green. */
  background: '#173222',
  /** Header bar and primary buttons. */
  forest: '#1F3D2B',
  /** Slightly lighter green for raised surfaces on the dark background. */
  forestRaised: '#2A4E38',
  /** Muted sage for secondary text on dark backgrounds and borders. */
  sage: '#9DB59F',
  /** Cream: card surface and main text on dark backgrounds. */
  cream: '#F5F0E1',
  creamDark: '#E6DEC8',
  white: '#FFFFFF',
  /** Main text on cream surfaces. */
  ink: '#1B2E22',
  inkMuted: '#5C6B60',
  danger: '#B4533C',
  /** Error text that stays readable on the dark green background. */
  errorOnDark: '#F2A58F',
  overlay: 'rgba(15, 30, 20, 0.6)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
} as const;

export const fonts = {
  /** Serif for headings gives a field-guide feel. Falls back to the platform serif. */
  heading: 'Georgia',
} as const;

/** Widest the main content column grows on large screens. */
export const maxContentWidth = 1280;
