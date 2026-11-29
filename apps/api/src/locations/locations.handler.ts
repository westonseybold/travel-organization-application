import {
  SEASONS,
  type CreateLocationInput,
  type Location,
  type Season,
  type SessionUser,
  type UpdateLocationInput,
} from '@travel/shared';
import { HttpError } from '../shared/http-error';
import type { LocationsService } from './locations.service';

/**
 * Use-case layer. Turns untrusted input (already pulled out of the request by the controller)
 * into typed, validated input, then calls the service. Knows nothing about Hono or storage.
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

/** How a user is recorded in `updatedBy`: their Google name, or email if there is none. */
const actorName = (user: SessionUser) => user.name || user.email;

/** Max size per uploaded image. KV allows up to 25 MiB per value. */
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

export function createLocationsHandler(service: LocationsService) {
  return {
    listLocations(): Promise<Location[]> {
      return service.list();
    },

    getLocation(id: string): Promise<Location> {
      return service.get(id);
    },

    createLocation(body: unknown, user: SessionUser): Promise<Location> {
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
      return service.create(input, actorName(user));
    },

    updateLocation(id: string, body: unknown, user: SessionUser): Promise<Location> {
      return service.update(id, parseLocationFields(body, false), actorName(user));
    },

    deleteLocation(id: string): Promise<void> {
      return service.remove(id);
    },

    addImages(id: string, files: File[], user: SessionUser): Promise<Location> {
      if (!files.length) throw HttpError.badRequest('Attach at least one file in the "images" field');
      if (files.length > 10) throw HttpError.badRequest('Upload at most 10 images at a time');
      if (files.some((f) => !f.type.startsWith('image/'))) throw HttpError.badRequest('Only image files are allowed');
      if (files.some((f) => f.size > MAX_IMAGE_BYTES)) throw HttpError.badRequest('Each image must be 15 MB or smaller');
      return service.addImages(id, files, actorName(user));
    },
  };
}

export type LocationsHandler = ReturnType<typeof createLocationsHandler>;
