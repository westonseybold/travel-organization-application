import { Text } from 'react-native';
import { styles } from './ErrorText.styles';

/** Inline error message for dark backgrounds. Renders nothing when there is no error. */
export function ErrorText({ error }: { error: string | null }) {
  if (!error) return null;
  return <Text style={styles.text}>{error}</Text>;
}
