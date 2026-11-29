import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/shared/components/Button/Button.component';
import { ProfileMenu } from '../ProfileMenu/ProfileMenu.component';
import { styles } from './ListHeader.styles';
import { useListHeader } from './useListHeader.hook';

interface ListHeaderProps {
  /** null while locations are still loading. */
  total: number | null;
  visitedCount: number;
}

/**
 * Page title, "X of Y visited" progress line, the Add location button and the profile menu.
 * On phones it switches to a smaller title and a shorter button label so it fits on one line.
 */
export function ListHeader({ total, visitedCount }: ListHeaderProps) {
  const { compact } = useListHeader();

  return (
    <View style={styles.header}>
      <View style={styles.titleBlock}>
        <Text style={[styles.title, compact && styles.titleCompact]} numberOfLines={1}>
          Travel Plans
        </Text>
        {total !== null && (
          <Text style={styles.subtitle}>
            {visitedCount} of {total} places visited
          </Text>
        )}
      </View>
      <View style={styles.actions}>
        <Button label={compact ? '+ Add' : '+ Add location'} onPress={() => router.push('/location/new')} />
        <ProfileMenu />
      </View>
    </View>
  );
}
