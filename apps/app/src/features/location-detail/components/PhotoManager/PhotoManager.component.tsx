import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { ImagePickerAsset } from 'expo-image-picker';
import { resolveImageUrl } from '@/shared/api/locations.api';
import { ImagePickButton } from '@/shared/components/ImagePickButton/ImagePickButton.component';
import { ImageUrlField } from '@/shared/components/ImageUrlField/ImageUrlField.component';
import { styles } from './PhotoManager.styles';

interface PhotoManagerProps {
  images: string[];
  uploading: boolean;
  /** Upload picked files. */
  onUpload: (assets: ImagePickerAsset[]) => void;
  /** Add a web image by URL. */
  onAddUrl: (url: string) => void;
  onRemove: (image: string) => void;
}

/**
 * Thumbnails, each with a remove button, plus two ways to add photos:
 * paste an image URL, or upload files. The page does the saving.
 */
export function PhotoManager({ images, uploading, onUpload, onAddUrl, onRemove }: PhotoManagerProps) {
  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {images.map((image) => (
          <View key={image}>
            <Image source={{ uri: resolveImageUrl(image) }} style={styles.thumb} contentFit="cover" />
            <Pressable
              onPress={() => onRemove(image)}
              style={styles.remove}
              accessibilityRole="button"
              accessibilityLabel="Remove photo"
            >
              <Text style={styles.removeText}>✕</Text>
            </Pressable>
          </View>
        ))}
      </View>
      <View style={styles.addPanel}>
        <ImageUrlField onAdd={onAddUrl} />
        <View style={styles.uploadRow}>
          <Text style={styles.or}>or</Text>
          <ImagePickButton label="Upload files" onPicked={onUpload} loading={uploading} />
        </View>
      </View>
    </View>
  );
}
