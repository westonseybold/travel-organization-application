export const SEASONS = ['Spring', 'Summer', 'Fall', 'Winter'] as const;
export type Season = (typeof SEASONS)[number];

/** One trip to a location. */
export interface Visit {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Free-text notes about this trip (who you went with, what you did…). May be empty. */
  notes: string;
}

export interface Location {
  id: string;
  name: string;
  /** Town / nearest town the location is in or near. */
  town: string;
  /** State, province or region. */
  region: string;
  country: string;
  idealSeason: Season;
  visited: boolean;
  /** Every trip here, oldest first. Empty when not visited (or visited but nothing recorded yet). */
  visits: Visit[];
  description: string;
  /** Absolute URLs or API-relative paths (/uploads/...) to images. */
  images: string[];
}

/** Body for POST /locations. */
export type CreateLocationInput = Omit<Location, 'id' | 'images' | 'visits'> & {
  images?: string[];
  visits?: Visit[];
};

/** Body for PATCH /locations/:id. Any subset of editable fields. */
export type UpdateLocationInput = Partial<Omit<Location, 'id'>>;
