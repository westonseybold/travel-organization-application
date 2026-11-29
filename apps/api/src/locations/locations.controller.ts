import type { Request, Response } from 'express';
import { locationsHandler } from './locations.handler';

/**
 * HTTP layer. Reads params/body/files off the request, calls the handler, and picks the status code.
 * No validation or business logic lives here. Errors bubble to the error middleware in server.ts.
 */
type IdParams = { id: string };

export const locationsController = {
  async list(_req: Request, res: Response) {
    res.json(await locationsHandler.listLocations());
  },

  async get(req: Request<IdParams>, res: Response) {
    res.json(await locationsHandler.getLocation(req.params.id));
  },

  async create(req: Request, res: Response) {
    res.status(201).json(await locationsHandler.createLocation(req.body));
  },

  async update(req: Request<IdParams>, res: Response) {
    res.json(await locationsHandler.updateLocation(req.params.id, req.body));
  },

  async remove(req: Request<IdParams>, res: Response) {
    await locationsHandler.deleteLocation(req.params.id);
    res.status(204).end();
  },

  async addImages(req: Request<IdParams>, res: Response) {
    res.status(201).json(await locationsHandler.addImages(req.params.id, req.files as Express.Multer.File[] | undefined));
  },
};
