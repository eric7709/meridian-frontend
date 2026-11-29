import UploadsScreen from '@/screens/Teacher/UploadScreen/ui/UploadsScreen';
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UploadsScreen />
    </Suspense>
  );
}