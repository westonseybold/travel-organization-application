import { View } from 'react-native';
import { ToggleRow } from '@/shared/components/ToggleRow/ToggleRow.component';
import { VisitsField } from '@/shared/components/VisitsField/VisitsField.component';
import { styles } from './VisitedEditor.styles';
import type { VisitedEditorProps } from './VisitedEditor.types';
import { useVisitedEditor } from './useVisitedEditor.hook';

/** "Have I taken this trip?" toggle, plus a date and notes for each visit once it's marked visited. */
export function VisitedEditor({ visited, visits, onSave }: VisitedEditorProps) {
  const { setVisited } = useVisitedEditor(visits, onSave);

  return (
    <View style={styles.panel}>
      <ToggleRow label="I've taken this trip" value={visited} onChange={setVisited} />
      {visited && <VisitsField visits={visits} onChange={(next) => onSave({ visits: next })} />}
    </View>
  );
}
