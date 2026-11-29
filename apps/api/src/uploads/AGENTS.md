# apps/api/src/uploads — uploaded images (Workers KV)

Photos uploaded from the app live in the KV namespace bound as `IMAGES` (free plan: 1 GB, 1k writes/day, 25 MiB per value).
They're referenced from a location's `images` array as `/uploads/<uuid>.<ext>` and served by `GET /uploads/:key` (signed-in only).

```
uploads.routes.ts      GET /:key (mounted at /uploads behind requireUser)
uploads.controller.ts  Streams the image with its content type and a long private cache
uploads.handler.ts     Validates the key format (uuid.ext) → 404 otherwise
uploads.service.ts     saveImages(files) → paths; deleteImage(path) ignores web URLs; getImage(key) → 404 if missing.
                       Also used by the locations service (container.ts passes it in).
uploads.repository.ts  KV put/getWithMetadata/delete; content type stored as key metadata
```

Web image URLs (Wikimedia etc.) are never stored here; they stay as full URLs in `images`.
