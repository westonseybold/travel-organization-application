import { ActivityIndicator, ScrollView, View } from 'react-native';
import { Stack } from 'expo-router';
import { ErrorText } from '@/shared/components/ErrorText/ErrorText.component';
import { colors } from '@/shared/theme/theme';
import { DeleteLocationButton } from '../components/DeleteLocationButton/DeleteLocationButton.component';
import { ImageFocusEditor } from '../components/ImageFocusEditor/ImageFocusEditor.component';
import { ImageGallery } from '../components/ImageGallery/ImageGallery.component';
import { LocationInfo } from '../components/LocationInfo/LocationInfo.component';
import { PhotoManager } from '../components/PhotoManager/PhotoManager.component';
import { Section } from '../components/Section/Section.component';
import { VisitedEditor } from '../components/VisitedEditor/VisitedEditor.component';
import { styles } from './LocationDetailPage.styles';
import { useLocationDetailPage } from './useLocationDetailPage.hook';

/** Full page for one location. Composes the sections below; loading and saving live in its hook. */
export function LocationDetailPage({ id }: { id: string }) {
  const { location, error, save, upload, uploading, adjustingImage, openAdjust, closeAdjust, saveFocus } =
    useLocationDetailPage(id);

  if (!location) {
    return (
      <View style={[styles.page, styles.center]}>
        {error ? <ErrorText error={error} /> : <ActivityIndicator color={colors.cream} />}
      </View>
    );
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: location.name }} />
      <View style={styles.inner}>
        <ImageGallery images={location.images} imageFocus={location.imageFocus} />
        <LocationInfo location={location} />
        <VisitedEditor visited={location.visited} visits={location.visits} onSave={save} />
        <ErrorText error={error} />

        <Section title="Photos">
          <PhotoManager
            images={location.images}
            imageFocus={location.imageFocus}
            uploading={uploading}
            onUpload={upload}
            onAddUrl={(url) => save({ images: [...location.images, url] })}
            onRemove={(image) => save({ images: location.images.filter((i) => i !== image) })}
            onAdjust={openAdjust}
          />
        </Section>

        {adjustingImage && (
          <ImageFocusEditor
            key={adjustingImage}
            image={adjustingImage}
            initial={location.imageFocus[adjustingImage]}
            onSave={(point) => saveFocus(adjustingImage, point)}
            onClose={closeAdjust}
          />
        )}

        <DeleteLocationButton id={location.id} name={location.name} />
      </View>
    </ScrollView>
  );
}
