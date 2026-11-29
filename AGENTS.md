# Travel Plans — repo guide for agents

A personal travel-planning app: a grid of location cards (name, town, photos, visited?, ideal season) that open a full detail page. Built **web-first in React Native (Expo)** so the same code becomes an **iPhone app** later. Data lives in a **CSV file** for now and will move to a database later.

This is an **AI-first repo**: every meaningful folder has an `AGENTS.md` that explains what lives there and the rules for changing it. **Read the `AGENTS.md` in the folder you're working in (and its parents) before editing.** When you add a folder or change how something works, update its `AGENTS.md` in the same change.

## Layout

```
apps/
  api/            Express + TypeScript API over the CSV            → apps/api/AGENTS.md
    data/         locations.csv + uploaded images (the "database")  → apps/api/data/AGENTS.md
    src/locations Route → controller → handler → service → repository → apps/api/src/locations/AGENTS.md
    scripts/      One-off maintenance scripts (image seeding)
  app/            Expo (React Native) app, web now, iOS later       → apps/app/AGENTS.md
    src/app/      Expo Router routes (thin)                         → apps/app/src/app/AGENTS.md
    src/features/ One folder per page/feature                       → each feature's AGENTS.md
    src/shared/   Code used by 2+ features                          → apps/app/src/shared/AGENTS.md
packages/
  shared/         Types shared by API and app (Location, Season)    → packages/shared/AGENTS.md
```

## Commands (run from repo root)

| Command | What it does |
|---|---|
| `npm install` | Install all workspaces |
| `npm run dev` | API on :4000 + web app on :8081 together |
| `npm run dev:api` / `npm run dev:app` | Run one side only |
| `npm run typecheck` | `tsc --noEmit` in every workspace — run before calling work done |
| `npm run images:seed` | Fill in Wikimedia Commons photos for locations with < 3 images |

## Repo-wide rules

1. **TypeScript strict everywhere.** No `any`; prefer exact types from `@travel/shared`.
2. **One shape for a location**: `Location` in `packages/shared`. Change it there first, then the CSV columns (`apps/api/data/AGENTS.md`), repository mapping, handler validation and UI.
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
8. **Personal, non-client-facing app**: no auth. Keep things simple; don't add libraries without a clear need.
