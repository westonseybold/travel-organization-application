# ImageGallery

Large hero image plus a horizontal strip of thumbnails. Tapping a thumbnail shows that image.

## Files

- ImageGallery.component.tsx
- useImageGallery.hook.ts: tracks the selected index and keeps it in range when images are removed
- ImageGallery.styles.ts

## Notes

Props: `images`, `imageFocus`. Hero and thumbnails crop around each photo's focus point (centre if none).
