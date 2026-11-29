import { Switch, Text, View } from 'react-native';
import { colors } from '../../theme/theme';
import { styles } from './ToggleRow.styles';

interface ToggleRowProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

/** A label with an on/off switch on the right, e.g. "I've taken this trip". */
export function ToggleRow({ label, value, onChange }: ToggleRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.forestRaised, true: colors.sage }}
        thumbColor={colors.cream}
        accessibilityLabel={label}
      />
    </View>
  );
}
