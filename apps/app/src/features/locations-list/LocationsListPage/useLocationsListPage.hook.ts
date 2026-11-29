import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import type { Location } from '@travel/shared';
import { locationsApi } from '@/shared/api/locations.api';
import { EMPTY_FILTERS, type Filters } from '../components/FilterBar/FilterBar.types';

/** Loads all locations and applies the active filters. Owned by LocationsListPage. */
export function useLocationsListPage() {
  const [locations, setLocations] = useState<Location[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);

  // Refetch every time the page regains focus so edits made on the detail page show up.
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      locationsApi
        .list()
        .then((data) => {
          if (cancelled) return;
          setLocations(data);
          setError(null);
        })
        .catch((e: Error) => !cancelled && setError(`Could not load locations: ${e.message}. Is the API running?`));
      return () => {
        cancelled = true;
      };
    }, []),
  );

  /** Countries present in the data, most common first. */
  const countries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const l of locations ?? []) if (l.country) counts.set(l.country, (counts.get(l.country) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([country]) => country);
  }, [locations]);

  const filtered = useMemo(() => {
    const search = filters.search.trim().toLowerCase();
    return (locations ?? []).filter((l) => {
      // Each multi-select list: empty = no filter; otherwise the location must match one of the picks.
      if (filters.statuses.length && !filters.statuses.includes(l.visited ? 'visited' : 'notVisited')) return false;
      if (filters.seasons.length && !filters.seasons.includes(l.idealSeason)) return false;
      if (filters.countries.length && !filters.countries.includes(l.country)) return false;
      if (search && ![l.name, l.town, l.region, l.country].some((f) => f.toLowerCase().includes(search))) return false;
      return true;
    });
  }, [locations, filters]);

  const visitedCount = useMemo(() => locations?.filter((l) => l.visited).length ?? 0, [locations]);

  return { locations, filtered, countries, visitedCount, filters, setFilters, error };
}
