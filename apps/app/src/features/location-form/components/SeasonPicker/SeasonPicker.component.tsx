import { Text, View } from 'react-native';
import { SEASONS, type Season } from '@travel/shared';
import { Chip } from '@/shared/components/Chip/Chip.component';
import { fieldStyles } from '@/shared/components/TextField/TextField.styles';
import { styles } from './SeasonPicker.styles';

/** Single-choice season picker built from chips. */
export function SeasonPicker({ value, onChange }: { value: Season; onChange: (season: Season) => void }) {
  return (
    <View style={fieldStyles.wrapper}>
      <Text style={fieldStyles.label}>Ideal season</Text>
      <View style={styles.chips}>
        {SEASONS.map((season) => (
          <Chip key={season} label={season} selected={value === season} onPress={() => onChange(season)} />
        ))}
      </View>
    </View>
  );
}
