import { Pressable, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { resolveImageUrl } from '@/shared/api/locations.api';
import { styles } from './ImageGallery.styles';
import { useImageGallery } from './useImageGallery.hook';

/** Large hero image with a thumbnail strip underneath to switch between images. */
export function ImageGallery({ images }: { images: string[] }) {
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
      <Image source={{ uri: resolveImageUrl(current) }} style={styles.hero} contentFit="cover" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.thumbStrip}>
        {images.map((image, i) => (
          <Pressable key={image} onPress={() => select(i)} accessibilityLabel={`Show photo ${i + 1}`}>
            <Image
              source={{ uri: resolveImageUrl(image) }}
              style={[styles.thumb, i === selectedIndex && styles.thumbSelected]}
              contentFit="cover"
            />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
