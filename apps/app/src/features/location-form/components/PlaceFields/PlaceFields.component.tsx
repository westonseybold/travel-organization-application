import { View } from 'react-native';
import { TextField } from '@/shared/components/TextField/TextField.component';
import { styles } from './PlaceFields.styles';

type PlaceField = 'town' | 'region' | 'country';

interface PlaceFieldsProps {
  town: string;
  region: string;
  country: string;
  onChange: (field: PlaceField, value: string) => void;
}

const FIELDS: { key: PlaceField; label: string; placeholder: string }[] = [
  { key: 'town', label: 'Town', placeholder: 'Estes Park' },
  { key: 'region', label: 'State / region', placeholder: 'Colorado' },
  { key: 'country', label: 'Country', placeholder: 'USA' },
];

/** Town / region / country inputs, side by side when there's room. */
export function PlaceFields({ onChange, ...values }: PlaceFieldsProps) {
  return (
    <View style={styles.row}>
      {FIELDS.map((field) => (
        <View key={field.key} style={styles.field}>
          <TextField
            label={field.label}
            value={values[field.key]}
            onChangeText={(v) => onChange(field.key, v)}
            placeholder={field.placeholder}
          />
        </View>
      ))}
    </View>
  );
}
