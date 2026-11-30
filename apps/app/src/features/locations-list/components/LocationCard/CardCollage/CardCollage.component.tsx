import { View, type ImageStyle, type StyleProp } from 'react-native';
import { Image } from 'expo-image';
import type { FocusPoint } from '@travel/shared';
import { resolveImageUrl } from '@/shared/api/locations.api';
import { focusPosition } from '@/shared/utils/focusPosition.util';
import { styles } from './CardCollage.styles';

interface CardCollageProps {
  images: string[];
  /** Per-image focus points: each tile keeps its photo's chosen spot in view when cropping. */
  imageFocus: Record<string, FocusPoint>;
}

/** One large image on the left, two stacked on the right. Blank tiles fill in when there are fewer than 3. */
export function CardCollage({ images, imageFocus }: CardCollageProps) {
  const [main, second, third] = images;
  return (
    <View style={styles.collage}>
      <Tile image={main} focus={main ? imageFocus[main] : undefined} style={styles.main} />
      <View style={styles.side}>
        <Tile image={second} focus={second ? imageFocus[second] : undefined} style={styles.sideTile} />
        <Tile image={third} focus={third ? imageFocus[third] : undefined} style={styles.sideTile} />
      </View>
    </View>
  );
}

function Tile({ image, focus, style }: { image?: string; focus?: FocusPoint; style: StyleProp<ImageStyle> }) {
  if (!image) return <View style={[style, styles.placeholder]} />;
  return (
    <Image source={{ uri: resolveImageUrl(image) }} style={style} contentFit="cover" contentPosition={focusPosition(focus)} />
  );
}
