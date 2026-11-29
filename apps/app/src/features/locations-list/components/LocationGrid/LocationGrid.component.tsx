import { View } from 'react-native';
import type { Location } from '@travel/shared';
import { LocationCard } from '../LocationCard/LocationCard.component';
import { styles } from './LocationGrid.styles';
import { useLocationGrid } from './useLocationGrid.hook';

/** Responsive grid of LocationCards: 1–4 columns depending on the space available. */
export function LocationGrid({ locations }: { locations: Location[] }) {
  const { onLayout, ready, cardWidth, gap } = useLocationGrid();

  return (
    <View style={[styles.grid, { gap }]} onLayout={onLayout}>
      {ready &&
        locations.map((location) => (
          <View key={location.id} style={{ width: cardWidth }}>
            <LocationCard location={location} />
          </View>
        ))}
    </View>
  );
}
