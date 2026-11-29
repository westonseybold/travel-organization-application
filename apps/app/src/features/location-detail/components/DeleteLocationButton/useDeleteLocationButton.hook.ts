import { useState } from 'react';
import { router } from 'expo-router';
import { locationsApi } from '@/shared/api/locations.api';
import { confirm } from '@/shared/utils/confirm.util';

export function useDeleteLocationButton(id: string, name: string) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function deleteLocation() {
    const ok = await confirm('Delete location', `Delete "${name}"? This can't be undone.`, 'Delete');
    if (!ok) return;
    setDeleting(true);
    try {
      await locationsApi.remove(id);
      router.replace('/');
    } catch (e) {
      setError((e as Error).message);
      setDeleting(false);
    }
  }

  return { deleteLocation, deleting, error };
}
