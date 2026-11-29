import { useWindowDimensions } from 'react-native';

/** Below this width (phones), the header uses a smaller title so it stays on one line. */
const COMPACT_BELOW = 520;

export function useListHeader() {
  const { width } = useWindowDimensions();
  return { compact: width < COMPACT_BELOW };
}
