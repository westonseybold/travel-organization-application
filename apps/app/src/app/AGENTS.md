# apps/app/src/app — routes (Expo Router)

Every file here is a URL. Keep route files **thin**: read route params and render a page component from `src/features`. No UI, state or styling here.

| File | URL | Renders |
|---|---|---|
| `_layout.tsx` | — | `AppProviders` → `SessionGate` (login until signed in) → root `Stack` navigator with the dark green header theme |
| `index.tsx` | `/` | `LocationsListPage` |
| `location/new.tsx` | `/location/new` | `LocationFormPage` |
| `location/[id].tsx` | `/location/:id` | `LocationDetailPage` (keyed by id so it resets between locations) |

Route files must use `export default`; everything else in the app uses named exports. Static segments (`new`) win over dynamic ones (`[id]`), so a location can never have the id `new` in practice. Slugs come from names and "new" isn't one.

To add a page: create the feature under `src/features/<feature>/`, then add a route file here and a `Stack.Screen` entry in `_layout.tsx` for its title.
