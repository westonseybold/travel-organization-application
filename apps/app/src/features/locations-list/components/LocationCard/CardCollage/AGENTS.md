# CardCollage

One large image on the left and two stacked on the right. Shows a blank tile for each missing image.

## Files

- CardCollage.component.tsx: includes the private `Tile` subcomponent
- CardCollage.styles.ts

## Notes

Props: `images` (only the first 3 are used), `imageFocus` (each tile crops around its photo's focus point). Runs paths through `resolveImageUrl`.
