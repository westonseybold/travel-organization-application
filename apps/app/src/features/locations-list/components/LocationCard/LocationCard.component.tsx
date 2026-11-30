import { Pressable, Text, View } from 'react-native';
import type { Location } from '@travel/shared';
import { SeasonBadge } from '@/shared/components/SeasonBadge/SeasonBadge.component';
import { VisitedBadge } from '@/shared/components/VisitedBadge/VisitedBadge.component';
import { formatPlace } from '@/shared/utils/formatPlace.util';
import { CardCollage } from './CardCollage/CardCollage.component';
import { styles } from './LocationCard.styles';
import { useLocationCard } from './useLocationCard.hook';

/**
 * One location in the grid: a 3-image collage, the name, where it is, visited status and season.
 * Pressing anywhere on the card opens the detail page.
 */
export function LocationCard({ location }: { location: Location }) {
  const { hovered, open, onHoverIn, onHoverOut } = useLocationCard(location.id);

  return (
    <Pressable
      onPress={open}
      onHoverIn={onHoverIn}
      onHoverOut={onHoverOut}
      accessibilityRole="link"
      accessibilityLabel={`Open ${location.name}`}
      style={({ pressed }) => [styles.card, (hovered || pressed) && styles.cardActive]}
    >
      <CardCollage images={location.images} imageFocus={location.imageFocus} />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {location.name}
        </Text>
        <Text style={styles.place} numberOfLines={1}>
          {formatPlace(location)}
        </Text>
        <View style={styles.badges}>
          <VisitedBadge visited={location.visited} visits={location.visits} />
          <SeasonBadge season={location.idealSeason} />
        </View>
      </View>
    </Pressable>
  );
}
