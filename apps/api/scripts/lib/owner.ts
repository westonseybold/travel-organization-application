/**
 * Resolves `--owner <username>` (a user's name, e.g. westonseybold, or their email) to users.id.
 * Locations are per user, so import/export always work on one user's list.
 * The user must have signed in to the app at least once (that's what creates their users row).
 */
import { queryRows, sqlValue, target } from './d1';

export function ownerFromArgs(): { id: number; name: string } {
  const i = process.argv.indexOf('--owner');
  const owner = i >= 0 ? process.argv[i + 1] : undefined;
  if (!owner || owner.startsWith('--')) {
    console.error('Pass whose list this is: --owner <username or email>');
    process.exit(1);
  }
  const rows = queryRows<{ id: number; name: string }>(
    `SELECT id, name FROM users WHERE name = ${sqlValue(owner)} OR email = ${sqlValue(owner.toLowerCase())}`,
  );
  if (rows.length !== 1) {
    console.error(
      rows.length
        ? `"${owner}" matches more than one user; use their email instead.`
        : `No user "${owner}" in the ${target} database. They need to sign in to the app once first.`,
    );
    process.exit(1);
  }
  return rows[0];
}
