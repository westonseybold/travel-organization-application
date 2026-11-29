# LocationCard

The card for one location: a 3-image collage, the name, "town, region, country", a visited badge and a season badge. Pressing the card opens `/location/[id]`. It lifts on hover (web) and on press. Don't wrap it in `<Link asChild>`: that drops Pressable's function `style`.

## Files

- LocationCard.component.tsx
- useLocationCard.hook.ts: hover state (Pressable `onHoverIn/Out`, web only) and `open()` → `router.push('/location/[id]')`
- LocationCard.styles.ts
- CardCollage/: the 3-image layout, used only by this card

## Notes

Props: `location`. Shows the first 3 images; missing ones become cream placeholder tiles.

The badge row never wraps: when space is tight the visited badge ends in "…" and the season badge keeps its full width.
