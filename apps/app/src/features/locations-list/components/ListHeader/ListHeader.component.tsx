import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/shared/components/Button/Button.component';
import { styles } from './ListHeader.styles';

interface ListHeaderProps {
  /** null while locations are still loading. */
  total: number | null;
  visitedCount: number;
}

/** Page title, "X of Y visited" progress line and the Add location button. */
export function ListHeader({ total, visitedCount }: ListHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.titleBlock}>
        <Text style={styles.title}>Travel Plans</Text>
        {total !== null && (
          <Text style={styles.subtitle}>
            {visitedCount} of {total} places visited
          </Text>
        )}
      </View>
      <Button label="+ Add location" onPress={() => router.push('/location/new')} />
    </View>
  );
}
