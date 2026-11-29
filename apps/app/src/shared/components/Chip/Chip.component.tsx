import { Pressable, Text } from 'react-native';
import { styles } from './Chip.styles';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

/** Toggleable pill used for filters and option pickers on the dark green background. */
export function Chip({ label, selected, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && styles.pressed]}
    >
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}
