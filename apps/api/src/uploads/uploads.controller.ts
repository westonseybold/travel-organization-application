import type { Context } from 'hono';
import type { AppEnv } from '../env';

/** HTTP layer for uploads: streams the image back with its content type. */
export const uploadsController = {
  async get(c: Context<AppEnv>) {
    const image = await c.get('handlers').uploads.getImage(c.req.param('key') ?? '', c.get('user'));
    return new Response(image.body, {
      headers: {
        'Content-Type': image.contentType,
        // Keys are unique per upload and never change, so the browser can cache them for a long time.
        'Cache-Control': 'private, max-age=31536000, immutable',
      },
    });
  },
};
