import type { CreateLocationInput, Location, UpdateLocationInput } from '@travel/shared';
import { HttpError } from '../shared/http-error';
import type { UploadsService } from '../uploads/uploads.service';
import type { LocationsRepository } from './locations.repository';

/** Who is acting: the signed-in user's id (owner of their locations) and the name recorded in updatedBy. */
export interface Actor {
  id: number;
  name: string;
}

/**
 * Business rules for locations. Knows nothing about HTTP or storage.
 * Rules:
 *  - every location belongs to the user who created it; a user only ever sees or changes their own
 *    (someone else's location is simply "not found")
 *  - ids are slugs generated from the name and are unique across all users
 *  - visits are sorted oldest first (same-date visits allowed, each keeps its notes)
 *  - an unvisited location never keeps visits
 *  - imageFocus only keeps entries for images the location still has
 *  - every create/update records who did it (`updatedBy`) and when (`updatedAt`)
 *  - uploaded image files are deleted when they are removed from a location
 */

/** Normalises derived fields before saving. */
function normalize(location: Location): Location {
  const visits = location.visited ? [...location.visits].sort((a, b) => a.date.localeCompare(b.date)) : [];
  const imageFocus = Object.fromEntries(
    Object.entries(location.imageFocus).filter(([image]) => location.images.includes(image)),
  );
  return { ...location, visits, imageFocus };
}

const stamp = (actor: Actor) => ({ updatedBy: actor.name, updatedAt: new Date().toISOString() });

export function createLocationsService(repo: LocationsRepository, uploads: UploadsService) {
  const get = async (id: string, actor: Actor): Promise<Location> => {
    const location = await repo.findById(id, actor.id);
    if (!location) throw HttpError.notFound(`Location "${id}" not found`);
    return location;
  };

  const save = async (location: Location, actor: Actor): Promise<Location> => {
    const saved = await repo.update(location, actor.id);
    if (!saved) throw HttpError.notFound(`Location "${location.id}" not found`);
    return saved;
  };

  return {
    list: (actor: Actor) => repo.findAll(actor.id),

    get,

    async create(input: CreateLocationInput, actor: Actor): Promise<Location> {
      const baseId =
        input.name
          .toLowerCase()
          .normalize('NFKD')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '') || 'location';
      let id = baseId;
      for (let n = 2; await repo.idExists(id); n++) id = `${baseId}-${n}`;

      const location = normalize({
        ...input,
        id,
        images: input.images ?? [],
        visits: input.visits ?? [],
        imageFocus: input.imageFocus ?? {},
        ...stamp(actor),
      });
      return repo.create(location, actor.id);
    },

    async update(id: string, input: UpdateLocationInput, actor: Actor): Promise<Location> {
      const current = await get(id, actor);
      const next = normalize({ ...current, ...input, id, ...stamp(actor) });

      const removedImages = current.images.filter((img) => !next.images.includes(img));
      await Promise.all(removedImages.map((img) => uploads.deleteImage(img)));

      return save(next, actor);
    },

    async remove(id: string, actor: Actor): Promise<void> {
      const current = await get(id, actor);
      await repo.delete(id, actor.id);
      await Promise.all(current.images.map((img) => uploads.deleteImage(img)));
    },

    async addImages(id: string, files: File[], actor: Actor): Promise<Location> {
      const current = await get(id, actor);
      const paths = await uploads.saveImages(files, actor.id);
      return save({ ...current, images: [...current.images, ...paths], ...stamp(actor) }, actor);
    },
  };
}

export type LocationsService = ReturnType<typeof createLocationsService>;
