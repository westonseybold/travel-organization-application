/**
 * Loads data/locations.csv into one user's list in the D1 `locations` table.
 *
 *   npm run db:import -- --owner westonseybold                       # local dev database
 *   npm run db:import -- --owner westonseybold --remote              # Cloudflare (production)
 *   npm run db:import -- --owner westonseybold --remote --replace    # overwrite their existing list
 *
 * Without --replace it refuses to touch a user who already has locations, so a stale CSV can't
 * wipe out changes made in the app. Other users' locations are never touched.
 * Location ids are unique across all users, so importing the same CSV for two users will fail
 * on the second; give rows new ids first.
 */
import { executeSql, isRemote, queryRows, sqlValue, target } from './lib/d1';
import { readLocationsCsv } from './lib/csv-file';
import { ownerFromArgs } from './lib/owner';

const replace = process.argv.includes('--replace');
const owner = ownerFromArgs();
const locations = readLocationsCsv();

const [{ count }] = queryRows<{ count: number }>(`SELECT COUNT(*) AS count FROM locations WHERE owner_id = ${owner.id}`);
if (count > 0 && !replace) {
  console.error(`${owner.name} already has ${count} locations in the ${target} database. Re-run with --replace to overwrite them.`);
  process.exit(1);
}

const statements = locations.map((l, i) => {
  const values = [
    l.id,
    owner.id,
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
    JSON.stringify(l.imageFocus),
    l.updatedBy,
    l.updatedAt,
  ].map(sqlValue);
  return `INSERT INTO locations (id, owner_id, position, name, town, region, country, ideal_season, visited, visits, description, images, image_focus, updated_by, updated_at) VALUES (${values.join(', ')});`;
});

executeSql([`DELETE FROM locations WHERE owner_id = ${owner.id};`, ...statements].join('\n'));
console.log(
  `Imported ${locations.length} locations for ${owner.name} into the ${target} database${isRemote ? '' : ' (use --remote for Cloudflare)'}.`,
);
