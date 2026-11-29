import { Pressable, Text, View } from 'react-native';
import type { AuthMode } from '../../LoginPage.types';
import { styles } from './AuthModeToggle.styles';

const OPTIONS: { value: AuthMode; label: string }[] = [
  { value: 'signIn', label: 'Sign in' },
  { value: 'createAccount', label: 'Create account' },
];

/** Two-segment switch between signing in and creating an account. */
export function AuthModeToggle({ mode, onChange }: { mode: AuthMode; onChange: (mode: AuthMode) => void }) {
  return (
    <View style={styles.track} accessibilityRole="tablist">
      {OPTIONS.map((opt) => {
        const selected = opt.value === mode;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={[styles.segment, selected && styles.selected]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
