# location-form — add a location

The `/location/new` page for creating a location with uploaded photos and/or web image URLs.

## Pieces

- LocationFormPage/ (page + hook: form state, submit)
- components/PlaceFields
- components/SeasonPicker
- components/PhotoInputs
- components/FormActions

Each folder has its own AGENTS.md. Follow the component conventions in `apps/app/AGENTS.md`: a component owns its hook, and the page composes small components. Anything a second feature needs moves to `src/shared/`.
