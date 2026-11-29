import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { requireUser } from './auth/auth.middleware';
import { authRouter } from './auth/auth.routes';
import { createHandlers } from './container';
import type { AppEnv } from './env';
import { locationsRouter } from './locations/locations.routes';
import { HttpError } from './shared/http-error';
import { uploadsRouter } from './uploads/uploads.routes';

/**
 * Worker entry point. Only /api/* and /uploads/* reach this code (see run_worker_first in
 * wrangler.jsonc). Every other path is served straight from the static web build.
 */
const app = new Hono<AppEnv>();

// Local dev only: the Expo dev server (localhost:8081) calls this API (localhost:8787) cross-origin.
const devCors = cors({ origin: (origin) => origin, credentials: true });
app.use('*', async (c, next) => (c.env.DEV === 'true' ? devCors(c, next) : next()));

app.use('*', async (c, next) => {
  c.set('handlers', createHandlers(c.env));
  await next();
});

app.get('/api/health', (c) => c.json({ ok: true }));
app.route('/api/auth', authRouter);

// Everything below needs a signed-in user.
app.use('/api/locations/*', requireUser);
app.use('/uploads/*', requireUser);
app.route('/api/locations', locationsRouter);
app.route('/uploads', uploadsRouter);

app.notFound((c) => c.json({ error: 'Not found' }, 404));

app.onError((err, c) => {
  if (err instanceof HttpError) return c.json({ error: err.message }, err.status as 400);
  console.error(err);
  return c.json({ error: 'Internal server error' }, 500);
});

export default app;
