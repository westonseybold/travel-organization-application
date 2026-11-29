/**
 * Runs SQL against the travel-plans D1 database through Wrangler.
 * `--remote` on the command line targets Cloudflare; otherwise the local dev database
 * (.wrangler/state, the same one `npm run dev` uses).
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const API_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DATABASE = 'travel-plans';

export const isRemote = process.argv.includes('--remote');
export const target = isRemote ? 'remote (Cloudflare)' : 'local';

/** SQL string literal (or NULL). */
export const sqlValue = (v: string | number | null) =>
  v === null ? 'NULL' : typeof v === 'number' ? String(v) : `'${v.replace(/'/g, "''")}'`;

function wrangler(args: string[], capture: boolean): string {
  const result = spawnSync('npx', ['wrangler', 'd1', 'execute', DATABASE, isRemote ? '--remote' : '--local', ...args], {
    cwd: API_DIR,
    shell: true,
    encoding: 'utf8',
    stdio: capture ? ['inherit', 'pipe', 'inherit'] : 'inherit',
  });
  if (result.status !== 0) throw new Error(`wrangler d1 execute failed (exit ${result.status})`);
  return result.stdout ?? '';
}

/** Executes a batch of SQL statements from a temp file. */
export function executeSql(sql: string): void {
  const file = path.join(os.tmpdir(), `travel-plans-${Date.now()}.sql`);
  fs.writeFileSync(file, sql, 'utf8');
  try {
    wrangler(['--file', JSON.stringify(file), '--yes'], false);
  } finally {
    fs.rmSync(file, { force: true });
  }
}

/** Runs one SELECT and returns its rows. */
export function queryRows<T>(sql: string): T[] {
  const out = wrangler(['--json', '--command', JSON.stringify(sql)], true);
  const parsed = JSON.parse(out.slice(out.indexOf('['))) as { results: T[] }[];
  return parsed[0]?.results ?? [];
}
