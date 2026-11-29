import { View } from 'react-native';
import { Button } from '@/shared/components/Button/Button.component';
import { styles } from './FormActions.styles';

interface FormActionsProps {
  saving: boolean;
  onSave: () => void;
  onCancel: () => void;
}

/** Save / Cancel buttons at the bottom of the form. */
export function FormActions({ saving, onSave, onCancel }: FormActionsProps) {
  return (
    <View style={styles.row}>
      <Button label="Save location" onPress={onSave} loading={saving} />
      <Button label="Cancel" variant="secondary" onPress={onCancel} disabled={saving} />
    </View>
  );
}
