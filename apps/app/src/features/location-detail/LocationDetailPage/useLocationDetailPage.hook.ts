import { useCallback, useEffect, useState } from 'react';
import type { ImagePickerAsset } from 'expo-image-picker';
import type { FocusPoint, Location, UpdateLocationInput } from '@travel/shared';
import { locationsApi } from '@/shared/api/locations.api';

/**
 * Loads one location and exposes save (PATCH), upload, and the photo focus editor's state
 * (which photo is being adjusted, and saving its focus point). Owned by LocationDetailPage.
 */
export function useLocationDetailPage(id: string) {
  const [location, setLocation] = useState<Location | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    locationsApi
      .get(id)
      .then((data) => !cancelled && setLocation(data))
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [id]);

  /** Optimistically applies the change, then replaces it with what the API saved (or rolls back). */
  const save = useCallback(
    async (changes: UpdateLocationInput) => {
      if (!location) return;
      const previous = location;
      setLocation({ ...location, ...changes });
      try {
        setLocation(await locationsApi.update(id, changes));
        setError(null);
      } catch (e) {
        setLocation(previous);
        setError((e as Error).message);
      }
    },
    [id, location],
  );

  const upload = useCallback(
    async (assets: ImagePickerAsset[]) => {
      setUploading(true);
      try {
        setLocation(await locationsApi.uploadImages(id, assets));
        setError(null);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setUploading(false);
      }
    },
    [id],
  );

  /** The photo whose focus editor is open (null = closed). */
  const [adjustingImage, setAdjustingImage] = useState<string | null>(null);

  const saveFocus = useCallback(
    (image: string, point: FocusPoint) => {
      setAdjustingImage(null);
      if (location) void save({ imageFocus: { ...location.imageFocus, [image]: point } });
    },
    [location, save],
  );

  return {
    location,
    error,
    save,
    upload,
    uploading,
    adjustingImage,
    openAdjust: setAdjustingImage,
    closeAdjust: () => setAdjustingImage(null),
    saveFocus,
  };
}
