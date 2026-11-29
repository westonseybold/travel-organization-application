# ImagePickButton

Secondary Button that opens the photo library (the file chooser on web) and calls `onPicked(assets)` with the chosen images. It does not upload anything; the caller decides.

## Files

- ImagePickButton.component.tsx
- useImagePickButton.hook.ts: calls `expo-image-picker` `launchImageLibraryAsync` (images only, multi-select, up to 10)

## Notes

Props: `label?`, `onPicked`, `loading?`. On web, `asset.file` holds the File object, which `locationsApi.uploadImages` uses.
