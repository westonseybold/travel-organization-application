# LocationsListPage

The home page (`/`). Composes ListHeader, FilterBar and LocationGrid.

## Files

- LocationsListPage.component.tsx: layout and composition only
- useLocationsListPage.hook.ts: fetches all locations each time the page regains focus (so edits on the detail page show up), holds filter state, and derives `filtered`, `countries` (most common first) and `visitedCount`
- LocationsListPage.styles.ts

## Notes

Filtering runs client-side; the data set is small. If it grows, move filtering into query params on `GET /api/locations` (handler → service).
