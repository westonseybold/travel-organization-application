import type { CreateLocationInput, Location, UpdateLocationInput } from '@travel/shared';
import { HttpError } from '../shared/http-error';
import type { UploadsService } from '../uploads/uploads.service';
import type { LocationsRepository } from './locations.repository';

/**
 * Business rules for locations. Knows nothing about HTTP or storage.
 * Rules:
 *  - ids are slugs generated from the name and are unique
 *  - visits are sorted oldest first (same-date visits allowed, each keeps its notes)
 *  - an unvisited location never keeps visits
 *  - every create/update records who did it (`updatedBy`) and when (`updatedAt`)
 *  - uploaded image files are deleted when they are removed from a location
 */

/** Normalises visits: unvisited → none; visited → sorted oldest first. */
function applyVisitedRule(location: Location): Location {
  if (!location.visited) return { ...location, visits: [] };
  return { ...location, visits: [...location.visits].sort((a, b) => a.date.localeCompare(b.date)) };
}

const stamp = (actor: string) => ({ updatedBy: actor, updatedAt: new Date().toISOString() });

export function createLocationsService(repo: LocationsRepository, uploads: UploadsService) {
  const get = async (id: string): Promise<Location> => {
    const location = await repo.findById(id);
    if (!location) throw HttpError.notFound(`Location "${id}" not found`);
    return location;
  };

  const save = async (location: Location): Promise<Location> => {
    const saved = await repo.update(location);
    if (!saved) throw HttpError.notFound(`Location "${location.id}" not found`);
    return saved;
  };

  return {
    list: () => repo.findAll(),

    get,

    async create(input: CreateLocationInput, actor: string): Promise<Location> {
      const baseId =
        input.name
          .toLowerCase()
          .normalize('NFKD')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '') || 'location';
      let id = baseId;
      for (let n = 2; await repo.idExists(id); n++) id = `${baseId}-${n}`;

      return repo.create(
        applyVisitedRule({ ...input, id, images: input.images ?? [], visits: input.visits ?? [], ...stamp(actor) }),
      );
    },

    async update(id: string, input: UpdateLocationInput, actor: string): Promise<Location> {
      const current = await get(id);
      const next = applyVisitedRule({ ...current, ...input, id, ...stamp(actor) });

      const removedImages = current.images.filter((img) => !next.images.includes(img));
      await Promise.all(removedImages.map((img) => uploads.deleteImage(img)));

      return save(next);
    },

    async remove(id: string): Promise<void> {
      const current = await get(id);
      await repo.delete(id);
      await Promise.all(current.images.map((img) => uploads.deleteImage(img)));
    },

    async addImages(id: string, files: File[], actor: string): Promise<Location> {
      const current = await get(id);
      const paths = await uploads.saveImages(files);
      return save({ ...current, images: [...current.images, ...paths], ...stamp(actor) });
    },
  };
}

export type LocationsService = ReturnType<typeof createLocationsService>;
