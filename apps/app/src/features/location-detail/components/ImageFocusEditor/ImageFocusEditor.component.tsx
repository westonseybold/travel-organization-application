import { Modal, Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { FocusPoint } from '@travel/shared';
import { resolveImageUrl } from '@/shared/api/locations.api';
import { Button } from '@/shared/components/Button/Button.component';
import { focusPosition } from '@/shared/utils/focusPosition.util';
import { styles } from './ImageFocusEditor.styles';
import { useImageFocusEditor } from './useImageFocusEditor.hook';

interface ImageFocusEditorProps {
  image: string;
  /** The photo's current focus point (centre if none). */
  initial: FocusPoint | undefined;
  onSave: (point: FocusPoint) => void;
  onClose: () => void;
}

/**
 * Pick which part of a photo stays in view when it's cropped into a frame. Shows the whole photo;
 * tap or drag to move the focus marker; live previews show the card and gallery crops.
 * The photo itself is never changed, only the focus point is saved.
 */
export function ImageFocusEditor({ image, initial, onSave, onClose }: ImageFocusEditorProps) {
  const { point, frame, marker, onImageLoad, responder, reset } = useImageFocusEditor(initial);
  const uri = resolveImageUrl(image);

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close photo editor">
        <Pressable style={styles.panel} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.title}>Adjust photo</Text>
          <Text style={styles.hint}>Tap or drag to the part of the photo that should stay in view.</Text>

          {/* The whole photo; touches land on this frame (children ignore them) so positions are frame-relative. */}
          <View style={[styles.frame, frame]} {...responder}>
            <View style={styles.fill} pointerEvents="none">
              <Image source={{ uri }} style={styles.fill} contentFit="contain" onLoad={onImageLoad} />
            </View>
            <View style={[styles.marker, { left: marker.left, top: marker.top }]} pointerEvents="none">
              <View style={styles.markerDot} />
            </View>
          </View>

          <View style={styles.previews}>
            <Preview label="Card" uri={uri} point={point} style={styles.previewCard} />
            <Preview label="Gallery" uri={uri} point={point} style={styles.previewGallery} />
          </View>

          <View style={styles.actions}>
            <Button label="Reset to centre" variant="secondary" onPress={reset} />
            <View style={styles.actionsRight}>
              <Button label="Cancel" variant="secondary" onPress={onClose} />
              <Button label="Save" onPress={() => onSave(point)} />
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/** A small frame showing how the photo will be cropped with the current focus point. */
function Preview({ label, uri, point, style }: { label: string; uri: string; point: FocusPoint; style: object }) {
  return (
    <View style={styles.preview}>
      <Image source={{ uri }} style={style} contentFit="cover" contentPosition={focusPosition(point)} />
      <Text style={styles.previewLabel}>{label}</Text>
    </View>
  );
}
