import { SEASONS, type CreateLocationInput, type Location, type Season, type UpdateLocationInput } from '@travel/shared';
import { HttpError } from '../shared/http-error';
import { locationsService } from './locations.service';

/**
 * Use-case layer. Turns untrusted input (already pulled out of the request by the controller)
 * into typed, validated input, then calls the service. Knows nothing about Express.
 */

const TEXT_FIELDS = ['name', 'town', 'region', 'country', 'description'] as const;

/**
 * Validates the fields present in `body`. With `requireAll`, the fields a new location needs
 * must all be present.
 */
function parseLocationFields(body: unknown, requireAll: boolean): UpdateLocationInput {
  if (typeof body !== 'object' || body === null) throw HttpError.badRequest('Body must be a JSON object');
  const raw = body as Record<string, unknown>;
  const out: UpdateLocationInput = {};

  for (const field of TEXT_FIELDS) {
    const value = raw[field];
    if (value === undefined) continue;
    if (typeof value !== 'string') throw HttpError.badRequest(`"${field}" must be a string`);
    out[field] = value.trim();
  }
  if (requireAll && !out.name) throw HttpError.badRequest('"name" is required');

  if (raw.idealSeason !== undefined) {
    if (!SEASONS.includes(raw.idealSeason as Season)) {
      throw HttpError.badRequest(`"idealSeason" must be one of ${SEASONS.join(', ')}`);
    }
    out.idealSeason = raw.idealSeason as Season;
  }

  if (raw.visited !== undefined) {
    if (typeof raw.visited !== 'boolean') throw HttpError.badRequest('"visited" must be a boolean');
    out.visited = raw.visited;
  }

  if (raw.visits !== undefined) {
    if (!Array.isArray(raw.visits)) throw HttpError.badRequest('"visits" must be an array');
    out.visits = raw.visits.map((v: unknown, i: number) => {
      const visit = v as Record<string, unknown> | null;
      if (typeof visit?.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(visit.date)) {
        throw HttpError.badRequest(`"visits[${i}].date" must be YYYY-MM-DD`);
      }
      if (visit.notes !== undefined && typeof visit.notes !== 'string') {
        throw HttpError.badRequest(`"visits[${i}].notes" must be a string`);
      }
      return { date: visit.date, notes: ((visit.notes as string | undefined) ?? '').trim() };
    });
  }

  if (raw.images !== undefined) {
    if (!Array.isArray(raw.images) || raw.images.some((i) => typeof i !== 'string')) {
      throw HttpError.badRequest('"images" must be an array of strings');
    }
    out.images = raw.images as string[];
  }

  return out;
}

export const locationsHandler = {
  listLocations(): Promise<Location[]> {
    return locationsService.list();
  },

  getLocation(id: string): Promise<Location> {
    return locationsService.get(id);
  },

  createLocation(body: unknown): Promise<Location> {
    const fields = parseLocationFields(body, true);
    const input: CreateLocationInput = {
      name: fields.name!,
      town: fields.town ?? '',
      region: fields.region ?? '',
      country: fields.country ?? '',
      idealSeason: fields.idealSeason ?? 'Summer',
      visited: fields.visited ?? false,
      visits: fields.visits ?? [],
      description: fields.description ?? '',
      images: fields.images ?? [],
    };
    return locationsService.create(input);
  },

  updateLocation(id: string, body: unknown): Promise<Location> {
    return locationsService.update(id, parseLocationFields(body, false));
  },

  deleteLocation(id: string): Promise<void> {
    return locationsService.remove(id);
  },

  addImages(id: string, files: { buffer: Buffer; originalname: string; mimetype: string }[] | undefined): Promise<Location> {
    if (!files?.length) throw HttpError.badRequest('Attach at least one file in the "images" field');
    if (files.some((f) => !f.mimetype.startsWith('image/'))) throw HttpError.badRequest('Only image files are allowed');
    return locationsService.addImages(id, files);
  },
};
