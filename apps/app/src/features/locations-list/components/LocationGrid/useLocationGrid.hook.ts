import { useCallback, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { spacing } from '@/shared/theme/theme';

const GAP = spacing.xl;

/**
 * Measures the grid and works out how many columns fit and how wide each card is.
 * Measuring (instead of CSS calc) keeps this working on iOS as well as web.
 */
export function useLocationGrid() {
  const [width, setWidth] = useState(0);

  const onLayout = useCallback((e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width), []);

  const columns = width >= 1150 ? 4 : width >= 840 ? 3 : width >= 540 ? 2 : 1;
  const cardWidth = Math.floor((width - GAP * (columns - 1)) / columns);

  return { onLayout, ready: width > 0, cardWidth, gap: GAP };
}
