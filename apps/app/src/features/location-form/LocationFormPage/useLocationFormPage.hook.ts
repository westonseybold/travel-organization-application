import { useCallback, useState } from 'react';
import { router } from 'expo-router';
import type { ImagePickerAsset } from 'expo-image-picker';
import type { CreateLocationInput } from '@travel/shared';
import { locationsApi } from '@/shared/api/locations.api';

const EMPTY_FORM: CreateLocationInput = {
  name: '',
  town: '',
  region: '',
  country: '',
  idealSeason: 'Summer',
  visited: false,
  visits: [],
  description: '',
  images: [],
};

/**
 * Form state for a new location. On submit: create the location (with any pasted image URLs),
 * upload any picked photos, then open the new location's detail page.
 */
export function useLocationFormPage() {
  const [form, setForm] = useState<CreateLocationInput>(EMPTY_FORM);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [picked, setPicked] = useState<ImagePickerAsset[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setField = useCallback(<K extends keyof CreateLocationInput>(key: K, value: CreateLocationInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  }, []);

  const addPicked = useCallback((assets: ImagePickerAsset[]) => setPicked((p) => [...p, ...assets]), []);
  const removePicked = useCallback((uri: string) => setPicked((p) => p.filter((a) => a.uri !== uri)), []);
  const addImageUrl = useCallback(
    (url: string) => setImageUrls((urls) => (urls.includes(url) ? urls : [...urls, url])),
    [],
  );
  const removeImageUrl = useCallback((url: string) => setImageUrls((urls) => urls.filter((u) => u !== url)), []);

  async function submit() {
    if (!form.name.trim()) {
      setError('Name is required');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const created = await locationsApi.create({ ...form, images: imageUrls });
      if (picked.length) await locationsApi.uploadImages(created.id, picked);
      router.replace({ pathname: '/location/[id]', params: { id: created.id } });
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  }

  return {
    form,
    setField,
    imageUrls,
    addImageUrl,
    removeImageUrl,
    picked,
    addPicked,
    removePicked,
    saving,
    error,
    submit,
    cancel: () => router.back(),
  };
}
