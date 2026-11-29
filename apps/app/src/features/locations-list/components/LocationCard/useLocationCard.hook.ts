import { useState } from 'react';
import { router } from 'expo-router';

/** Hover/press highlight state and navigation to the detail page for one card. */
export function useLocationCard(id: string) {
  const [hovered, setHovered] = useState(false);

  return {
    hovered,
    open: () => router.push({ pathname: '/location/[id]', params: { id } }),
    onHoverIn: () => setHovered(true),
    onHoverOut: () => setHovered(false),
  };
}
