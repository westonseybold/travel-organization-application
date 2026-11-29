import type { Season } from '@travel/shared';

export type VisitedStatus = 'visited' | 'notVisited';

/** Every list is multi-select. An empty list means "no filter" (show all). */
export interface Filters {
  search: string;
  statuses: VisitedStatus[];
  seasons: Season[];
  countries: string[];
}

export const EMPTY_FILTERS: Filters = { search: '', statuses: [], seasons: [], countries: [] };

export interface FilterOption<T extends string> {
  value: T;
  label: string;
}

export interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  /** Countries present in the data, most common first. */
  countries: string[];
}
