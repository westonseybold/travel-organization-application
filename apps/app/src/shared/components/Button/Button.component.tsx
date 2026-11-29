import { ActivityIndicator, Pressable, Text } from 'react-native';
import { colors } from '../../theme/theme';
import { styles } from './Button.styles';
import type { ButtonProps, ButtonVariant } from './Button.types';

const TEXT_COLOR: Record<ButtonVariant, string> = {
  primary: colors.ink,
  secondary: colors.cream,
  danger: colors.white,
};

/** App button. `primary` = cream on dark green, `secondary` = outlined, `danger` = destructive. */
export function Button({ label, onPress, variant = 'primary', loading, disabled, style }: ButtonProps) {
  const textColor = TEXT_COLOR[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        disabled ? styles.disabled : pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{label}</Text>
      )}
    </Pressable>
  );
}
