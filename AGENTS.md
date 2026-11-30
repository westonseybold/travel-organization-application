# Travel Plans — repo guide for agents

A travel-planning app where **each user has their own private list**: a grid of location cards (name, town, photos, visited?, ideal season) that open a full detail page. Built **web-first in React Native (Expo)** so the same code becomes an **iPhone app** later. Hosted free on **Cloudflare** (one Worker serves the web app and the API; data in **D1**, photos in **KV**). Sign-in is **Firebase Auth** (username/password with an invite code, or Google).

This is an **AI-first repo**: every meaningful folder has an `AGENTS.md` that explains what lives there and the rules for changing it. **Read the `AGENTS.md` in the folder you're working in (and its parents) before editing.** When you add a folder or change how something works, update its `AGENTS.md` in the same change.

## Layout

```
apps/
  api/            Cloudflare Worker (Hono) API + static hosting      → apps/api/AGENTS.md
    migrations/   D1 schema
    data/         locations.csv: import source / export backup     → apps/api/data/AGENTS.md
    src/auth      Firebase sign-in → session cookie                 → apps/api/src/auth/AGENTS.md
    src/locations Route → controller → handler → service → repository → apps/api/src/locations/AGENTS.md
    src/uploads   Uploaded photos in KV                             → apps/api/src/uploads/AGENTS.md
    scripts/      CSV import/export, image seeding (run locally)
  app/            Expo (React Native) app, web now, iOS later       → apps/app/AGENTS.md
    src/app/      Expo Router routes (thin)                         → apps/app/src/app/AGENTS.md
    src/features/ One folder per page/feature                       → each feature's AGENTS.md
    src/shared/   Code used by 2+ features                          → apps/app/src/shared/AGENTS.md
packages/
  shared/         Types shared by API and app (Location, Visit, SessionUser) → packages/shared/AGENTS.md
```

## Commands (run from repo root)

| Command | What it does |
|---|---|
| `npm install` | Install all workspaces |
| `npm run dev` | Worker API on :8787 (`wrangler dev`, local D1/KV) + web app on :8081 |
| `npm run dev:api` / `npm run dev:app` | Run one side only |
| `npm run typecheck` | `tsc --noEmit` in every workspace — run before calling work done |
| `npm run deploy` | Build the web app and deploy the Worker to Cloudflare |
| `npm run db:migrate:local` / `db:migrate:remote` | Apply D1 migrations |
| `npm run db:import -- [--remote] [--replace]` / `db:export -- [--remote]` | CSV ⇄ D1 |
| `npm run images:seed` | Fill in Wikimedia Commons photos in the CSV for locations with < 3 images |

First-time local setup: copy `apps/api/.dev.vars.example` → `.dev.vars` and `apps/app/.env.example` → `.env`, then `npm run db:migrate:local && npm run db:import`.

## Repo-wide rules

1. **TypeScript strict everywhere.** No `any`; prefer exact types from `@travel/shared`.
2. **One shape for a location**: `Location` in `packages/shared`. Change it there first, then a D1 migration, the repository mapping, handler validation, the CSV scripts (`apps/api/data/AGENTS.md`) and UI.
3. **API layering is mandatory**: every endpoint goes route → controller → handler → service → repository, even if a layer is a pass-through. See `apps/api/src/locations/AGENTS.md`.
4. **UI file naming** — each component gets its own folder:
   - `Name.component.tsx` — the component (rendering only)
   - `useName.hook.ts` — the component's own state/logic. A component owns its hook; hooks are not shared between components.
   - `Name.styles.ts` — `StyleSheet.create` styles
   - `Name.types.ts` — exported prop/data types (only when other files need them)
   - `name.util.ts` — pure functions. **Only in `src/shared/utils/` for functions used by 2+ features.** A one-off helper stays inline or in the component/hook file that uses it.
   - Platform variants: `Name.component.web.tsx` (Metro picks it on web).
5. **Pages are composed of small components.** A page component wires its hook to child components; it shouldn't hold large blocks of JSX or logic.
6. **Shared vs feature**: code starts inside its feature. Move it to `apps/app/src/shared/` only when a second feature needs it — never duplicate.
7. **Theme**: dark forest green + cream/white. All colors/spacing come from `apps/app/src/shared/theme/theme.ts`; no hex codes in components.
8. **Per-user data on the public internet**: every API route except health and sign-in requires a session, and every location/photo query is scoped to the signed-in user (owner). Never add a query that isn't. Keep things simple; don't add libraries without a clear need.
9. **Stay on free tiers**: Cloudflare Workers Free (no R2, keep CPU per request low), Firebase Spark (Auth only). Check pricing before adding a service.
10. **Secrets never go in git**: `.dev.vars`, `.env` and Wrangler secrets only.
