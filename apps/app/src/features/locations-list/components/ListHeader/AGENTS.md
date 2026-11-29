# ListHeader

Page title, "X of Y places visited" progress line, the "+ Add location" button (goes to `/location/new`), and the ProfileMenu icon.

## Files

- ListHeader.component.tsx
- useListHeader.hook.ts: `compact` below 520 px wide (phones): smaller title (one line) and a shorter "+ Add" button
- ListHeader.styles.ts

## Notes

Props: `total` (null while loading), `visitedCount`.
