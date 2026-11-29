import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { ImagePickerAsset } from 'expo-image-picker';
import { ImagePickButton } from '@/shared/components/ImagePickButton/ImagePickButton.component';
import { ImageUrlField } from '@/shared/components/ImageUrlField/ImageUrlField.component';
import { fieldStyles } from '@/shared/components/TextField/TextField.styles';
import { styles } from './PhotoInputs.styles';

interface PhotoInputsProps {
  imageUrls: string[];
  onAddUrl: (url: string) => void;
  onRemoveUrl: (url: string) => void;
  picked: ImagePickerAsset[];
  onPicked: (assets: ImagePickerAsset[]) => void;
  onRemovePicked: (uri: string) => void;
}

/**
 * Photos for a new location: add web images by URL and/or pick files.
 * Everything is previewed here and saved when the form is submitted.
 */
export function PhotoInputs({ imageUrls, onAddUrl, onRemoveUrl, picked, onPicked, onRemovePicked }: PhotoInputsProps) {
  const previews = [
    ...imageUrls.map((url) => ({ key: url, uri: url, remove: () => onRemoveUrl(url) })),
    ...picked.map((asset) => ({ key: asset.uri, uri: asset.uri, remove: () => onRemovePicked(asset.uri) })),
  ];

  return (
    <View style={fieldStyles.wrapper}>
      <Text style={fieldStyles.label}>Photos</Text>
      {previews.length > 0 && (
        <View style={styles.previews}>
          {previews.map((p) => (
            <View key={p.key}>
              <Image source={{ uri: p.uri }} style={styles.thumb} contentFit="cover" />
              <Pressable onPress={p.remove} style={styles.remove} accessibilityRole="button" accessibilityLabel="Remove photo">
                <Text style={styles.removeText}>✕</Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}
      <View style={styles.addPanel}>
        <ImageUrlField onAdd={onAddUrl} />
        <View style={styles.uploadRow}>
          <Text style={styles.or}>or</Text>
          <ImagePickButton label="Choose files" onPicked={onPicked} />
        </View>
      </View>
    </View>
  );
}
