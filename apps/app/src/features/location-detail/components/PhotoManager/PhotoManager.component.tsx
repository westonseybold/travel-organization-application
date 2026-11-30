import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { ImagePickerAsset } from 'expo-image-picker';
import type { FocusPoint } from '@travel/shared';
import { resolveImageUrl } from '@/shared/api/locations.api';
import { ImagePickButton } from '@/shared/components/ImagePickButton/ImagePickButton.component';
import { ImageUrlField } from '@/shared/components/ImageUrlField/ImageUrlField.component';
import { focusPosition } from '@/shared/utils/focusPosition.util';
import { styles } from './PhotoManager.styles';

interface PhotoManagerProps {
  images: string[];
  imageFocus: Record<string, FocusPoint>;
  uploading: boolean;
  /** Upload picked files. */
  onUpload: (assets: ImagePickerAsset[]) => void;
  /** Add a web image by URL. */
  onAddUrl: (url: string) => void;
  onRemove: (image: string) => void;
  /** Open the focus editor for this photo. */
  onAdjust: (image: string) => void;
}

/**
 * Thumbnails (tap one to adjust how it's cropped; ✕ removes it), plus two ways to add photos:
 * paste an image URL, or upload files. The page does the saving.
 */
export function PhotoManager({ images, imageFocus, uploading, onUpload, onAddUrl, onRemove, onAdjust }: PhotoManagerProps) {
  return (
    <View style={styles.container}>
      {images.length > 0 && <Text style={styles.hint}>Tap a photo to adjust how it’s cropped in the frames.</Text>}
      <View style={styles.grid}>
        {images.map((image, i) => (
          <View key={image}>
            <Pressable onPress={() => onAdjust(image)} accessibilityRole="button" accessibilityLabel={`Adjust photo ${i + 1}`}>
              <Image
                source={{ uri: resolveImageUrl(image) }}
                style={styles.thumb}
                contentFit="cover"
                contentPosition={focusPosition(imageFocus[image])}
              />
              <View style={styles.adjustBadge} pointerEvents="none">
                <Text style={styles.adjustText}>Adjust</Text>
              </View>
            </Pressable>
            <Pressable
              onPress={() => onRemove(image)}
              style={styles.remove}
              accessibilityRole="button"
              accessibilityLabel={`Remove photo ${i + 1}`}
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
