/**
 * Read/write data/locations.csv, the human-editable copy of the locations table.
 * Shared by import-csv, export-csv and seed-images.
 *
 * Columns: id, name, town, region, country, idealSeason, visited, visits (JSON),
 * description, images (`|`-separated), imageFocus (JSON), and on export, updatedBy and updatedAt.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
import type { Location, Season, Visit } from '@travel/shared';

export const CSV_PATH = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../data/locations.csv');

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
  'imageFocus',
  'updatedBy',
  'updatedAt',
] as const;

type Row = Partial<Record<(typeof COLUMNS)[number] | 'visitedDates', string>>;

function parseVisits(row: Row): Visit[] {
  if (row.visits) {
    const parsed: unknown = JSON.parse(row.visits);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((v): v is Visit => typeof v?.date === 'string')
      .map((v) => ({ date: v.date, notes: typeof v.notes === 'string' ? v.notes : '' }));
  }
  // Older CSVs had a `visitedDates` column of `|`-separated dates.
  return (row.visitedDates ?? '').split('|').filter(Boolean).map((date) => ({ date, notes: '' }));
}

export function readLocationsCsv(file = CSV_PATH): Location[] {
  const rows: Row[] = parse(fs.readFileSync(file, 'utf8'), { columns: true, skip_empty_lines: true, trim: true, bom: true });
  return rows.map((row) => ({
    id: row.id ?? '',
    name: row.name ?? '',
    town: row.town ?? '',
    region: row.region ?? '',
    country: row.country ?? '',
    idealSeason: (row.idealSeason || 'Summer') as Season,
    visited: row.visited?.toLowerCase() === 'true',
    visits: parseVisits(row),
    description: row.description ?? '',
    images: (row.images ?? '').split('|').filter(Boolean),
    imageFocus: row.imageFocus ? (JSON.parse(row.imageFocus) as Location['imageFocus']) : {},
    updatedBy: row.updatedBy || null,
    updatedAt: row.updatedAt || null,
  }));
}

export function writeLocationsCsv(locations: Location[], file = CSV_PATH): void {
  const rows = locations.map((l) => ({
    ...l,
    visited: String(l.visited),
    visits: l.visits.length ? JSON.stringify(l.visits) : '',
    images: l.images.join('|'),
    imageFocus: Object.keys(l.imageFocus).length ? JSON.stringify(l.imageFocus) : '',
    updatedBy: l.updatedBy ?? '',
    updatedAt: l.updatedAt ?? '',
  }));
  fs.writeFileSync(file, stringify(rows, { header: true, columns: [...COLUMNS] }), 'utf8');
}
