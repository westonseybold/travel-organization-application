import { Router } from 'express';
import multer from 'multer';
import { locationsController } from './locations.controller';

/** Maps URLs under /api/locations to controller methods. Nothing else. */

// Files are kept in memory and handed down to the repository, which decides where they're stored.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024, files: 10 },
});

export const locationsRouter = Router();

locationsRouter.get('/', locationsController.list);
locationsRouter.post('/', locationsController.create);
locationsRouter.get('/:id', locationsController.get);
locationsRouter.patch('/:id', locationsController.update);
locationsRouter.delete('/:id', locationsController.remove);
locationsRouter.post('/:id/images', upload.array('images', 10), locationsController.addImages);
