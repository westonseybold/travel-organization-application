# apps/api — Express API over the CSV

Node + Express 5 + TypeScript, run with `tsx` (no build step). Serves JSON on `http://localhost:4000` and uploaded images from `/uploads/*`.

## Structure

```
src/
  server.ts            App setup: CORS, JSON, static /uploads, routers, error middleware
  shared/              Used by every resource
    config.ts          Port and file paths (data dir, CSV path, uploads dir)
    http-error.ts      HttpError(status, message) — throw from any layer
  locations/           The locations resource (see its AGENTS.md)
data/                  locations.csv + uploads/ (see data/AGENTS.md)
scripts/
  seed-images.ts       Fills in Wikimedia Commons images; re-runnable (npm run images:seed)
```

## Endpoints

| Method | Path | Body | Returns |
|---|---|---|---|
| GET | `/api/health` | — | `{ ok: true }` |
| GET | `/api/locations` | — | `Location[]` |
| GET | `/api/locations/:id` | — | `Location` / 404 |
| POST | `/api/locations` | `CreateLocationInput` (JSON) | 201 `Location` |
| PATCH | `/api/locations/:id` | `UpdateLocationInput` (JSON) | `Location` |
| DELETE | `/api/locations/:id` | — | 204 (also deletes its uploaded files) |
| POST | `/api/locations/:id/images` | multipart, field `images` (≤10 files, ≤15MB each) | 201 `Location` |

Removing an image = `PATCH` with the new `images` array; the service deletes any uploaded file that was dropped.

## Adding a new resource / endpoint

1. Create `src/<resource>/` with `<resource>.routes.ts`, `.controller.ts`, `.handler.ts`, `.service.ts`, `.repository.ts` and an `AGENTS.md`. Every layer exists even if it only passes through.
2. Mount the router in `server.ts` under `/api/<resource>`.
3. Put shared request/response types in `packages/shared`.

## Rules

- Errors: throw `HttpError` (`HttpError.badRequest`, `HttpError.notFound`). Express 5 forwards async errors to the error middleware in `server.ts`; don't add try/catch just to send a status.
- Only the repository touches files. Nothing else imports `fs`.
- Port: `PORT` env var, default 4000.
