import { ScrollView, Text, View } from 'react-native';
import { VisitsField } from '@/shared/components/VisitsField/VisitsField.component';
import { ErrorText } from '@/shared/components/ErrorText/ErrorText.component';
import { TextField } from '@/shared/components/TextField/TextField.component';
import { ToggleRow } from '@/shared/components/ToggleRow/ToggleRow.component';
import { FormActions } from '../components/FormActions/FormActions.component';
import { PhotoInputs } from '../components/PhotoInputs/PhotoInputs.component';
import { PlaceFields } from '../components/PlaceFields/PlaceFields.component';
import { SeasonPicker } from '../components/SeasonPicker/SeasonPicker.component';
import { styles } from './LocationFormPage.styles';
import { useLocationFormPage } from './useLocationFormPage.hook';

/** Add a new location. Composes the field groups below; form state and submit live in its hook. */
export function LocationFormPage() {
  const {
    form,
    setField,
    imageUrls,
    addImageUrl,
    removeImageUrl,
    picked,
    addPicked,
    removePicked,
    saving,
    error,
    submit,
    cancel,
  } = useLocationFormPage();

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.inner}>
        <Text style={styles.title}>Add a location</Text>

        <TextField label="Name *" value={form.name} onChangeText={(v) => setField('name', v)} placeholder="Sky Pond" />
        <PlaceFields
          town={form.town}
          region={form.region}
          country={form.country}
          onChange={(field, value) => setField(field, value)}
        />
        <SeasonPicker value={form.idealSeason} onChange={(season) => setField('idealSeason', season)} />
        <TextField
          label="Description"
          value={form.description}
          onChangeText={(v) => setField('description', v)}
          multiline
          numberOfLines={4}
          style={styles.multiline}
        />

        <ToggleRow label="I've taken this trip" value={form.visited} onChange={(v) => setField('visited', v)} />
        {form.visited && (
          <VisitsField visits={form.visits ?? []} onChange={(visits) => setField('visits', visits)} />
        )}

        <PhotoInputs
          imageUrls={imageUrls}
          onAddUrl={addImageUrl}
          onRemoveUrl={removeImageUrl}
          picked={picked}
          onPicked={addPicked}
          onRemovePicked={removePicked}
        />

        <ErrorText error={error} />
        <FormActions saving={saving} onSave={submit} onCancel={cancel} />
      </View>
    </ScrollView>
  );
}
