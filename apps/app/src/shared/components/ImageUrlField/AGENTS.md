# ImageUrlField

"Image URL" text input with an "Add URL" button. Enter or the button submits. Checks that the link starts with http:// or https://, calls `onAdd(url)` and clears itself. Shows an inline error otherwise.

## Files

- ImageUrlField.component.tsx
- useImageUrlField.hook.ts: input text, validation and error state
- ImageUrlField.styles.ts

## Notes

Props: `onAdd(url)`. Used next to ImagePickButton wherever photos can be added, so every photo can come from **a URL or a file**: PhotoManager on the detail page, PhotoInputs on the form.
