# locations-list — home page

The `/` page: a header with progress, filters, and a responsive grid of location cards.

## Pieces

- LocationsListPage/ (page + hook: fetching, filter state, derived lists)
- components/ListHeader (+ ProfileMenu next to it)
- components/ProfileMenu
- components/FilterBar (+ FilterRow)
- components/LocationGrid
- components/LocationCard (+ CardCollage)

Each folder has its own AGENTS.md. Follow the component conventions in `apps/app/AGENTS.md`: a component owns its hook, and the page composes small components. Anything a second feature needs moves to `src/shared/`.
