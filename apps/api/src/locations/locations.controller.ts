import type { Context } from 'hono';
import type { AppEnv } from '../env';
import { readJson } from '../shared/read-json';

/**
 * HTTP layer. Reads params/body/files and the signed-in user off the request, calls the handler,
 * and picks the status code. No validation or business logic lives here; errors go to app.onError.
 */
const handler = (c: Context<AppEnv>) => c.get('handlers').locations;
const id = (c: Context<AppEnv>) => c.req.param('id') ?? '';

export const locationsController = {
  async list(c: Context<AppEnv>) {
    return c.json(await handler(c).listLocations(c.get('user')));
  },

  async get(c: Context<AppEnv>) {
    return c.json(await handler(c).getLocation(id(c), c.get('user')));
  },

  async create(c: Context<AppEnv>) {
    return c.json(await handler(c).createLocation(await readJson(c), c.get('user')), 201);
  },

  async update(c: Context<AppEnv>) {
    return c.json(await handler(c).updateLocation(id(c), await readJson(c), c.get('user')));
  },

  async remove(c: Context<AppEnv>) {
    await handler(c).deleteLocation(id(c), c.get('user'));
    return c.body(null, 204);
  },

  async addImages(c: Context<AppEnv>) {
    const body = await c.req.parseBody({ all: true });
    const field = body.images;
    const files = (Array.isArray(field) ? field : field ? [field] : []).filter((f): f is File => f instanceof File);
    return c.json(await handler(c).addImages(id(c), files, c.get('user')), 201);
  },
};
