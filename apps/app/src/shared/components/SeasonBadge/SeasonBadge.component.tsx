import { Text, View } from 'react-native';
import type { Season } from '@travel/shared';
import { styles } from './SeasonBadge.styles';

const SEASON_ICONS: Record<Season, string> = {
  Spring: '🌱',
  Summer: '☀️',
  Fall: '🍂',
  Winter: '❄️',
};

/** Small pill showing a location's ideal travel season. */
export function SeasonBadge({ season }: { season: Season }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>
        {SEASON_ICONS[season]} {season}
      </Text>
    </View>
  );
}
