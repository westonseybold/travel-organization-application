import type { CreateLocationInput, Location, UpdateLocationInput } from '@travel/shared';
import { HttpError } from '../shared/http-error';
import { locationsRepository } from './locations.repository';

/**
 * Business rules for locations. Knows nothing about HTTP or CSV.
 * Rules:
 *  - ids are slugs generated from the name and are unique
 *  - visits are sorted oldest first (two visits on the same date are allowed, each keeps its notes)
 *  - an unvisited location never keeps visits
 *  - uploaded image files are deleted when they are removed from a location
 */

/** Normalises visits: unvisited → none; visited → sorted oldest first. */
function applyVisitedRule(location: Location): Location {
  if (!location.visited) return { ...location, visits: [] };
  return { ...location, visits: [...location.visits].sort((a, b) => a.date.localeCompare(b.date)) };
}

export const locationsService = {
  list(): Promise<Location[]> {
    return locationsRepository.findAll();
  },

  async get(id: string): Promise<Location> {
    const location = await locationsRepository.findById(id);
    if (!location) throw HttpError.notFound(`Location "${id}" not found`);
    return location;
  },

  async create(input: CreateLocationInput): Promise<Location> {
    const existing = await locationsRepository.findAll();
    const takenIds = new Set(existing.map((l) => l.id));
    const baseId =
      input.name
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'location';
    let id = baseId;
    for (let n = 2; takenIds.has(id); n++) id = `${baseId}-${n}`;

    return locationsRepository.create(
      applyVisitedRule({ ...input, id, images: input.images ?? [], visits: input.visits ?? [] }),
    );
  },

  async update(id: string, input: UpdateLocationInput): Promise<Location> {
    const current = await this.get(id);
    const next = applyVisitedRule({ ...current, ...input, id });

    const removedImages = current.images.filter((img) => !next.images.includes(img));
    await Promise.all(removedImages.map((img) => locationsRepository.deleteImageFile(img)));

    const saved = await locationsRepository.update(next);
    if (!saved) throw HttpError.notFound(`Location "${id}" not found`);
    return saved;
  },

  async remove(id: string): Promise<void> {
    const current = await this.get(id);
    await locationsRepository.delete(id);
    await Promise.all(current.images.map((img) => locationsRepository.deleteImageFile(img)));
  },

  async addImages(id: string, files: { buffer: Buffer; originalname: string }[]): Promise<Location> {
    const current = await this.get(id);
    const paths = await locationsRepository.saveImageFiles(files);
    const saved = await locationsRepository.update({ ...current, images: [...current.images, ...paths] });
    if (!saved) throw HttpError.notFound(`Location "${id}" not found`);
    return saved;
  },
};
