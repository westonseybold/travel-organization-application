import path from 'node:path';
import { fileURLToPath } from 'node:url';

const apiRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Paths and settings shared by the whole API. */
export const config = {
  port: Number(process.env.PORT ?? 4000),
  dataDir: path.join(apiRoot, 'data'),
  locationsCsvPath: path.join(apiRoot, 'data', 'locations.csv'),
  uploadsDir: path.join(apiRoot, 'data', 'uploads'),
  /** Public URL prefix the uploads folder is served under. */
  uploadsUrlPrefix: '/uploads',
};
