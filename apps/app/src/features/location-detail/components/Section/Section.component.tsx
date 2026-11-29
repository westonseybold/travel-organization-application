import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { styles } from './Section.styles';

/** Titled block on the detail page. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}
