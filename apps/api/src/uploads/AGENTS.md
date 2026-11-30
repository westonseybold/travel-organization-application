# apps/api/src/uploads — uploaded images (Workers KV)

Photos uploaded from the app live in the KV namespace bound as `IMAGES` (free plan: 1 GB, 1k writes/day, 25 MiB per value).
They're referenced from a location's `images` array as `/uploads/<uuid>.<ext>` and served by `GET /uploads/:key` **only to the user who uploaded them** (owner id is in the KV metadata; anyone else gets 404).

```
uploads.routes.ts      GET /:key (mounted at /uploads behind requireUser)
uploads.controller.ts  Streams the image with its content type and a long private cache
uploads.handler.ts     Validates the key format (uuid.ext) → 404 otherwise; passes the signed-in user
uploads.service.ts     saveImages(files, ownerId) → paths; deleteImage(path) ignores web URLs; getImage(key, ownerId) → 404 if
                       missing or not theirs.
                       Also used by the locations service (container.ts passes it in).
uploads.repository.ts  KV put/getWithMetadata/delete; metadata = { contentType, ownerId }
```

Web image URLs (Wikimedia etc.) are never stored here; they stay as full URLs in `images`.
