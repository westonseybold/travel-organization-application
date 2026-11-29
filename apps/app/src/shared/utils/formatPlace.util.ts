import type { Location } from '@travel/shared';

/** "Town, Region, Country", skipping blanks. Used by the card and the detail page. */
export function formatPlace(location: Pick<Location, 'town' | 'region' | 'country'>): string {
  return [location.town, location.region, location.country].filter(Boolean).join(', ');
}
