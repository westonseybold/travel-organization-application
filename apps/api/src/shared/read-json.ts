import type { Context } from 'hono';
import { HttpError } from './http-error';

/** Parses the JSON body, turning a malformed body into a 400 instead of a 500. Used by every controller. */
export async function readJson(c: Context): Promise<unknown> {
  try {
    return await c.req.json();
  } catch {
    throw HttpError.badRequest('Body must be valid JSON');
  }
}
