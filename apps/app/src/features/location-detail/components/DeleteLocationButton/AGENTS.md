# DeleteLocationButton

Danger button that asks for confirmation, deletes the location and its uploaded photos, then returns to `/`.

## Files

- DeleteLocationButton.component.tsx
- useDeleteLocationButton.hook.ts: confirm → `locationsApi.remove` → `router.replace("/")`
- DeleteLocationButton.styles.ts

## Notes

Props: `id`, `name`.
