# LocationGrid

Responsive grid of LocationCards with 1 to 4 columns, depending on the measured width.

## Files

- LocationGrid.component.tsx
- useLocationGrid.hook.ts: measures the width with `onLayout` and works out the column count and card width (instead of CSS `calc`, so it also works on iOS)
- LocationGrid.styles.ts

## Notes

Breakpoints (grid width): ≥1150 → 4, ≥840 → 3, ≥540 → 2, else 1.
