import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { ErrorText } from '@/shared/components/ErrorText/ErrorText.component';
import { colors } from '@/shared/theme/theme';
import { FilterBar } from '../components/FilterBar/FilterBar.component';
import { ListHeader } from '../components/ListHeader/ListHeader.component';
import { LocationGrid } from '../components/LocationGrid/LocationGrid.component';
import { styles } from './LocationsListPage.styles';
import { useLocationsListPage } from './useLocationsListPage.hook';

/** Home page. Composes the header, filters and card grid; all state lives in its hook. */
export function LocationsListPage() {
  const { locations, filtered, countries, visitedCount, filters, setFilters, error } = useLocationsListPage();

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
      <View style={styles.inner}>
        <ListHeader total={locations?.length ?? null} visitedCount={visitedCount} />
        <FilterBar filters={filters} onChange={setFilters} countries={countries} />
        <ErrorText error={error} />

        {!locations && !error && <ActivityIndicator color={colors.cream} style={styles.loader} />}

        {locations?.length === 0 && (
          <Text style={styles.empty}>No places yet. Tap “+ Add” to start your list.</Text>
        )}

        {!!locations?.length && (
          <>
            <Text style={styles.resultCount}>
              Showing {filtered.length} {filtered.length === 1 ? 'place' : 'places'}
            </Text>
            <LocationGrid locations={filtered} />
            {filtered.length === 0 && <Text style={styles.empty}>No places match these filters.</Text>}
          </>
        )}
      </View>
    </ScrollView>
  );
}
