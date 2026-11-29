import { View } from 'react-native';
import { Button } from '../Button/Button.component';
import { ErrorText } from '../ErrorText/ErrorText.component';
import { TextField } from '../TextField/TextField.component';
import { styles } from './ImageUrlField.styles';
import { useImageUrlField } from './useImageUrlField.hook';

interface ImageUrlFieldProps {
  /** Called with a validated http(s) URL; the field then clears itself. */
  onAdd: (url: string) => void;
}

/** "Paste an image URL" input plus an Add button. Press Enter or Add to submit. */
export function ImageUrlField({ onAdd }: ImageUrlFieldProps) {
  const { text, setText, error, submit } = useImageUrlField(onAdd);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.input}>
          <TextField
            label="Image URL"
            value={text}
            onChangeText={setText}
            onSubmitEditing={submit}
            placeholder="https://…/photo.jpg"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            returnKeyType="done"
          />
        </View>
        <Button label="Add URL" variant="secondary" onPress={submit} disabled={!text.trim()} />
      </View>
      <ErrorText error={error} />
    </View>
  );
}
