import { Pressable, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { FocusPoint } from '@travel/shared';
import { resolveImageUrl } from '@/shared/api/locations.api';
import { focusPosition } from '@/shared/utils/focusPosition.util';
import { styles } from './ImageGallery.styles';
import { useImageGallery } from './useImageGallery.hook';

interface ImageGalleryProps {
  images: string[];
  /** Per-image focus points: crops keep each photo's chosen spot in view. */
  imageFocus: Record<string, FocusPoint>;
}

/** Large hero image with a thumbnail strip underneath to switch between images. */
export function ImageGallery({ images, imageFocus }: ImageGalleryProps) {
  const { current, selectedIndex, select } = useImageGallery(images);

  if (!current) {
    return (
      <View style={[styles.hero, styles.empty]}>
        <Text style={styles.emptyText}>No photos yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: resolveImageUrl(current) }}
        style={styles.hero}
        contentFit="cover"
        contentPosition={focusPosition(imageFocus[current])}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.thumbStrip}>
        {images.map((image, i) => (
          <Pressable key={image} onPress={() => select(i)} accessibilityLabel={`Show photo ${i + 1}`}>
            <Image
              source={{ uri: resolveImageUrl(image) }}
              style={[styles.thumb, i === selectedIndex && styles.thumbSelected]}
              contentFit="cover"
              contentPosition={focusPosition(imageFocus[image])}
            />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
