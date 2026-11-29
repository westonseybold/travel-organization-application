# PhotoInputs

Photos for a new location. Add them **by URL** (ImageUrlField) and/or **pick files** (ImagePickButton). Each one appears as a preview with a ✕ remove button. Nothing is saved until the form is submitted.

## Files

- PhotoInputs.component.tsx
- PhotoInputs.styles.ts

## Notes

Props: `imageUrls`, `onAddUrl`, `onRemoveUrl`, `picked`, `onPicked`, `onRemovePicked`. The form hook sends the URLs with the create request, then uploads the picked files to the new location.
