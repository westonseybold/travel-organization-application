export const SEASONS = ['Spring', 'Summer', 'Fall', 'Winter'] as const;
export type Season = (typeof SEASONS)[number];

/** One trip to a location. */
export interface Visit {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Free-text notes about this trip (who you went with, what you did…). May be empty. */
  notes: string;
}

/** Where to keep a photo centred when it's cropped to fit a frame, in % of the image (0–100). */
export interface FocusPoint {
  x: number;
  y: number;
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
  /**
   * Focus point per image (key = the image string in `images`). Images without an entry are centred.
   * Entries for images that are removed get dropped by the API.
   */
  imageFocus: Record<string, FocusPoint>;
  /** Username of whoever last created/changed this location. Set by the API; null for imported rows. */
  updatedBy: string | null;
  /** ISO timestamp of the last change. Set by the API. */
  updatedAt: string | null;
}

/** Fields the API sets itself; clients never send them. */
type ServerFields = 'id' | 'updatedBy' | 'updatedAt';

/** Body for POST /api/locations. */
export type CreateLocationInput = Omit<Location, ServerFields | 'images' | 'visits' | 'imageFocus'> & {
  images?: string[];
  visits?: Visit[];
  imageFocus?: Record<string, FocusPoint>;
};

/** Body for PATCH /api/locations/:id. Any subset of editable fields. */
export type UpdateLocationInput = Partial<Omit<Location, ServerFields>>;
