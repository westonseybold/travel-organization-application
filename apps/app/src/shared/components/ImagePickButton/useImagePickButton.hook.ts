import { useCallback, useState } from 'react';
import { Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

/** Longest side of an uploaded photo, in px. Plenty for the gallery, ~10× smaller than a phone original. */
const MAX_DIMENSION = 1600;
/** JPEG quality (0–1). 0.8 is visually lossless at this size. */
const JPEG_QUALITY = 0.8;

/**
 * Shrinks a picked photo before upload: scales it down so its longest side is at most
 * MAX_DIMENSION (never enlarges) and re-encodes it as JPEG, which also turns iPhone HEIC into JPEG.
 * Returns a new asset with the same shape, so the upload code doesn't change.
 */
async function shrink(asset: ImagePicker.ImagePickerAsset): Promise<ImagePicker.ImagePickerAsset> {
  const context = ImageManipulator.manipulate(asset.uri);
  const longest = Math.max(asset.width, asset.height);
  if (longest > MAX_DIMENSION) {
    // Setting only one side keeps the aspect ratio.
    context.resize(asset.width >= asset.height ? { width: MAX_DIMENSION } : { height: MAX_DIMENSION });
  }
  const image = await context.renderAsync();
  const result = await image.saveAsync({ compress: JPEG_QUALITY, format: SaveFormat.JPEG });

  const fileName = `${(asset.fileName ?? 'photo').replace(/\.[^.]+$/, '')}.jpg`;
  // On web, uploads send a File object (see locations.api.ts), so rebuild one from the result.
  const file =
    Platform.OS === 'web'
      ? new File([await (await fetch(result.uri)).blob()], fileName, { type: 'image/jpeg' })
      : undefined;

  return { ...asset, uri: result.uri, width: result.width, height: result.height, mimeType: 'image/jpeg', fileName, file };
}

/** Launches the system image picker, shrinks the picked photos, then forwards them. */
export function useImagePickButton(onPicked: (assets: ImagePicker.ImagePickerAsset[]) => void) {
  const [processing, setProcessing] = useState(false);

  const pick = useCallback(async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 10,
      quality: 1, // we compress once, in shrink(), instead of twice
    });
    if (result.canceled || !result.assets.length) return;

    setProcessing(true);
    try {
      onPicked(await Promise.all(result.assets.map(shrink)));
    } finally {
      setProcessing(false);
    }
  }, [onPicked]);

  return { pick, processing };
}
