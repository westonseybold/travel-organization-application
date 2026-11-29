import { Text, View } from 'react-native';
import type { Location } from '@travel/shared';
import { SeasonBadge } from '@/shared/components/SeasonBadge/SeasonBadge.component';
import { formatPlace } from '@/shared/utils/formatPlace.util';
import { styles } from './LocationInfo.styles';

/** Name, place, ideal season, description, and who last edited it. */
export function LocationInfo({ location }: { location: Location }) {
  const editedOn = location.updatedAt
    ? new Date(location.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    : null;

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{location.name}</Text>
      <Text style={styles.place}>{formatPlace(location)}</Text>
      <View style={styles.badgeRow}>
        <SeasonBadge season={location.idealSeason} />
      </View>
      {!!location.description && <Text style={styles.description}>{location.description}</Text>}
      {location.updatedBy && (
        <Text style={styles.edited}>
          Last edited by {location.updatedBy}
          {editedOn ? ` · ${editedOn}` : ''}
        </Text>
      )}
    </View>
  );
}
