import { useMemo } from 'react';
import { SEASONS, type Season } from '@travel/shared';
import { EMPTY_FILTERS, type FilterOption, type Filters, type VisitedStatus } from './FilterBar.types';

const STATUS_OPTIONS: FilterOption<VisitedStatus>[] = [
  { value: 'notVisited', label: 'Not yet' },
  { value: 'visited', label: 'Visited' },
];

const SEASON_OPTIONS: FilterOption<Season>[] = SEASONS.map((s) => ({ value: s, label: s }));

/**
 * Options and setters for FilterBar. Shared by both platform versions of the component
 * (FilterBar.component.web.tsx with Mantine, FilterBar.component.tsx with chips for native).
 * The page owns the Filters state; this only builds updated copies.
 */
export function useFilterBar(filters: Filters, onChange: (filters: Filters) => void, countries: string[]) {
  const countryOptions = useMemo<FilterOption<string>[]>(
    () => countries.map((c) => ({ value: c, label: c })),
    [countries],
  );

  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange({ ...filters, [key]: value });

  /** Adds or removes one value from a multi-select list (used by the native chip version). */
  const toggle = <K extends 'statuses' | 'seasons' | 'countries'>(key: K, value: Filters[K][number]) => {
    const list = filters[key] as string[];
    set(key, (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]) as Filters[K]);
  };

  const hasActiveFilters =
    !!filters.search || !!filters.statuses.length || !!filters.seasons.length || !!filters.countries.length;

  return {
    statusOptions: STATUS_OPTIONS,
    seasonOptions: SEASON_OPTIONS,
    countryOptions,
    setSearch: (search: string) => set('search', search),
    setStatuses: (statuses: VisitedStatus[]) => set('statuses', statuses),
    setSeasons: (seasons: Season[]) => set('seasons', seasons),
    setCountries: (list: string[]) => set('countries', list),
    toggle,
    hasActiveFilters,
    clearAll: () => onChange(EMPTY_FILTERS),
  };
}
