# LocationFormPage

The "Add a location" page (`/location/new`). Composes TextField, PlaceFields, SeasonPicker, ToggleRow/VisitsField, PhotoInputs and FormActions.

## Files

- LocationFormPage.component.tsx
- useLocationFormPage.hook.ts: form state (including `visits` from VisitsField), the image URL list and picked files. On submit it POSTs the location (with the URLs), uploads the picked photos to the new id, then opens the detail page.
- LocationFormPage.styles.ts

## Notes

Only `name` is required; the API also validates.
