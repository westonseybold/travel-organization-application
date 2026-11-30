# PhotoManager

Thumbnails (cropped with their focus point, labelled "Adjust": **tap one to open the ImageFocusEditor**) with a ✕ remove button on each, plus a panel to add photos **by URL (ImageUrlField) or by uploading files (ImagePickButton)**.

## Files

- PhotoManager.component.tsx
- PhotoManager.styles.ts

## Notes

Props: `images`, `imageFocus`, `uploading`, `onUpload(assets)`, `onAddUrl(url)`, `onRemove(image)`, `onAdjust(image)`. Adding a URL PATCHes the `images` array. The page does the saving: removing a photo PATCHes the `images` array, and the API deletes the uploaded file.
