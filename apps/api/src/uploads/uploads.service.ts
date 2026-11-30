import { HttpError } from '../shared/http-error';
import type { StoredImage, UploadsRepository } from './uploads.repository';

/** Public URL prefix uploaded images are served under (see uploads.routes.ts). */
export const UPLOADS_PREFIX = '/uploads/';

/**
 * Rules for uploaded images: unique file names, the `/uploads/<key>` path format, ignoring paths
 * that aren't ours (web image URLs), and **owner-only access**: an image is only served to the user
 * who uploaded it (anyone else gets "not found"). Used by the locations service too.
 */
export function createUploadsService(repo: UploadsRepository) {
  return {
    /** Stores the files as `ownerId`'s and returns the paths they're served from. */
    saveImages(files: File[], ownerId: number): Promise<string[]> {
      return Promise.all(
        files.map(async (file) => {
          const ext = (file.name.match(/\.[a-z0-9]{1,5}$/i)?.[0] ?? '.jpg').toLowerCase();
          const key = `${crypto.randomUUID()}${ext}`;
          await repo.save(key, file, ownerId);
          return `${UPLOADS_PREFIX}${key}`;
        }),
      );
    },

    /**
     * Deletes an uploaded image. Web URLs (not under /uploads/) are left alone. Only called by the
     * locations service for images on a location it has already checked belongs to the caller.
     */
    async deleteImage(path: string): Promise<void> {
      if (path.startsWith(UPLOADS_PREFIX)) await repo.delete(path.slice(UPLOADS_PREFIX.length));
    },

    async getImage(key: string, ownerId: number): Promise<StoredImage> {
      const image = await repo.get(key);
      if (!image || image.ownerId !== ownerId) throw HttpError.notFound('Image not found');
      return image;
    },
  };
}

export type UploadsService = ReturnType<typeof createUploadsService>;
