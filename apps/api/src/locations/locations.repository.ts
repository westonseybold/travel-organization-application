import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
import type { Location, Season, Visit } from '@travel/shared';
import { config } from '../shared/config';

/**
 * Data access for locations. This is the ONLY file that knows locations live in a CSV.
 * Swap this file's internals for Google Sheets or a database without touching other layers.
 */

const COLUMNS = [
  'id',
  'name',
  'town',
  'region',
  'country',
  'idealSeason',
  'visited',
  'visits',
  'description',
  'images',
] as const;

/** `visitedDates` is the old column name (dates only, `|`-separated), still read for older CSVs. */
type CsvRow = Record<(typeof COLUMNS)[number], string> & { visitedDates?: string };

/** The images column holds several URLs in one CSV cell, separated by this character. */
const LIST_SEPARATOR = '|';

/** The visits column holds JSON (`[{"date":"2024-07-15","notes":"…"}]`) because notes can contain any text. */
function parseVisits(row: CsvRow): Visit[] {
  if (row.visits) {
    try {
      const parsed: unknown = JSON.parse(row.visits);
      if (Array.isArray(parsed)) {
        return parsed
          .filter((v): v is Visit => typeof v?.date === 'string')
          .map((v) => ({ date: v.date, notes: typeof v.notes === 'string' ? v.notes : '' }));
      }
    } catch {
      console.warn(`locations.csv: unreadable visits for "${row.id}"; treating as none`);
    }
    return [];
  }
  return row.visitedDates ? row.visitedDates.split(LIST_SEPARATOR).filter(Boolean).map((date) => ({ date, notes: '' })) : [];
}

/** Serialises writes so two requests can't clobber the file at the same time. */
let writeQueue: Promise<unknown> = Promise.resolve();

async function readAll(): Promise<Location[]> {
  let raw: string;
  try {
    raw = await fs.readFile(config.locationsCsvPath, 'utf8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw err;
  }
  const rows: CsvRow[] = parse(raw, { columns: true, skip_empty_lines: true, trim: true, bom: true });
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    town: row.town,
    region: row.region,
    country: row.country,
    idealSeason: row.idealSeason as Season,
    visited: row.visited.toLowerCase() === 'true',
    visits: parseVisits(row),
    description: row.description,
    images: row.images ? row.images.split(LIST_SEPARATOR).filter(Boolean) : [],
  }));
}

function writeAll(locations: Location[]): Promise<void> {
  const task = writeQueue.then(async () => {
    const rows: CsvRow[] = locations.map((l) => ({
      id: l.id,
      name: l.name,
      town: l.town,
      region: l.region,
      country: l.country,
      idealSeason: l.idealSeason,
      visited: String(l.visited),
      visits: l.visits.length ? JSON.stringify(l.visits) : '',
      description: l.description,
      images: l.images.join(LIST_SEPARATOR),
    }));
    const csv = stringify(rows, { header: true, columns: [...COLUMNS] });
    // Write to a temp file then rename, so a crash mid-write never leaves a half-written CSV.
    const tmpPath = `${config.locationsCsvPath}.tmp`;
    await fs.writeFile(tmpPath, csv, 'utf8');
    await fs.rename(tmpPath, config.locationsCsvPath);
  });
  writeQueue = task.catch(() => undefined);
  return task;
}

export const locationsRepository = {
  findAll(): Promise<Location[]> {
    return readAll();
  },

  async findById(id: string): Promise<Location | undefined> {
    return (await readAll()).find((l) => l.id === id);
  },

  async create(location: Location): Promise<Location> {
    const all = await readAll();
    all.push(location);
    await writeAll(all);
    return location;
  },

  /** Replaces the stored location with the same id. Returns undefined if it doesn't exist. */
  async update(location: Location): Promise<Location | undefined> {
    const all = await readAll();
    const index = all.findIndex((l) => l.id === location.id);
    if (index === -1) return undefined;
    all[index] = location;
    await writeAll(all);
    return location;
  },

  async delete(id: string): Promise<boolean> {
    const all = await readAll();
    const remaining = all.filter((l) => l.id !== id);
    if (remaining.length === all.length) return false;
    await writeAll(remaining);
    return true;
  },

  /** Stores uploaded image files and returns the public paths they are served from. */
  async saveImageFiles(files: { buffer: Buffer; originalname: string }[]): Promise<string[]> {
    await fs.mkdir(config.uploadsDir, { recursive: true });
    return Promise.all(
      files.map(async (file) => {
        const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
        const fileName = `${crypto.randomUUID()}${ext}`;
        await fs.writeFile(path.join(config.uploadsDir, fileName), file.buffer);
        return `${config.uploadsUrlPrefix}/${fileName}`;
      }),
    );
  },

  /** Removes an uploaded image file. Ignores external URLs and files that are already gone. */
  async deleteImageFile(imagePath: string): Promise<void> {
    if (!imagePath.startsWith(`${config.uploadsUrlPrefix}/`)) return;
    const fileName = path.basename(imagePath);
    await fs.rm(path.join(config.uploadsDir, fileName), { force: true });
  },
};
