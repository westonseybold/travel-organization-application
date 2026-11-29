import { createTheme, InputWrapper, type MantineColorsTuple } from '@mantine/core';
import { colors } from './theme';

/**
 * Mantine theme (web only, used by AppProviders.component.web.tsx). Maps our forest green + cream tokens
 * onto Mantine's palettes so Mantine components match the React Native ones.
 */

/** Primary accent, light → dark. */
const forest: MantineColorsTuple = [
  '#EEF3EC',
  '#D8E4D5',
  '#B9CDB5',
  colors.sage,
  '#7C9C80',
  '#5E8264',
  '#456B4F',
  '#33573E',
  colors.forestRaised,
  colors.forest,
];

/**
 * Mantine's dark color scheme reads surfaces from `dark`: [0] text, [2] dimmed text,
 * [4] borders, [6] input background, [7] dropdown/body background.
 */
const dark: MantineColorsTuple = [
  colors.cream,
  colors.creamDark,
  '#C9D3C4',
  colors.sage,
  '#5E8264',
  '#456B4F',
  colors.forestRaised,
  colors.forest,
  colors.background,
  '#10261A',
];

export const mantineTheme = createTheme({
  primaryColor: 'forest',
  primaryShade: { light: 9, dark: 3 },
  colors: { forest, dark },
  // Same system font stack react-native-web uses, so Mantine text matches the rest of the app.
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  defaultRadius: 'sm',
  components: {
    InputWrapper: InputWrapper.extend({
      styles: {
        // Matches fieldStyles.label in TextField.styles.ts.
        label: {
          color: colors.sage,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 0.5,
          textTransform: 'uppercase',
          marginBottom: 4,
        },
      },
    }),
  },
});
