import { createMiddleware } from 'hono/factory';
import { getCookie } from 'hono/cookie';
import type { AppEnv } from '../env';
import { HttpError } from '../shared/http-error';
import { SESSION_COOKIE } from './auth.controller';

/** Rejects the request with 401 unless it carries a valid session cookie; otherwise sets `c.var.user`. */
export const requireUser = createMiddleware<AppEnv>(async (c, next) => {
  const user = await c.get('handlers').auth.getSessionUser(getCookie(c, SESSION_COOKIE));
  if (!user) throw new HttpError(401, 'Not signed in');
  c.set('user', user);
  await next();
});
