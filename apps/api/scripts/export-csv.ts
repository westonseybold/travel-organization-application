/**
 * Saves one user's locations to data/locations.csv: a readable backup you can commit,
 * open in a spreadsheet, or re-import later.
 *
 *   npm run db:export -- --owner westonseybold --remote     # from Cloudflare (production)
 *   npm run db:export -- --owner westonseybold              # from the local dev database
 */
import type { FocusPoint, Location, Season, Visit } from '@travel/shared';
import { writeLocationsCsv } from './lib/csv-file';
import { queryRows, target } from './lib/d1';
import { ownerFromArgs } from './lib/owner';

interface Row {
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

const owner = ownerFromArgs();
const rows = queryRows<Row>(`SELECT * FROM locations WHERE owner_id = ${owner.id} ORDER BY position`);
const locations: Location[] = rows.map((r) => ({
  id: r.id,
  name: r.name,
  town: r.town,
  region: r.region,
  country: r.country,
  idealSeason: r.ideal_season as Season,
  visited: r.visited === 1,
  visits: JSON.parse(r.visits) as Visit[],
  description: r.description,
  images: JSON.parse(r.images) as string[],
  imageFocus: JSON.parse(r.image_focus) as Record<string, FocusPoint>,
  updatedBy: r.updated_by,
  updatedAt: r.updated_at,
}));

writeLocationsCsv(locations);
console.log(`Exported ${owner.name}'s ${locations.length} locations from the ${target} database to data/locations.csv.`);
