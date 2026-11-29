import { Text, TextInput, View, type TextInputProps } from 'react-native';
import { colors } from '../../theme/theme';
import { fieldStyles } from './TextField.styles';

interface TextFieldProps extends TextInputProps {
  label: string;
}

/** Labelled text input styled for the dark green background. */
export function TextField({ label, style, ...inputProps }: TextFieldProps) {
  return (
    <View style={fieldStyles.wrapper}>
      <Text style={fieldStyles.label}>{label}</Text>
      <TextInput placeholderTextColor={colors.sage} style={[fieldStyles.input, style]} {...inputProps} />
    </View>
  );
}
