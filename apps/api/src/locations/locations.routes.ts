import { Hono } from 'hono';
import type { AppEnv } from '../env';
import { locationsController } from './locations.controller';

/** /api/locations/* → controller methods. Nothing else. Mounted behind requireUser in index.ts. */
export const locationsRouter = new Hono<AppEnv>()
  .get('/', locationsController.list)
  .post('/', locationsController.create)
  .get('/:id', locationsController.get)
  .patch('/:id', locationsController.update)
  .delete('/:id', locationsController.remove)
  .post('/:id/images', locationsController.addImages);
