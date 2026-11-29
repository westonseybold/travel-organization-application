import { useState } from 'react';

/** Tracks which gallery image is shown, staying in range when images are removed. */
export function useImageGallery(images: string[]) {
  const [selected, setSelected] = useState(0);
  const selectedIndex = Math.min(selected, Math.max(images.length - 1, 0));
  return { current: images[selectedIndex] as string | undefined, selectedIndex, select: setSelected };
}
