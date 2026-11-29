import { Hono } from 'hono';
import type { AppEnv } from '../env';
import { uploadsController } from './uploads.controller';

/** /uploads/:key → controller. Mounted behind requireUser in index.ts. */
export const uploadsRouter = new Hono<AppEnv>().get('/:key', uploadsController.get);
