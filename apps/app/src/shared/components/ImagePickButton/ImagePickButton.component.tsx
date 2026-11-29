import type { ImagePickerAsset } from 'expo-image-picker';
import { Button } from '../Button/Button.component';
import { useImagePickButton } from './useImagePickButton.hook';

interface ImagePickButtonProps {
  label?: string;
  onPicked: (assets: ImagePickerAsset[]) => void;
  loading?: boolean;
}

/**
 * Opens the photo library (file chooser on web) and hands back the picked images.
 * The caller decides what to do with them: upload now, or hold until a form is saved.
 */
export function ImagePickButton({ label = 'Add photos', onPicked, loading }: ImagePickButtonProps) {
  const { pick } = useImagePickButton(onPicked);
  return <Button label={label} variant="secondary" loading={loading} onPress={pick} />;
}
