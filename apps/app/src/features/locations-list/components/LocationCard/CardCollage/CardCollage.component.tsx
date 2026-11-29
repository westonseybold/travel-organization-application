import { View, type ImageStyle, type StyleProp } from 'react-native';
import { Image } from 'expo-image';
import { resolveImageUrl } from '@/shared/api/locations.api';
import { styles } from './CardCollage.styles';

/** One large image on the left, two stacked on the right. Blank tiles fill in when there are fewer than 3. */
export function CardCollage({ images }: { images: string[] }) {
  const [main, second, third] = images;
  return (
    <View style={styles.collage}>
      <Tile image={main} style={styles.main} />
      <View style={styles.side}>
        <Tile image={second} style={styles.sideTile} />
        <Tile image={third} style={styles.sideTile} />
      </View>
    </View>
  );
}

function Tile({ image, style }: { image?: string; style: StyleProp<ImageStyle> }) {
  if (!image) return <View style={[style, styles.placeholder]} />;
  return <Image source={{ uri: resolveImageUrl(image) }} style={style} contentFit="cover" />;
}
