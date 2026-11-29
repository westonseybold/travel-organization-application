import { createAuthHandler } from './auth/auth.handler';
import { createAuthRepository } from './auth/auth.repository';
import { createAuthService } from './auth/auth.service';
import type { Bindings } from './env';
import { createLocationsHandler } from './locations/locations.handler';
import { createLocationsRepository } from './locations/locations.repository';
import { createLocationsService } from './locations/locations.service';
import { createUploadsHandler } from './uploads/uploads.handler';
import { createUploadsRepository } from './uploads/uploads.repository';
import { createUploadsService } from './uploads/uploads.service';

/**
 * Composition root: builds every module's repository → service → handler chain from the Worker's
 * bindings. Called once per request (cheap: just closures). This is the only file that knows how
 * the layers are wired together.
 */
export function createHandlers(env: Bindings) {
  const uploadsService = createUploadsService(createUploadsRepository(env.IMAGES));

  return {
    auth: createAuthHandler(
      createAuthService(createAuthRepository(env.DB), {
        sessionSecret: env.SESSION_SECRET,
        firebaseProjectId: env.FIREBASE_PROJECT_ID,
        allowedEmails: env.ALLOWED_EMAILS,
        signupCode: env.SIGNUP_CODE,
      }),
    ),
    locations: createLocationsHandler(createLocationsService(createLocationsRepository(env.DB), uploadsService)),
    uploads: createUploadsHandler(uploadsService),
  };
}

export type Handlers = ReturnType<typeof createHandlers>;
