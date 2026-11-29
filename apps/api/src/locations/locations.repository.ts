import type { Location, Season, Visit } from '@travel/shared';

/**
 * Data access for locations (D1 `locations` table). The only file that runs locations SQL.
 * List columns (visits, images) are stored as JSON text.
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
  updated_by: string | null;
  updated_at: string | null;
}

const COLUMNS =
  'id, name, town, region, country, ideal_season, visited, visits, description, images, updated_by, updated_at';

function parseJsonArray<T>(text: string): T[] {
  try {
    const value: unknown = JSON.parse(text);
    return Array.isArray(value) ? (value as T[]) : [];
  } catch {
    return [];
  }
}

function toLocation(row: LocationRow): Location {
  return {
    id: row.id,
    name: row.name,
    town: row.town,
    region: row.region,
    country: row.country,
    idealSeason: row.ideal_season as Season,
    visited: row.visited === 1,
    visits: parseJsonArray<Visit>(row.visits),
    description: row.description,
    images: parseJsonArray<string>(row.images),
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
    l.updatedBy,
    l.updatedAt,
  ];
}

export function createLocationsRepository(db: D1Database) {
  return {
    async findAll(): Promise<Location[]> {
      const { results } = await db.prepare(`SELECT ${COLUMNS} FROM locations ORDER BY position`).all<LocationRow>();
      return results.map(toLocation);
    },

    async findById(id: string): Promise<Location | undefined> {
      const row = await db.prepare(`SELECT ${COLUMNS} FROM locations WHERE id = ?`).bind(id).first<LocationRow>();
      return row ? toLocation(row) : undefined;
    },

    async idExists(id: string): Promise<boolean> {
      return !!(await db.prepare('SELECT 1 FROM locations WHERE id = ?').bind(id).first());
    },

    /** Inserts at the end of the list. */
    async create(location: Location): Promise<Location> {
      await db
        .prepare(
          `INSERT INTO locations (${COLUMNS}, position)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM locations))`,
        )
        .bind(...toValues(location))
        .run();
      return location;
    },

    /** Replaces the stored fields of the location with the same id. Returns undefined if it doesn't exist. */
    async update(location: Location): Promise<Location | undefined> {
      const [id, ...rest] = toValues(location);
      const { meta } = await db
        .prepare(
          `UPDATE locations SET name = ?, town = ?, region = ?, country = ?, ideal_season = ?, visited = ?,
             visits = ?, description = ?, images = ?, updated_by = ?, updated_at = ?
           WHERE id = ?`,
        )
        .bind(...rest, id)
        .run();
      return meta.changes ? location : undefined;
    },

    async delete(id: string): Promise<boolean> {
      const { meta } = await db.prepare('DELETE FROM locations WHERE id = ?').bind(id).run();
      return meta.changes > 0;
    },
  };
}

export type LocationsRepository = ReturnType<typeof createLocationsRepository>;
