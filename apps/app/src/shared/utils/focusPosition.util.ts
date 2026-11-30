import type { ImageContentPosition } from 'expo-image';
import type { FocusPoint } from '@travel/shared';

/**
 * Turns a saved focus point into expo-image's `contentPosition`, so a photo cropped by
 * `contentFit="cover"` keeps that point in view. No focus → centred.
 * Used by the card collage (locations-list) and the gallery/photo editor (location-detail).
 */
export function focusPosition(focus: FocusPoint | undefined): ImageContentPosition {
  if (!focus) return 'center';
  return { left: `${focus.x}%`, top: `${focus.y}%` };
}
