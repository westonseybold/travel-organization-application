# packages/shared — types shared by API and app

Imported as `@travel/shared` by both `apps/api` and `apps/app`. Consumed as TypeScript source (no build step): Metro and `tsx` compile it directly.

## Contents

- `src/location.ts`
  - `Location` — the one shape for a travel location (see field docs in the file)
  - `FocusPoint` — `{ x, y }` in % (0–100): which part of a photo stays in view when cropped. `Location.imageFocus` maps image → FocusPoint.
  - `Visit` — one trip: `{ date: "YYYY-MM-DD", notes: string }`. `Location.visits` lists them oldest first.
  - `SEASONS` / `Season` — `Spring | Summer | Fall | Winter`. Seasons are **northern-hemisphere calendar seasons**, so a Patagonia trip best done Dec–Feb is `Winter` (mention the real months in the description).
  - `CreateLocationInput` — body for `POST /api/locations`
  - `UpdateLocationInput` — body for `PATCH /api/locations/:id`
  - `updatedBy` / `updatedAt` on `Location` are set by the API (who last changed it). Clients never send them.
- `src/user.ts`
  - `SessionUser` — `{ id, email, name }`, the signed-in user
  - `SessionRequest` — `{ idToken }`, body for `POST /api/auth/session`
- `src/index.ts` — re-exports everything.

## Rules

- **Types and constants only.** No runtime dependencies, no React, no Node APIs, so it runs on web, iOS and Node.
- Changing `Location` is a cross-cutting change: add a D1 migration, then update the repository mapping, the handler validation, the CSV scripts (`apps/api/data/AGENTS.md`), and any UI that shows the field.
