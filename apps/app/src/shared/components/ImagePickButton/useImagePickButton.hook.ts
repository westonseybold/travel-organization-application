import { useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';

/** Launches the system image picker and forwards any picked images. */
export function useImagePickButton(onPicked: (assets: ImagePicker.ImagePickerAsset[]) => void) {
  const pick = useCallback(async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 10,
      quality: 0.85,
    });
    if (!result.canceled && result.assets.length) onPicked(result.assets);
  }, [onPicked]);

  return { pick };
}
