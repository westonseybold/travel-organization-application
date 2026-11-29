import { Text, View } from 'react-native';
import type { Location } from '@travel/shared';
import { SeasonBadge } from '@/shared/components/SeasonBadge/SeasonBadge.component';
import { formatPlace } from '@/shared/utils/formatPlace.util';
import { styles } from './LocationInfo.styles';

/** Name, place, ideal season and description. */
export function LocationInfo({ location }: { location: Location }) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{location.name}</Text>
      <Text style={styles.place}>{formatPlace(location)}</Text>
      <View style={styles.badgeRow}>
        <SeasonBadge season={location.idealSeason} />
      </View>
      {!!location.description && <Text style={styles.description}>{location.description}</Text>}
    </View>
  );
}
