/**
 * Loads data/locations.csv into the D1 `locations` table.
 *
 *   npm run db:import                     # local dev database
 *   npm run db:import -- --remote         # Cloudflare (production)
 *   npm run db:import -- --remote --replace   # overwrite a database that already has locations
 *
 * Without --replace it refuses to touch a database that already has locations, so a stale CSV
 * can't wipe out changes made in the app.
 */
import { executeSql, isRemote, queryRows, sqlValue, target } from './lib/d1';
import { readLocationsCsv } from './lib/csv-file';

const replace = process.argv.includes('--replace');
const locations = readLocationsCsv();

const [{ count }] = queryRows<{ count: number }>('SELECT COUNT(*) AS count FROM locations');
if (count > 0 && !replace) {
  console.error(`The ${target} database already has ${count} locations. Re-run with --replace to overwrite them.`);
  process.exit(1);
}

const statements = locations.map((l, i) => {
  const values = [
    l.id,
    i + 1,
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
  ].map(sqlValue);
  return `INSERT INTO locations (id, position, name, town, region, country, ideal_season, visited, visits, description, images, updated_by, updated_at) VALUES (${values.join(', ')});`;
});

executeSql(['DELETE FROM locations;', ...statements].join('\n'));
console.log(`Imported ${locations.length} locations into the ${target} database${isRemote ? '' : ' (use --remote for Cloudflare)'}.`);
