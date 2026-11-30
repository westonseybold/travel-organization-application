# LocationDetailPage

The full page for one location (`/location/[id]`). Composes ImageGallery, LocationInfo, VisitedEditor, PhotoManager (inside a Section) and DeleteLocationButton. Sets the header title to the location name.

## Files

- LocationDetailPage.component.tsx
- useLocationDetailPage.hook.ts: loads the location, `save(changes)` sends a PATCH and updates the screen right away (rolling back if the save fails), `upload(assets)` sends the picked photos; `adjustingImage` / `openAdjust` / `saveFocus(image, point)` drive the ImageFocusEditor
- LocationDetailPage.styles.ts

## Notes

Intentionally bare for now. Editing name, town and description is a likely next step: reuse the form components from `location-form` by moving them to `shared/` once two features use them.
