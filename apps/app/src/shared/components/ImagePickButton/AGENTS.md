# ImagePickButton

Secondary Button that opens the photo library (the file chooser on web), **shrinks** the chosen photos, and calls `onPicked(assets)`. It does not upload anything; the caller decides.

## Files

- ImagePickButton.component.tsx: shows a spinner while photos are being shrunk (or while the caller's `loading` is true)
- useImagePickButton.hook.ts:
  - `launchImageLibraryAsync` (images only, multi-select, up to 10)
  - `shrink()`, using `expo-image-manipulator`: scales each photo so its longest side is ≤ **1600 px** (never enlarges) and re-encodes it as **JPEG at 0.8 quality**. This also converts iPhone HEIC. A typical phone photo goes from 3–10 MB to ~300–500 KB, so the 1 GB free KV storage holds thousands of photos instead of hundreds.
  - On web it rebuilds `asset.file` (a `File`) from the result, because `locationsApi.uploadImages` sends that

## Notes

Props: `label?`, `onPicked`, `loading?`. To change the size/quality, edit `MAX_DIMENSION` / `JPEG_QUALITY` in the hook. Already-uploaded photos aren't affected.
