import { Platform } from 'react-native';
import type { ImagePickerAsset } from 'expo-image-picker';
import type { CreateLocationInput, Location, UpdateLocationInput } from '@travel/shared';
import { API_URL, jsonInit, request } from './http.api';

/** Typed client for /api/locations. All location calls from the UI go through here. */

/** Uploaded images are stored as API-relative paths (/uploads/...); web images are full URLs. */
export function resolveImageUrl(image: string): string {
  return image.startsWith('/') ? `${API_URL}${image}` : image;
}

export const locationsApi = {
  list: () => request<Location[]>('/api/locations'),
  get: (id: string) => request<Location>(`/api/locations/${encodeURIComponent(id)}`),
  create: (input: CreateLocationInput) => request<Location>('/api/locations', jsonInit('POST', input)),
  update: (id: string, input: UpdateLocationInput) =>
    request<Location>(`/api/locations/${encodeURIComponent(id)}`, jsonInit('PATCH', input)),
  remove: (id: string) => request<void>(`/api/locations/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  uploadImages(id: string, assets: ImagePickerAsset[]) {
    const form = new FormData();
    for (const asset of assets) {
      const name = asset.fileName ?? `photo-${Date.now()}.jpg`;
      if (Platform.OS === 'web' && asset.file) {
        form.append('images', asset.file, name);
      } else {
        // React Native's FormData accepts { uri, name, type } objects for files.
        form.append('images', { uri: asset.uri, name, type: asset.mimeType ?? 'image/jpeg' } as unknown as Blob);
      }
    }
    return request<Location>(`/api/locations/${encodeURIComponent(id)}/images`, { method: 'POST', body: form });
  },
};
