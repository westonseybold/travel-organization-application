# apps/api — Cloudflare Worker (Hono) API

One Cloudflare Worker serves the **whole app** in production:
- `/api/*` and `/uploads/*` run this code (Hono + TypeScript)
- every other path is the static Expo web build (`apps/app/dist`), served free by Workers Static Assets, with SPA fallback to `index.html`

Everything is on the **Workers Free plan** (no card): Workers 100k requests/day, D1 (SQLite) for data, KV for uploaded photos. R2 isn't used because enabling it needs a payment method.

## Structure

```
wrangler.jsonc          Worker config: assets, D1 + KV bindings, FIREBASE_PROJECT_ID var
migrations/             D1 schema (0001_init.sql: users, locations; 0002: owner_id + image_focus)
src/
  index.ts              Hono app: dev CORS, per-request handlers, routes, requireUser, error handler
  container.ts          Composition root: builds repository → service → handler for every module
  env.ts                Bindings (DB, IMAGES, ASSETS, secrets) + Hono AppEnv type
  shared/
    http-error.ts       HttpError(status, message): throw from any layer
    read-json.ts        Parses JSON bodies; bad JSON → 400
  auth/                 Firebase (Google) sign-in → our session cookie   → auth/AGENTS.md
  locations/            Locations CRUD + image uploads                   → locations/AGENTS.md
  uploads/              Serves/stores uploaded images in KV              → uploads/AGENTS.md
scripts/                Run on your machine with tsx (Node), not in the Worker
  lib/csv-file.ts       Read/write data/locations.csv
  lib/d1.ts             Run SQL via `wrangler d1 execute` (local or --remote)
  import-csv.ts         CSV → D1
  export-csv.ts         D1 → CSV (backup)
  seed-images.ts        Fill Wikimedia images into the CSV
data/locations.csv      Human-readable copy of the data (import source / export target)
worker-configuration.d.ts  Generated Worker types (`npm run cf-types` after changing wrangler.jsonc)
```

## Endpoints

| Method | Path | Auth | Body | Returns |
|---|---|---|---|---|
| GET | `/api/health` | — | — | `{ ok: true }` |
| POST | `/api/auth/session` | — | `{ idToken, inviteCode? }` (Firebase) | `SessionUser` + sets `session` cookie |
| POST | `/api/auth/logout` | — | — | 204, clears cookie |
| GET | `/api/auth/me` | ✓ | — | `SessionUser` / 401 |
| GET | `/api/locations` | ✓ | — | `Location[]` |
| GET | `/api/locations/:id` | ✓ | — | `Location` / 404 |
| POST | `/api/locations` | ✓ | `CreateLocationInput` | 201 `Location` |
| PATCH | `/api/locations/:id` | ✓ | `UpdateLocationInput` | `Location` |
| DELETE | `/api/locations/:id` | ✓ | — | 204 (also deletes its uploaded images) |
| POST | `/api/locations/:id/images` | ✓ | multipart `images` (≤10 files, ≤15 MB each) | 201 `Location` |
| GET | `/uploads/:key` | ✓ | — | the image |

✓ = needs the `session` cookie (requireUser). **All location and upload routes only see the signed-in user's own data**; other users' ids return 404. Every create/update records `updatedBy` / `updatedAt`.

## Configuration

| Name | Kind | Where |
|---|---|---|
| `FIREBASE_PROJECT_ID` | public var | `wrangler.jsonc` → `vars` |
| `SESSION_SECRET` | secret | `npx wrangler secret put SESSION_SECRET` (random string) |
| `ALLOWED_EMAILS` | secret | Google accounts admitted without an invite code: comma-separated emails, or `*` for any Google account (currently `*` in production) |
| `SIGNUP_CODE` | secret | Invite code that admits new username accounts |
| `DEV` | local only | `.dev.vars` (enables CORS for the Expo dev server) |

Local dev reads secrets from `.dev.vars` (gitignored; copy `.dev.vars.example`).

## Commands (from apps/api, or the root equivalents)

| Command | What |
|---|---|
| `npm run dev` | `wrangler dev` on http://localhost:8787 with local D1/KV in `.wrangler/` |
| `npm run db:migrate:local` / `db:migrate:remote` | Apply `migrations/` |
| `npm run db:import -- --owner <user> [--remote] [--replace]` | Load data/locations.csv into that user's list. Refuses to overwrite unless `--replace` |
| `npm run db:export -- --owner <user> [--remote]` | Save that user's list → data/locations.csv |
| `npm run deploy` | `wrangler deploy` (root `npm run deploy` builds the web app first) |
| `npm run typecheck` | Worker (`tsconfig.json`) + scripts (`scripts/tsconfig.json`) |

## Adding a new resource / endpoint

1. Create `src/<resource>/` with `<resource>.routes.ts`, `.controller.ts`, `.handler.ts`, `.service.ts`, `.repository.ts` and an `AGENTS.md`. Every layer exists even if it only passes through. Repositories, services and handlers are **factories** (`createXRepository(db)` etc.) because Worker bindings only exist per request.
2. Wire them in `container.ts`, mount the router in `index.ts` (behind `requireUser` unless it must be public).
3. Schema changes: add `migrations/000N_*.sql` (never edit an applied migration).
4. Shared request/response types go in `packages/shared`.

## Rules

- Throw `HttpError`; `app.onError` turns it into JSON. Don't try/catch just to set a status.
- Only repositories touch D1/KV. Controllers are the only layer that sees Hono's `Context`.
- Free plan CPU limit is ~10 ms/request: keep request work light (no heavy crypto, no big loops).
