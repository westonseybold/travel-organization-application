import { View } from 'react-native';
import { Button } from '@/shared/components/Button/Button.component';
import { ErrorText } from '@/shared/components/ErrorText/ErrorText.component';
import { styles } from './DeleteLocationButton.styles';
import { useDeleteLocationButton } from './useDeleteLocationButton.hook';

/** Asks for confirmation, deletes the location (and its uploaded photos), then returns home. */
export function DeleteLocationButton({ id, name }: { id: string; name: string }) {
  const { deleteLocation, deleting, error } = useDeleteLocationButton(id, name);
  return (
    <View style={styles.container}>
      <Button label="Delete location" variant="danger" onPress={deleteLocation} loading={deleting} />
      <ErrorText error={error} />
    </View>
  );
}
