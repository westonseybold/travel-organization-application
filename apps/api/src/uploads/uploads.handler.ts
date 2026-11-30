import type { SessionUser } from '@travel/shared';
import { HttpError } from '../shared/http-error';
import type { UploadsService } from './uploads.service';

/** Use-case layer for serving uploads: validates the key, then calls the service. */
export function createUploadsHandler(service: UploadsService) {
  return {
    getImage(key: string, user: SessionUser) {
      if (!/^[0-9a-f-]{36}\.[a-z0-9]{1,5}$/i.test(key)) throw HttpError.notFound('Image not found');
      return service.getImage(key, user.id);
    },
  };
}

export type UploadsHandler = ReturnType<typeof createUploadsHandler>;
