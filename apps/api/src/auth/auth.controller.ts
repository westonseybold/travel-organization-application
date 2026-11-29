import type { Context } from 'hono';
import { deleteCookie, setCookie } from 'hono/cookie';
import type { AppEnv } from '../env';
import { readJson } from '../shared/read-json';
import { SESSION_TTL_SECONDS } from './auth.service';

/** Name of the HttpOnly cookie that holds the session token. */
export const SESSION_COOKIE = 'session';

/** HTTP layer for auth: reads the request, calls the handler, sets/clears the session cookie. */
export const authController = {
  /** POST /api/auth/session: trade a Firebase ID token for our session cookie. */
  async createSession(c: Context<AppEnv>) {
    const { user, token } = await c.get('handlers').auth.signIn(await readJson(c));
    setCookie(c, SESSION_COOKIE, token, {
      httpOnly: true,
      secure: new URL(c.req.url).protocol === 'https:',
      sameSite: 'Lax',
      path: '/',
      maxAge: SESSION_TTL_SECONDS,
    });
    return c.json(user);
  },

  logout(c: Context<AppEnv>) {
    deleteCookie(c, SESSION_COOKIE, { path: '/' });
    return c.body(null, 204);
  },

  me(c: Context<AppEnv>) {
    return c.json(c.get('user'));
  },
};
