import type { FocusPoint, Location, Season, Visit } from '@travel/shared';

/**
 * Data access for locations (D1 `locations` table). The only file that runs locations SQL.
 * List/map columns (visits, images, image_focus) are stored as JSON text.
 *
 * Every read and write is scoped to an owner (users.id): a query can only ever see or change
 * that user's rows, so per-user privacy doesn't depend on callers remembering a filter.
 */

interface LocationRow {
  id: string;
  name: string;
  town: string;
  region: string;
  country: string;
  ideal_season: string;
  visited: number;
  visits: string;
  description: string;
  images: string;
  image_focus: string;
  updated_by: string | null;
  updated_at: string | null;
}

const COLUMNS =
  'id, name, town, region, country, ideal_season, visited, visits, description, images, image_focus, updated_by, updated_at';

function parseJson<T>(text: string, fallback: T, isValid: (value: unknown) => boolean): T {
  try {
    const value: unknown = JSON.parse(text);
    return isValid(value) ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}

const isPlainObject = (v: unknown) => typeof v === 'object' && v !== null && !Array.isArray(v);

function toLocation(row: LocationRow): Location {
  return {
    id: row.id,
    name: row.name,
    town: row.town,
    region: row.region,
    country: row.country,
    idealSeason: row.ideal_season as Season,
    visited: row.visited === 1,
    visits: parseJson<Visit[]>(row.visits, [], Array.isArray),
    description: row.description,
    images: parseJson<string[]>(row.images, [], Array.isArray),
    imageFocus: parseJson<Record<string, FocusPoint>>(row.image_focus, {}, isPlainObject),
    updatedBy: row.updated_by,
    updatedAt: row.updated_at,
  };
}

/** Column values in COLUMNS order, for INSERT/UPDATE. */
function toValues(l: Location) {
  return [
    l.id,
    l.name,
    l.town,
    l.region,
    l.country,
    l.idealSeason,
    l.visited ? 1 : 0,
    JSON.stringify(l.visits),
    l.description,
    JSON.stringify(l.images),
    JSON.stringify(l.imageFocus),
    l.updatedBy,
    l.updatedAt,
  ];
}

export function createLocationsRepository(db: D1Database) {
  return {
    async findAll(ownerId: number): Promise<Location[]> {
      const { results } = await db
        .prepare(`SELECT ${COLUMNS} FROM locations WHERE owner_id = ? ORDER BY position`)
        .bind(ownerId)
        .all<LocationRow>();
      return results.map(toLocation);
    },

    async findById(id: string, ownerId: number): Promise<Location | undefined> {
      const row = await db
        .prepare(`SELECT ${COLUMNS} FROM locations WHERE id = ? AND owner_id = ?`)
        .bind(id, ownerId)
        .first<LocationRow>();
      return row ? toLocation(row) : undefined;
    },

    /** Ids are the table's primary key, so they're unique across all users (not just this one). */
    async idExists(id: string): Promise<boolean> {
      return !!(await db.prepare('SELECT 1 FROM locations WHERE id = ?').bind(id).first());
    },

    /** Inserts at the end of the owner's list. */
    async create(location: Location, ownerId: number): Promise<Location> {
      await db
        .prepare(
          `INSERT INTO locations (${COLUMNS}, owner_id, position)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
             (SELECT COALESCE(MAX(position), 0) + 1 FROM locations WHERE owner_id = ?))`,
        )
        .bind(...toValues(location), ownerId, ownerId)
        .run();
      return location;
    },

    /** Replaces the stored fields of the owner's location with this id. Undefined if there's no such location. */
    async update(location: Location, ownerId: number): Promise<Location | undefined> {
      const [id, ...rest] = toValues(location);
      const { meta } = await db
        .prepare(
          `UPDATE locations SET name = ?, town = ?, region = ?, country = ?, ideal_season = ?, visited = ?,
             visits = ?, description = ?, images = ?, image_focus = ?, updated_by = ?, updated_at = ?
           WHERE id = ? AND owner_id = ?`,
        )
        .bind(...rest, id, ownerId)
        .run();
      return meta.changes ? location : undefined;
    },

    async delete(id: string, ownerId: number): Promise<boolean> {
      const { meta } = await db.prepare('DELETE FROM locations WHERE id = ? AND owner_id = ?').bind(id, ownerId).run();
      return meta.changes > 0;
    },
  };
}

export type LocationsRepository = ReturnType<typeof createLocationsRepository>;
