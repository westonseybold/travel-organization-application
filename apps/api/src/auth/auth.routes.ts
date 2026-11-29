import { Hono } from 'hono';
import type { AppEnv } from '../env';
import { authController } from './auth.controller';
import { requireUser } from './auth.middleware';

/** /api/auth/* → controller. Creating/ending a session is public; /me needs a session. */
export const authRouter = new Hono<AppEnv>()
  .post('/session', authController.createSession)
  .post('/logout', authController.logout)
  .get('/me', requireUser, authController.me);
