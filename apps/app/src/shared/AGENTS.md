# apps/app/src/shared — used by 2+ features

Only code that **more than one feature** uses belongs here. If only one feature uses something, keep it in that feature. When a second feature needs it, move it here instead of copying it.

## api/
- `locations.api.ts`: typed client for every API endpoint (`list`, `get`, `create`, `update`, `remove`, `uploadImages`), plus `API_URL` and `resolveImageUrl(image)`, which turns `/uploads/...` paths into full URLs. `uploadImages` sends `asset.file` on web and `{ uri, name, type }` on native.

## theme/
- `theme.ts`: `colors` (forest greens, cream, sage, ink), `spacing`, `radius`, `fonts.heading` (Georgia serif), `maxContentWidth`. Every color and spacing value in the app comes from here.
- `mantineTheme.ts`: maps those tokens onto Mantine palettes (`forest` primary, greenish `dark` scheme) and styles input labels to match `fieldStyles.label`. Web only.

## utils/
Pure functions only, used by 2+ features. Name them `camelCase.util.ts`.
- `formatPlace.util.ts`: `"Town, Region, Country"`, skipping blanks (card + detail page).
- `confirm.util.ts`: cross-platform yes/no dialog (`window.confirm` on web, `Alert` on native).

## components/
Each component has its own folder: `Name.component.tsx` plus `Name.styles.ts`, and where needed `useName.hook.ts` and `Name.types.ts`. See `components/AGENTS.md`.
