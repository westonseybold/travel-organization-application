# VisitsField

Editable list of trips to a location. Each row has a date (DateField), a free-text **notes** box and a ✕ remove button, with "+ Add another visit" at the bottom. Used by the detail page's VisitedEditor and the add-location form.

## Files

- VisitsField.component.tsx
- useVisitsField.hook.ts: holds the rows locally (with stable keys). It is seeded from the `visits` prop once and never reset from props, so a save response that arrives mid-typing can't wipe what's being typed. The page remounts it for each location.
- VisitsField.styles.ts: date, notes and remove sit side by side and wrap on narrow screens.

## When `onChange` fires

- When a date is completed or cleared, or a row is removed: immediately.
- When notes are edited: on **blur**, not on every keystroke, so the detail page doesn't send a PATCH per character.
- Only rows with a complete `YYYY-MM-DD` date are sent. Blank rows stay local. Notes are trimmed.

## Notes

Props: `visits`, `onChange(visits)`. Starts with one blank row when there are no visits. The API sorts visits oldest first.
