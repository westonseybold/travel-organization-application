# FilterBar

Search box plus **multi-select** filters for Status (Not yet / Visited), Ideal season and Country. An empty selection means "all". Controlled: the page owns the `Filters` state.

Two platform versions with the same props and the same hook:
- **Web**: `FilterBar.component.web.tsx` uses Mantine `MultiSelect` dropdowns (country is searchable; typing then Enter picks the first match) plus a "Clear all filters" link.
- **Native**: `FilterBar.component.tsx` uses multi-select chip rows (Mantine is web-only).

## Files

- FilterBar.component.web.tsx: web (Mantine)
- FilterBar.component.tsx: native (chips)
- useFilterBar.hook.ts: option lists, setters for each list, `toggle` (for chips), `hasActiveFilters` and `clearAll`
- FilterBar.types.ts: `Filters`, `VisitedStatus`, `FilterOption`, `EMPTY_FILTERS`, `FilterBarProps`
- FilterBar.styles.ts: RN `styles` (native) and `mantineStyles` (web)
- FilterRow/: labelled row of chips (native version only)

## Notes

To add a filter: add the field to `Filters` + `EMPTY_FILTERS`, options and a setter in the hook, a `MultiSelect` (web) and a `FilterRow` (native), and the check in `useLocationsListPage`.
