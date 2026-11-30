# location-detail — one location

The `/location/[id]` page: gallery, info, visited toggle + date, photo upload/remove/**adjust crop**, delete. Intentionally bare for now.

## Pieces

- LocationDetailPage/ (page + hook: load, save, upload)
- components/ImageGallery
- components/LocationInfo
- components/VisitedEditor
- components/PhotoManager
- components/ImageFocusEditor
- components/Section
- components/DeleteLocationButton

Each folder has its own AGENTS.md. Follow the component conventions in `apps/app/AGENTS.md`: a component owns its hook, and the page composes small components. Anything a second feature needs moves to `src/shared/`.
