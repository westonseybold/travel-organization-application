import { useLocalSearchParams } from 'expo-router';
import { LocationDetailPage } from '@/features/location-detail/LocationDetailPage/LocationDetailPage.component';

export default function LocationRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <LocationDetailPage key={id} id={id} />;
}
