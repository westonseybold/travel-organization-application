import { Text, View } from 'react-native';
import type { Visit } from '@travel/shared';
import { styles } from './VisitedBadge.styles';

interface VisitedBadgeProps {
  visited: boolean;
  /** Oldest first, as stored. */
  visits?: Visit[];
}

/**
 * Pill: "Not yet", "✓ Visited · Jul 2024", or "✓ Visited 3× · last Jul 2024" for repeat trips.
 * Always one line: when space is tight the label ends in "…".
 */
export function VisitedBadge({ visited, visits = [] }: VisitedBadgeProps) {
  const latest = visits.at(-1)?.date;
  const when = latest
    ? new Date(`${latest}T00:00:00`).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })
    : null;
  const count = visits.length > 1 ? ` ${visits.length}×` : '';
  const label = visited ? `✓ Visited${count}${when ? ` · ${count ? 'last ' : ''}${when}` : ''}` : 'Not yet';

  return (
    <View style={[styles.badge, visited ? styles.visited : styles.notVisited]}>
      <Text
        style={[styles.text, visited ? styles.visitedText : styles.notVisitedText]}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {label}
      </Text>
    </View>
  );
}
