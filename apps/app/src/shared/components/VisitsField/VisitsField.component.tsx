import { Pressable, Text, View } from 'react-native';
import type { Visit } from '@travel/shared';
import { Button } from '../Button/Button.component';
import { DateField } from '../DateField/DateField.component';
import { TextField } from '../TextField/TextField.component';
import { styles } from './VisitsField.styles';
import { useVisitsField } from './useVisitsField.hook';

interface VisitsFieldProps {
  /** Saved visits. Read once on mount; after that the field keeps its own rows. */
  visits: Visit[];
  /** Called with every visit that has a complete date, when a date changes, a row is removed, or notes lose focus. */
  onChange: (visits: Visit[]) => void;
}

/** One row per trip: a date, a notes box and a remove button, plus "+ Add another visit". */
export function VisitsField({ visits, onChange }: VisitsFieldProps) {
  const { rows, addRow, changeDate, changeNotes, commit, removeRow } = useVisitsField(visits, onChange);

  return (
    <View style={styles.container}>
      {rows.map((row, i) => (
        <View key={row.key} style={styles.visit}>
          <View style={styles.date}>
            <DateField label={`Visit ${i + 1}`} value={row.date} onChange={(date) => changeDate(row.key, date)} />
          </View>
          <View style={styles.notes}>
            <TextField
              label="Notes"
              value={row.notes}
              onChangeText={(notes) => changeNotes(row.key, notes)}
              onBlur={commit}
              placeholder="Who you went with, trail conditions, highlights…"
              multiline
              style={styles.notesInput}
            />
          </View>
          <Pressable
            onPress={() => removeRow(row.key)}
            style={({ pressed }) => [styles.remove, pressed && styles.removePressed]}
            accessibilityRole="button"
            accessibilityLabel={`Remove visit ${i + 1}`}
          >
            <Text style={styles.removeText}>✕</Text>
          </Pressable>
        </View>
      ))}
      <View style={styles.addAction}>
        <Button label="+ Add another visit" variant="secondary" onPress={addRow} />
      </View>
    </View>
  );
}
