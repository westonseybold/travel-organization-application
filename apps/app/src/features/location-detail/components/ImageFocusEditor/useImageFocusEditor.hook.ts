import { useState } from 'react';
import { useWindowDimensions, type GestureResponderEvent } from 'react-native';
import type { FocusPoint } from '@travel/shared';

const CENTER: FocusPoint = { x: 50, y: 50 };
/** Editing area: up to 520 px wide (less on phones), 4:3. */
const MAX_FRAME_WIDTH = 520;
const FRAME_RATIO = 3 / 4;

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * State for the focus editor: the point being chosen, and the maths that turns a tap/drag on the
 * (letterboxed, `contain`-fitted) photo into a % of the photo itself.
 */
export function useImageFocusEditor(initial: FocusPoint | undefined) {
  const { width: windowWidth } = useWindowDimensions();
  const frameWidth = Math.min(MAX_FRAME_WIDTH, windowWidth - 64);
  const frameHeight = Math.round(frameWidth * FRAME_RATIO);

  const [point, setPoint] = useState<FocusPoint>(initial ?? CENTER);
  /** width / height of the photo, once it has loaded. */
  const [aspect, setAspect] = useState<number | null>(null);

  // Where the photo actually sits inside the frame (contain = fit whole photo, centred, letterboxed).
  const frameAspect = frameWidth / frameHeight;
  const shown =
    aspect === null
      ? { left: 0, top: 0, width: frameWidth, height: frameHeight }
      : aspect > frameAspect
        ? { left: 0, top: (frameHeight - frameWidth / aspect) / 2, width: frameWidth, height: frameWidth / aspect }
        : { left: (frameWidth - frameHeight * aspect) / 2, top: 0, width: frameHeight * aspect, height: frameHeight };

  const pointFromEvent = (e: GestureResponderEvent) => {
    const { locationX, locationY } = e.nativeEvent;
    setPoint({
      x: Math.round(clamp(((locationX - shown.left) / shown.width) * 100)),
      y: Math.round(clamp(((locationY - shown.top) / shown.height) * 100)),
    });
  };

  return {
    point,
    frame: { width: frameWidth, height: frameHeight },
    /** Marker position inside the frame, in px. */
    marker: { left: shown.left + (point.x / 100) * shown.width, top: shown.top + (point.y / 100) * shown.height },
    onImageLoad: (e: { source: { width: number; height: number } }) =>
      e.source.width && e.source.height && setAspect(e.source.width / e.source.height),
    /** Responder handlers for the frame: tap or drag to move the focus point. */
    responder: {
      onStartShouldSetResponder: () => true,
      onMoveShouldSetResponder: () => true,
      onResponderGrant: pointFromEvent,
      onResponderMove: pointFromEvent,
    },
    reset: () => setPoint(CENTER),
  };
}
